// Puter.js polyfill for local-only Homestead.
// Replaces Puter auth, KV storage, AI chat, and file system with local equivalents.
// IndexedDB for persistence, Ollama API for AI, Blob URLs for recordings.

const DB_NAME = 'forge-local';
const DB_VERSION = 1;
const STORE_NAME = 'kv';

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
      if (!db.objectStoreNames.contains('blobs')) {
        db.createObjectStore('blobs');
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// ---- Global `puter` object ----
window.puter = window.puter || {};

// ---- Auth ----
puter.auth = {
  _signedIn: false,
  _user: null,
  isSignedIn() { return this._signedIn; },
  async getUser() { return this._user; },
  async signIn() {
    // Auto-sign-in as local user
    this._signedIn = true;
    this._user = { username: 'local', name: 'Local Parent', id: 'local-user' };
    return this._user;
  },
  async signOut() {
    this._signedIn = false;
    this._user = null;
  },
};

// ---- KV Store (IndexedDB) ----
puter.kv = {
  async get(key) {
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    } catch { return null; }
  },
  async set(key, value) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },
  async delete(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },
  async list() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAllKeys();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  },
};

// ---- Blob Storage (for recordings) ----
puter.fs = {
  _blobs: new Map(),
  async write(path, blob) {
    const id = 'blob_' + Math.random().toString(36).slice(2, 9);
    this._blobs.set(id, blob);
    // Also persist to IndexedDB
    try {
      const db = await openDB();
      const tx = db.transaction('blobs', 'readwrite');
      tx.objectStore('blobs').put(blob, id);
    } catch {}
    return id;
  },
  async read(path) {
    const blob = this._blobs.get(path);
    if (blob) return blob;
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction('blobs', 'readonly');
        const req = tx.objectStore('blobs').get(path);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    } catch { return null; }
  },
  async delete(path) {
    this._blobs.delete(path);
    try {
      const db = await openDB();
      const tx = db.transaction('blobs', 'readwrite');
      tx.objectStore('blobs').delete(path);
    } catch {}
  },
};

// ---- AI Chat (Ollama API) ----
const OLLAMA_URL = 'http://127.0.0.1:11434';

puter.ai = {
  _defaultModel: 'deepseek-v4-flash:cloud',
  _heavyModel: 'deepseek-v4-flash:cloud',

  async chat(messages, opts = {}) {
    const model = opts.model || this._defaultModel;
    // Normalize messages format: puter.ai.chat accepts a string or array
    const msgs = typeof messages === 'string'
      ? [{ role: 'user', content: messages }]
      : messages;

    try {
      const res = await fetch(`${OLLAMA_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          messages: msgs,
          stream: false,
          options: {
            num_predict: opts.max_tokens || 2000,
            temperature: opts.temperature || 0.7,
          },
        }),
      });
      if (!res.ok) throw new Error(`Ollama error: ${res.status}`);
      const data = await res.json();
      const content = data.message?.content || '';
      // Thinking models may return empty content if num_predict is too low
      if (!content && data.message?.reasoning) {
        // Model is thinking but didn't produce output - retry with higher num_predict
        const retryRes = await fetch(`${OLLAMA_URL}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model,
            messages: msgs,
            stream: false,
            options: { num_predict: 4096, temperature: opts.temperature || 0.7 },
          }),
        });
        if (!retryRes.ok) throw new Error(`Ollama retry error: ${retryRes.status}`);
        const retryData = await retryRes.json();
        return retryData.message?.content || '';
      }
      return content;
    } catch (e) {
      console.warn('Ollama chat failed, falling back to cloud model:', e.message);
      // Fallback: try the cloud model
      try {
        const res = await fetch(`${OLLAMA_URL}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: this._heavyModel,
            messages: msgs,
            stream: false,
            options: { num_predict: opts.max_tokens || 2000 },
          }),
        });
        if (!res.ok) throw new Error(`Ollama fallback error: ${res.status}`);
        const data = await res.json();
        return data.message.content;
      } catch (e2) {
        console.error('Both Ollama and cloud fallback failed:', e2.message);
        return 'AI service is currently unavailable. Please check that Ollama is running.';
      }
    }
  },
};

// Auto-sign-in on load — synchronous so app.js can use it immediately
puter.auth._signedIn = true;
puter.auth._user = { username: 'local', name: 'Local Parent', id: 'local-user' };
