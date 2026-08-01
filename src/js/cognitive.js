// Cognitive Development Module — 19-function assessment + exercise system
// Based on Arrowsmith Young's cognitive functions + Merzenich's neuroplasticity principles

export const COGNITIVE_FUNCTIONS = [
  { id: 'symbol-relations', name: 'Symbol Relations', role: 'Logic, cause-and-effect', icon: 'git-branch', color: '#3f7d5e', description: 'Understanding relationships between symbols, grasping cause and effect, logical reasoning.' },
  { id: 'symbolic-thinking', name: 'Symbolic Thinking', role: 'Understanding symbols as representations', icon: 'hash', color: '#b0603a', description: 'Ability to understand that symbols (letters, numbers) represent something else.' },
  { id: 'non-verbal-thinking', name: 'Non-Verbal Thinking', role: 'Perceiving and executing patterns', icon: 'layout-dashboard', color: '#3d6b93', description: 'Visual-spatial problem solving, pattern recognition without language.' },
  { id: 'memory-info', name: 'Memory for Info/Instructions', role: 'Recalling sequences of data', icon: 'list', color: '#7a5a9e', description: 'Remembering multi-step instructions, sequences of information, and directions.' },
  { id: 'predicative-speech', name: 'Predicative Speech', role: 'Language flow prediction', icon: 'message-square', color: '#c08a2e', description: 'Anticipating what comes next in speech, encoding language structure.' },
  { id: 'lexical-memory', name: 'Lexical Memory', role: 'Remembering words', icon: 'book', color: '#a3486b', description: 'Ability to recall and retrieve specific words from memory.' },
  { id: 'motor-symbol-seq', name: 'Motor Symbol Sequencing', role: 'Physical writing patterns', icon: 'pen-tool', color: '#4a7a86', description: 'Physical execution of writing symbols in correct sequence.' },
  { id: 'symbol-recognition', name: 'Symbol Recognition', role: 'Visual word recognition', icon: 'eye', color: '#8a5a2b', description: 'Quickly recognizing written symbols, letters, and words.' },
  { id: 'bocas-speech', name: "Broca's Speech Pronunciation", role: 'Articulation', icon: 'mic', color: '#5a7a3a', description: 'Articulating multi-syllabic words, phonemic awareness, speech production.' },
  { id: 'quantification', name: 'Quantification Sense', role: 'Number sense, mental math', icon: 'calculator', color: '#3f7d5e', description: 'Intuitive sense of quantity, magnitude comparison, mental arithmetic.' },
  { id: 'object-recognition', name: 'Object Recognition', role: 'Faces, places, objects', icon: 'image', color: '#b0603a', description: 'Recognizing and remembering faces, places, and detailed object features.' },
  { id: 'auditory-speech', name: 'Auditory Speech Discrimination', role: 'Distinguishing sounds', icon: 'ear', color: '#3d6b93', description: 'Distinguishing between similar speech sounds, auditory processing.' },
  { id: 'spatial-reasoning', name: 'Spatial Reasoning', role: 'Positions in space', icon: 'move-3d', color: '#7a5a9e', description: 'Understanding spatial relationships, mental rotation, navigation.' },
  { id: 'mechanical-reasoning', name: 'Mechanical Reasoning', role: 'How things work', icon: 'settings', color: '#c08a2e', description: 'Understanding mechanical processes, how things fit together physically.' },
  { id: 'abstract-reasoning', name: 'Abstract Reasoning', role: 'Non-language sequential logic', icon: 'git-commit', color: '#a3486b', description: 'Following complex sequences of steps, procedural logic without language.' },
  { id: 'kinesthetic-perception', name: 'Kinesthetic Perception', role: 'Body position feedback', icon: 'activity', color: '#4a7a86', description: 'Awareness of body position in space, proprioception, balance.' },
  { id: 'kinesthetic-speech', name: 'Kinesthetic Speech', role: 'Speech organ movement', icon: 'volume-2', color: '#8a5a2b', description: 'Physical control of tongue, lips, and mouth for clear speech.' },
  { id: 'primary-motor', name: 'Primary Motor', role: 'Consistent motor patterns', icon: 'hand', color: '#5a7a3a', description: 'Consistent, automated motor patterns for writing, drawing, and fine motor tasks.' },
  { id: 'visual-span', name: 'Narrow Visual Span', role: 'Visual info per glance', icon: 'scan', color: '#3f7d5e', description: 'Amount of visual information that can be taken in at a single glance.' },
];

// Exercise definitions for each function
// Each function has exercises at 3 difficulty levels: beginner, intermediate, advanced
export const EXERCISES = {
  'symbol-relations': [
    {
      id: 'sr-1', name: 'What Comes Next?', level: 'beginner',
      duration: 5, materials: ['Text editor', 'Terminal'],
      description: 'Show a pattern of shapes/colors and ask what comes next.',
      instructions: 'Draw a sequence of 3 shapes (circle, square, triangle). Ask "What comes next?" Increase to 4-5 item sequences. Score based on correct predictions.',
      scoring: '1: Cannot identify patterns. 2: Simple 2-item patterns. 3: 3-item patterns. 4: 4+ item patterns. 5: Creates own patterns.',
      harder: 'Use abstract symbols instead of shapes. Add multiple rules (color + shape + size).',
      easier: 'Start with 2-item alternating patterns (ABAB).',
    },
    {
      id: 'sr-2', name: 'Analogies', level: 'intermediate',
      duration: 7, materials: ['Text editor', 'Terminal'],
      description: 'Complete analogies: "Hot is to cold as day is to ___"',
      instructions: 'Say an analogy with the last word missing. Have the child complete it. Start with concrete (hot:cold :: day:___) then abstract (puppy:dog :: kitten:___).',
      scoring: '1: Cannot complete any. 2: Concrete only. 3: Some abstract. 4: Most abstract correct. 5: Creates own analogies.',
      harder: 'Use abstract concepts (freedom, justice). Use A:B :: C:D format.',
      easier: 'Use pictures instead of words. Give 2 choices.',
    },
    {
      id: 'sr-3', name: 'If-Then Chains', level: 'advanced',
      duration: 7, materials: ['None'],
      description: 'Follow multi-step logical chains: "If it rains, the ground gets wet. If the ground is wet, I need boots. It rained. What do I need?"',
      instructions: 'Present 2-3 step logical chains. Ask the child to trace the logic. Gradually increase chain length.',
      scoring: '1: Cannot follow 1 step. 2: 1-step chains. 3: 2-step chains. 4: 3-step chains. 5: Creates own logical chains.',
      harder: '4+ step chains. Use counterfactuals ("If it had NOT rained...").',
      easier: 'Use concrete, familiar scenarios. Draw pictures for each step.',
    },
  ],
  'symbolic-thinking': [
    {
      id: 'st-1', name: 'Symbol Matching', level: 'beginner',
      duration: 5, materials: ['Notes', 'Reference materials'],
      description: 'Match abstract symbols to their meanings.',
      instructions: 'Draw 5 simple symbols (heart=love, arrow=direction, star=special). Mix them up and have the child match each symbol to its meaning.',
      scoring: '1: Cannot match any. 2: Matches 2. 3: Matches 3-4. 4: Matches all 5. 5: Creates own symbol system.',
      harder: 'Use abstract symbols (mathematical, musical notation).',
      easier: 'Use pictures instead of symbols. Start with 3 pairs.',
    },
    {
      id: 'st-2', name: 'Code Breaking', level: 'intermediate',
      duration: 7, materials: ['Text editor', 'Terminal'],
      description: 'Create and decode simple symbol codes.',
      instructions: 'Create a simple code (A=★, B=◆, C=●). Write a short word in code and have the child decode it. Then have them encode a word for you.',
      scoring: '1: Cannot decode. 2: Decodes 1-2 letter words. 3: Decodes 3-4 letter words. 4: Encodes own words. 5: Creates own code system.',
      harder: 'Use number codes (A=1, B=2). Add punctuation. Use ciphers.',
      easier: 'Use only 3 symbols. Give a reference card.',
    },
  ],
  'non-verbal-thinking': [
    {
      id: 'nvt-1', name: 'Pattern Blocks', level: 'beginner',
      duration: 5, materials: ['Code editor', 'Data files'],
      description: 'Copy and extend visual patterns without counting.',
      instructions: 'Arrange blocks/objects in a pattern. Have the child copy it exactly, then extend it. Start with 2D patterns, move to 3D arrangements.',
      scoring: '1: Cannot copy. 2: Copies simple 3-item patterns. 3: Copies 5+ item patterns. 4: Extends patterns. 5: Creates original patterns.',
      harder: 'Use rotation (pattern flips/rotates). Use negative space.',
      easier: 'Use only 2 colors. Use large, distinct objects.',
    },
    {
      id: 'nvt-2', name: 'Mental Folding', level: 'intermediate',
      duration: 7, materials: ['Document', 'Analysis tool'],
      description: 'Predict what a folded and cut paper will look like unfolded.',
      instructions: 'Fold a paper, cut a small shape from the folded edge. Ask the child to draw what it will look like unfolded before you actually unfold it.',
      scoring: '1: Cannot predict. 2: Predicts simple single cuts. 3: Predicts multiple cuts. 4: Predicts complex patterns. 5: Explains the symmetry logic.',
      harder: 'Multiple folds. Asymmetric cuts. Curved cuts.',
      easier: 'Single fold. Simple straight cut. Show the answer after each try.',
    },
  ],
  'memory-info': [
    {
      id: 'mi-1', name: 'Follow the Leader', level: 'beginner',
      duration: 5, materials: ['None'],
      description: 'Follow increasingly complex multi-step instructions.',
      instructions: 'Give 2-step instructions: "Touch your nose, then clap twice." Increase to 3, 4, 5 steps. Use silly actions to make it fun.',
      scoring: '1: Cannot follow 2 steps. 2: Follows 2 steps. 3: Follows 3 steps. 4: Follows 4 steps. 5: Follows 5+ steps.',
      harder: 'Add conditional steps ("If I smile, clap; if I frown, stomp").',
      easier: 'Demonstrate each step as you say it. Use only 2 steps.',
    },
    {
      id: 'mi-2', name: 'Memory Chain', level: 'intermediate',
      duration: 7, materials: ['None'],
      description: 'Remember and repeat increasingly long sequences.',
      instructions: 'Say a sequence of words/numbers. Have the child repeat them back. Start with 3 items, add one each round. "Cat, book, sun" → "Cat, book, sun, tree" → etc.',
      scoring: '1: Recalls 2 items. 2: Recalls 3 items. 3: Recalls 4 items. 4: Recalls 5 items. 5: Recalls 7+ items.',
      harder: 'Use unrelated words. Use backwards recall. Add a 5-second delay.',
      easier: 'Use related words (all animals). Use visual cues.',
    },
    {
      id: 'mi-3', name: 'Song Lyrics', level: 'advanced',
      duration: 7, materials: ['None'],
      description: 'Memorize and recall song lyrics or poems of increasing length.',
      instructions: 'Teach a short rhyme or song line by line. Have the child repeat each line, then the whole thing. Increase length over sessions.',
      scoring: '1: Recalls 1 line. 2: Recalls 2 lines. 3: Recalls 4 lines. 4: Recalls 8 lines. 5: Recalls full song/poem.',
      harder: 'Use nonsense words. Use a foreign language song.',
      easier: 'Use familiar nursery rhymes. Add hand motions.',
    },
  ],
  'predicative-speech': [
    {
      id: 'ps-1', name: 'Finish My Sentence', level: 'beginner',
      duration: 5, materials: ['None'],
      description: 'Predict how sentences will end based on context.',
      instructions: 'Start a sentence and pause before the last word. Have the child predict the ending. "The bird flew up into the ___." Gradually use less predictable endings.',
      scoring: '1: Cannot predict. 2: Predicts obvious endings. 3: Predicts varied endings. 4: Predicts complex endings. 5: Explains why the ending fits.',
      harder: 'Use less common sentence structures. Use idioms.',
      easier: 'Use familiar stories. Give 2 choices.',
    },
    {
      id: 'ps-2', name: 'Story Prediction', level: 'intermediate',
      duration: 7, materials: ['Book'],
      description: 'Predict what happens next in a story.',
      instructions: 'Read a story, pausing at key moments. Ask "What do you think happens next?" Discuss why the prediction makes sense.',
      scoring: '1: Random guesses. 2: Simple predictions based on pictures. 3: Predictions based on story logic. 4: Predicts plot twists. 5: Predicts character motivations.',
      harder: 'Use stories without pictures. Use mystery/suspense stories.',
      easier: 'Use familiar stories. Pause at obvious moments.',
    },
  ],
  'lexical-memory': [
    {
      id: 'lm-1', name: 'Word List', level: 'beginner',
      duration: 5, materials: ['Text editor', 'Terminal'],
      description: 'Remember and recall lists of words.',
      instructions: 'Read a list of 5 words. Have the child repeat them immediately. Then after 1 minute, ask again. Track how many they remember.',
      scoring: '1: Recalls 0-1 words. 2: Recalls 2-3 words. 3: Recalls 4-5 words. 4: Recalls 5+ after delay. 5: Recalls in order.',
      harder: 'Use longer lists. Add a longer delay. Use abstract words.',
      easier: 'Use pictures. Use category words (all fruits).',
    },
    {
      id: 'lm-2', name: 'Category Fluency', level: 'intermediate',
      duration: 5, materials: ['Timer'],
      description: 'Name as many items in a category as possible in 1 minute.',
      instructions: 'Pick a category (animals, foods, colors). Set a timer for 1 minute. Count how many the child can name. Track improvement over sessions.',
      scoring: '1: Names 0-3. 2: Names 4-6. 3: Names 7-10. 4: Names 11-15. 5: Names 16+ with subcategories.',
      harder: 'Use harder categories (things that are round, things made of metal).',
      easier: 'Use very familiar categories (family members, toys).',
    },
  ],
  'motor-symbol-seq': [
    {
      id: 'mss-1', name: 'Trace and Write', level: 'beginner',
      duration: 5, materials: ['Text editor', 'Terminal'],
      description: 'Trace symbols with one eye covered to force sequencing.',
      instructions: 'Have the child cover one eye. Draw dotted letters/numbers for them to trace. Focus on correct stroke order, not perfection.',
      scoring: '1: Cannot trace. 2: Traces with many errors. 3: Traces accurately. 4: Writes from memory with correct sequence. 5: Writes fluently.',
      harder: 'Use cursive. Use complex symbols. Reduce visual guides.',
      easier: 'Use large dotted letters. Use finger tracing in sand first.',
    },
    {
      id: 'mss-2', name: 'Air Writing', level: 'intermediate',
      duration: 5, materials: ['None'],
      description: 'Write letters/numbers in the air with eyes closed.',
      instructions: 'Say a letter or number. Have the child close their eyes and "write" it in the air with their finger. Check for correct formation and sequence.',
      scoring: '1: Random movements. 2: Recognizable but messy. 3: Correct formation. 4: Correct sequence of multiple symbols. 5: Writes words fluently.',
      harder: 'Write whole words. Write backwards. Write with non-dominant hand.',
      easier: 'Guide their hand first. Use large movements.',
    },
  ],
  'symbol-recognition': [
    {
      id: 'sr-1', name: 'Flash Cards', level: 'beginner',
      duration: 5, materials: ['Flash cards', 'Study notes'],
      description: 'Quickly recognize and name symbols shown briefly.',
      instructions: 'Write letters/numbers on cards. Flash each card for 1 second. Have the child name it. Track speed and accuracy.',
      scoring: '1: Recognizes 0-3. 2: Recognizes 4-6. 3: Recognizes 7-10. 4: Recognizes all with 1-second flash. 5: Recognizes with 0.5-second flash.',
      harder: 'Use similar-looking symbols (b/d/p/q). Use non-English alphabets.',
      easier: 'Use large, clear symbols. Show for 3 seconds.',
    },
    {
      id: 'sr-2', name: 'Symbol Search', level: 'intermediate',
      duration: 7, materials: ['Legal text, Code files'],
      description: 'Find all instances of a specific symbol in a block of text.',
      instructions: 'Pick a letter (e.g., "e"). Have the child scan a paragraph and circle every instance. Time them. Track speed improvement.',
      scoring: '1: Finds <50%. 2: Finds 50-70%. 3: Finds 70-90%. 4: Finds >90%. 5: Finds all quickly.',
      harder: 'Use similar letters (find "b" among "d"s). Use numbers.',
      easier: 'Use large text. Use a single sentence.',
    },
  ],
  'bocas-speech': [
    {
      id: 'bs-1', name: 'Tongue Twisters', level: 'beginner',
      duration: 5, materials: ['None'],
      description: 'Practice multi-syllabic words and sound combinations.',
      instructions: 'Say a tongue twister slowly. Have the child repeat it. Gradually increase speed. "She sells seashells" → "Unique New York" → "Irish wristwatch."',
      scoring: '1: Cannot repeat. 2: Repeats slowly with errors. 3: Repeats correctly slowly. 4: Repeats at normal speed. 5: Creates own tongue twisters.',
      harder: 'Use longer, more complex phrases. Increase speed.',
      easier: 'Use 2-word combinations. Break into syllables.',
    },
    {
      id: 'bs-2', name: 'Sound Matching', level: 'intermediate',
      duration: 5, materials: ['None'],
      description: 'Identify and produce specific speech sounds.',
      instructions: 'Say a word. Ask the child to identify the first/last/middle sound. "What sound does "cat" start with?" "What sound is in the middle of "sun"?"',
      scoring: '1: Cannot identify sounds. 2: Identifies first sounds. 3: Identifies last sounds. 4: Identifies middle sounds. 5: Blends and segments sounds.',
      harder: 'Use consonant blends (str, spl). Use nonsense words.',
      easier: 'Use single-syllable words. Give 2 choices.',
    },
  ],
  'quantification': [
    {
      id: 'q-1', name: 'How Many?', level: 'beginner',
      duration: 5, materials: ['Financial data, Spreadsheet'],
      description: 'Estimate quantities without counting.',
      instructions: 'Show a small group of objects for 3 seconds. Cover them. Ask "How many?" Start with 1-3, increase to 5-10. No counting allowed.',
      scoring: '1: Random guesses. 2: Accurate for 1-3. 3: Accurate for 4-6. 4: Accurate for 7-10. 5: Accurate for 10+ with quick estimation.',
      harder: 'Use scattered arrangements. Use similar-colored objects. Add distractors.',
      easier: 'Use distinct, large objects. Arrange in a line.',
    },
    {
      id: 'q-2', name: 'More or Less?', level: 'intermediate',
      duration: 5, materials: ['Data sets'],
      description: 'Compare quantities and determine which is larger/smaller.',
      instructions: 'Show two groups of objects. Ask "Which has more?" without counting. Gradually make the differences smaller (5 vs 6, 8 vs 9).',
      scoring: '1: Cannot compare. 2: Compares with large differences. 3: Compares with small differences. 4: Compares 3+ groups. 5: Estimates exact differences.',
      harder: 'Use abstract quantities (dots on a card). Use fractions.',
      easier: 'Use very different quantities (2 vs 10). Use distinct colors.',
    },
    {
      id: 'q-3', name: 'Mental Math Race', level: 'advanced',
      duration: 7, materials: ['Timer'],
      description: 'Solve simple math problems mentally without fingers or paper.',
      instructions: 'Say a simple math problem. The child solves it mentally. Time each answer. Track speed and accuracy over sessions.',
      scoring: '1: Cannot solve mentally. 2: Solves with fingers. 3: Solves simple (1+2). 4: Solves within 5 seconds. 5: Solves within 2 seconds.',
      harder: 'Use larger numbers. Use subtraction. Use word problems.',
      easier: 'Use visual objects. Use numbers 1-5 only.',
    },
  ],
  'object-recognition': [
    {
      id: 'or-1', name: 'What Changed?', level: 'beginner',
      duration: 5, materials: ['Documents', 'Case files'],
      description: 'Notice when objects are added, removed, or changed.',
      instructions: 'Place 5 objects on a tray. Let the child study them for 30 seconds. Remove one. Ask "What\'s missing?" Increase objects and changes.',
      scoring: '1: Cannot identify changes. 2: Identifies 1 change. 3: Identifies 2 changes. 4: Identifies 3+ changes. 5: Identifies subtle changes (position, orientation).',
      harder: 'Change position instead of removing. Use similar objects. Add more objects.',
      easier: 'Use 3 very different objects. Remove obvious ones.',
    },
    {
      id: 'or-2', name: 'Detail Detective', level: 'intermediate',
      duration: 7, materials: ['Legal documents, System logs'],
      description: 'Study a picture and recall specific details from memory.',
      instructions: 'Show a detailed picture for 30 seconds. Remove it. Ask specific questions: "What color was the hat?" "How many windows?" "Was there a dog?"',
      scoring: '1: Recalls 0-2 details. 2: Recalls 3-4 details. 3: Recalls 5-6 details. 4: Recalls 7-8 details. 5: Recalls 9+ details with accuracy.',
      harder: 'Use more complex scenes. Shorter viewing time. Ask about spatial relationships.',
      easier: 'Use simple pictures. Ask about obvious features.',
    },
  ],
  'auditory-speech': [
    {
      id: 'as-1', name: 'Same or Different?', level: 'beginner',
      duration: 5, materials: ['None'],
      description: 'Distinguish between similar-sounding words.',
      instructions: 'Say two words. Ask "Same or different?" Use minimal pairs: bat/pat, ship/sheep, think/sink. Start with very different words, move to similar.',
      scoring: '1: Cannot distinguish. 2: Distinguishes very different words. 3: Distinguishes minimal pairs. 4: Distinguishes in noisy conditions. 5: Identifies the specific difference.',
      harder: 'Add background noise. Use nonsense words. Use multi-syllabic words.',
      easier: 'Use very different words (cat/dog). Use visual cues.',
    },
    {
      id: 'as-2', name: 'Sound Patterns', level: 'intermediate',
      duration: 5, materials: ['None'],
      description: 'Clap back rhythmic patterns.',
      instructions: 'Clap a simple rhythm. Have the child clap it back. Start with 2-3 beats, increase complexity. "clap-clap-pause-clap"',
      scoring: '1: Cannot repeat. 2: Repeats 2-beat patterns. 3: Repeats 3-beat patterns. 4: Repeats 4-beat patterns. 5: Repeats complex patterns with variations.',
      harder: 'Use different sounds (clap, stomp, snap). Vary tempo.',
      easier: 'Use slow, simple patterns. Let them watch your hands.',
    },
  ],
  'spatial-reasoning': [
    {
      id: 'sp-1', name: 'Mental Rotation', level: 'beginner',
      duration: 5, materials: ['Text editor', 'Terminal', 'Data'],
      description: 'Identify what a shape looks like when rotated.',
      instructions: 'Draw a simple shape. Show 3 rotated versions. Ask which one matches. Start with simple rotations (90°), move to complex (45°, flipped).',
      scoring: '1: Cannot identify. 2: Identifies 90° rotations. 3: Identifies 180° rotations. 4: Identifies mirror images. 5: Mentally rotates complex shapes.',
      harder: 'Use 3D shapes. Use asymmetrical shapes. Add multiple rotations.',
      easier: 'Use physical blocks they can actually rotate. Use simple shapes.',
    },
    {
      id: 'sp-2', name: 'Build This', level: 'intermediate',
      duration: 7, materials: ['System components, Code modules'],
      description: 'Recreate a 3D structure from a 2D picture.',
      instructions: 'Build a simple structure. Show it to the child, then hide it. Have them build one exactly like it from memory. Increase complexity.',
      scoring: '1: Cannot recreate. 2: Recreates 3-block structures. 3: Recreates 5-block structures. 4: Recreates 8+ block structures. 5: Recreates from a photo.',
      harder: 'Use a photo instead of a live model. Use monochrome blocks.',
      easier: 'Let them look while building. Use large, distinct blocks.',
    },
  ],
  'mechanical-reasoning': [
    {
      id: 'mr-1', name: 'How Does It Work?', level: 'beginner',
      duration: 5, materials: ['System architecture diagrams'],
      description: 'Explain how simple mechanical objects work.',
      instructions: 'Show a simple object (scissors, pencil sharpener, zipper). Ask "How does this work?" Have them explain the mechanism in their own words.',
      scoring: '1: Cannot explain. 2: Gives 1-step explanation. 3: Gives 2-step explanation. 4: Gives multi-step explanation. 5: Identifies cause and effect in the mechanism.',
      harder: 'Use more complex mechanisms (can opener, lock and key).',
      easier: 'Use very simple objects (spoon, cup). Demonstrate first.',
    },
    {
      id: 'mr-2', name: 'What If?', level: 'intermediate',
      duration: 7, materials: ['None'],
      description: 'Predict what happens if a part of a system changes.',
      instructions: 'Describe a simple system (a ramp with a ball). Ask "What if the ramp is steeper?" "What if the ball is heavier?" Have them predict the outcome.',
      scoring: '1: Cannot predict. 2: Predicts obvious outcomes. 3: Predicts with reasoning. 4: Predicts multiple outcomes. 5: Explains the underlying principle.',
      harder: 'Use more complex systems (pulley, lever). Use counterintuitive scenarios.',
      easier: 'Use familiar systems (sliding on a slide). Demonstrate.',
    },
  ],
  'abstract-reasoning': [
    {
      id: 'ar-1', name: 'Step by Step', level: 'beginner',
      duration: 5, materials: ['Text editor', 'Terminal'],
      description: 'Follow a sequence of steps to complete a task.',
      instructions: 'Give a 3-step sequence: "Draw a circle. Draw a triangle on top. Draw two dots inside the circle." Have them follow the steps in order.',
      scoring: '1: Cannot follow sequence. 2: Follows 2-step sequences. 3: Follows 3-step sequences. 4: Follows 4-step sequences. 5: Creates own sequences.',
      harder: 'Use more steps. Use conditional steps. Use abstract instructions.',
      easier: 'Use 2 steps. Demonstrate each step.',
    },
    {
      id: 'ar-2', name: 'Pattern Rules', level: 'intermediate',
      duration: 7, materials: ['Data', 'Analysis tools'],
      description: 'Discover the rule behind a pattern and apply it.',
      instructions: 'Create a pattern with a hidden rule (red-blue-red-blue OR red-red-blue-red-red-blue). Have the child figure out the rule and extend the pattern.',
      scoring: '1: Cannot find rule. 2: Finds simple alternating rules. 3: Finds complex rules. 4: Finds rules with multiple variables. 5: Creates own rule-based patterns.',
      harder: 'Use 3+ variables. Use nested rules. Use abstract properties.',
      easier: 'Use 2 colors. State the rule explicitly first.',
    },
  ],
  'kinesthetic-perception': [
    {
      id: 'kp-1', name: 'Balance Beam', level: 'beginner',
      duration: 5, materials: ['Balance assessment'],
      description: 'Walk a straight line, heel-to-toe, with eyes open then closed.',
      instructions: 'Create a straight line on the floor with tape. Have the child walk heel-to-toe. First with eyes open, then closed. Time how long they stay on the line.',
      scoring: '1: Cannot walk line. 2: Walks with eyes open, many stumbles. 3: Walks with eyes open, steady. 4: Walks with eyes closed, some stumbles. 5: Walks with eyes closed, steady.',
      harder: 'Walk backwards. Walk with arms crossed. Stand on one foot.',
      easier: 'Make the line wider. Hold their hand.',
    },
    {
      id: 'kp-2', name: 'Body Positions', level: 'intermediate',
      duration: 5, materials: ['None'],
      description: 'Copy body positions with eyes closed.',
      instructions: 'Stand in a pose. Have the child close their eyes. Describe the pose verbally. Have them copy it without looking. "Stand on your right foot, left arm out, right arm up."',
      scoring: '1: Cannot copy. 2: Copies simple positions. 3: Copies with moderate accuracy. 4: Copies complex positions. 5: Holds positions steady.',
      harder: 'Use more complex positions. Add movement sequences.',
      easier: 'Let them watch. Use simple, stable positions.',
    },
  ],
  'kinesthetic-speech': [
    {
      id: 'ks-1', name: 'Mirror Mouth', level: 'beginner',
      duration: 5, materials: ['Mirror'],
      description: 'Watch and copy mouth movements for specific sounds.',
      instructions: 'Stand in front of a mirror. Make a specific mouth shape for a sound (eee, ooo, shh). Have the child copy and feel the position of their tongue and lips.',
      scoring: '1: Cannot copy. 2: Copies with effort. 3: Copies accurately. 4: Holds position. 5: Transitions between positions smoothly.',
      harder: 'Use difficult sound combinations. Use rapid transitions.',
      easier: 'Use exaggerated movements. Touch their face to guide.',
    },
    {
      id: 'ks-2', name: 'Sound Feel', level: 'intermediate',
      duration: 5, materials: ['None'],
      description: 'Identify where in the mouth a sound is made.',
      instructions: 'Say a sound. Ask the child to identify where their tongue is: front, middle, or back of mouth. "Where is your tongue for "t"? For "k"? For "l"?"',
      scoring: '1: Cannot identify. 2: Identifies front sounds. 3: Identifies front and back. 4: Identifies all positions. 5: Explains the mechanics.',
      harder: 'Use sounds at the same position (t/d/n). Use blends.',
      easier: 'Use very different sounds (p vs k). Use a mirror.',
    },
  ],
  'primary-motor': [
    {
      id: 'pm-1', name: 'Shape Tracing', level: 'beginner',
      duration: 5, materials: ['Text editor', 'Terminal'],
      description: 'Trace shapes with consistent, controlled movements.',
      instructions: 'Draw large shapes (circle, square, triangle) with dotted lines. Have the child trace them, focusing on smooth, consistent strokes. Not speed — control.',
      scoring: '1: Cannot trace. 2: Traces with many breaks. 3: Traces with few breaks. 4: Traces smoothly. 5: Traces with consistent pressure and speed.',
      harder: 'Use smaller shapes. Use complex shapes. Use mazes.',
      easier: 'Use very large shapes. Use finger paint instead of pencil.',
    },
    {
      id: 'pm-2', name: 'Dot to Dot', level: 'intermediate',
      duration: 7, materials: ['Text editor', 'Terminal'],
      description: 'Connect numbered dots with straight, controlled lines.',
      instructions: 'Create dot-to-dot puzzles. Start with 5 dots, increase to 20+. Focus on connecting accurately, not speed.',
      scoring: '1: Cannot connect. 2: Connects with large errors. 3: Connects with small errors. 4: Connects accurately. 5: Connects quickly and accurately.',
      harder: 'Use more dots. Use smaller dots. Use curved connections.',
      easier: 'Use fewer, larger dots. Use a ruler initially.',
    },
  ],
  'visual-span': [
    {
      id: 'vs-1', name: 'Flash and Recall', level: 'beginner',
      duration: 5, materials: ['Flash cards', 'Study notes'],
      description: 'Recall what was seen in a brief flash.',
      instructions: 'Draw 1-3 items on a card. Flash it for 1 second. Ask "What did you see?" Start with 1 item, increase to 3-5. Track accuracy.',
      scoring: '1: Recalls 0 items. 2: Recalls 1 item. 3: Recalls 2 items. 4: Recalls 3 items. 5: Recalls 4+ items with details.',
      harder: 'Use more items. Use shorter flash. Use similar items.',
      easier: 'Use 1 large, distinct item. Flash for 3 seconds.',
    },
    {
      id: 'vs-2', name: 'Peripheral Scan', level: 'intermediate',
      duration: 7, materials: ['Text editor', 'Terminal'],
      description: 'Identify items in peripheral vision without moving eyes.',
      instructions: 'Have the child stare at a fixed point. Hold up a card with a symbol in their peripheral vision. Ask them to identify it without moving their eyes.',
      scoring: '1: Cannot identify. 2: Identifies large symbols. 3: Identifies medium symbols. 4: Identifies small symbols. 5: Identifies symbols at wider angles.',
      harder: 'Use smaller symbols. Use wider angles. Use similar symbols.',
      easier: 'Use large, bright symbols. Start at narrow angles.',
    },
  ],
};

// Get exercises for a specific function at the right difficulty level
export function getExercisesForFunction(functionId, score) {
  const all = EXERCISES[functionId] || [];
  if (all.length === 0) return [];
  
  // Score 1-2: beginner exercises
  // Score 3: intermediate exercises
  // Score 4-5: advanced exercises (maintenance)
  if (score <= 2) return all.filter(e => e.level === 'beginner');
  if (score === 3) return all.filter(e => e.level === 'intermediate');
  return all.filter(e => e.level === 'advanced');
}

// Get recommended warmup exercises for a student
export function getRecommendedWarmup(studentId, store) {
  const state = store.get();
  const cognitive = state.cognitive || {};
  const assessments = (cognitive[studentId] && cognitive[studentId].assessments) || {};
  
  // Find the 2-3 lowest-scored functions that need work
  const sorted = Object.entries(assessments)
    .filter(([, a]) => a.score < 4)
    .sort(([, a], [, b]) => a.score - b.score);
  
  // Rotate based on day of week
  const dayOfWeek = new Date().getDay();
  const pick = sorted.slice(0, Math.min(3, sorted.length));
  
  return pick.map(([id, data]) => {
    const fn = COGNITIVE_FUNCTIONS.find(f => f.id === id);
    const exercises = getExercisesForFunction(id, data.score);
    return {
      functionId: id,
      function: fn,
      score: data.score,
      exercise: exercises.length > 0 ? exercises[dayOfWeek % exercises.length] : null,
      lastAssessed: data.lastAssessed,
    };
  });
}

// Calculate overall cognitive score
export function overallCognitiveScore(studentId, store) {
  const state = store.get();
  const cognitive = state.cognitive || {};
  const assessments = (cognitive[studentId] && cognitive[studentId].assessments) || {};
  const scores = Object.values(assessments).map(a => a.score);
  if (scores.length === 0) return null;
  return {
    average: (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1),
    total: scores.length,
    assessed: Object.keys(assessments).length,
    lowest: Math.min(...scores),
    highest: Math.max(...scores),
  };
}

// Get trend data (last 30 days)
export function cognitiveTrend(studentId, store) {
  const state = store.get();
  const cognitive = state.cognitive || {};
  const sessions = (cognitive[studentId] && cognitive[studentId].sessions) || {};
  const dates = Object.keys(sessions).sort();
  const recent = dates.slice(-30);
  
  if (recent.length < 2) return { trend: 'insufficient-data', data: [] };
  
  const byDate = recent.map(dateKey => {
    const daySessions = sessions[dateKey] || [];
    const scores = daySessions.map(s => s.score).filter(s => s > 0);
    return {
      date: dateKey,
      avgScore: scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length) : null,
      count: daySessions.length,
    };
  }).filter(d => d.avgScore !== null);
  
  if (byDate.length < 2) return { trend: 'insufficient-data', data: byDate };
  
  const firstAvg = byDate[0].avgScore;
  const lastAvg = byDate[byDate.length - 1].avgScore;
  const diff = lastAvg - firstAvg;
  
  return {
    trend: diff > 0.5 ? 'improving' : diff < -0.5 ? 'declining' : 'stable',
    change: diff.toFixed(1),
    data: byDate,
  };
}
