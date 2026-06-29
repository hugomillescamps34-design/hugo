// ============================================================
//  BANQUE DE QUESTIONS TOEIC READING — Part 5, 6, 7
//  80+ questions avec explications en français
// ============================================================

// --------------- PART 5 — INCOMPLETE SENTENCES (40 q) ---------------

export const part5Questions = [

  // === TEMPS VERBAUX (10) ===
  {
    id: 'p5_t01', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'grammar_tenses', categoryLabel: 'Les temps verbaux',
    question: 'The report _____ by the time the director arrived at the office.',
    options: [
      { id: 'A', text: 'has been completed' },
      { id: 'B', text: 'had been completed' },
      { id: 'C', text: 'was completing' },
      { id: 'D', text: 'will be completed' },
    ],
    answer: 'B',
    explanation: 'On utilise le **Past Perfect Passif** (had been + participe passé) car l\'action de compléter le rapport s\'est terminée AVANT l\'arrivée du directeur. Deux événements passés = on utilise le past perfect pour le plus ancien.',
    grammarPoint: 'Past Perfect Passif — antériorité dans le passé.',
  },
  {
    id: 'p5_t02', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'grammar_tenses', categoryLabel: 'Les temps verbaux',
    question: 'Ms. Chen _____ for this company since she graduated from university in 2017.',
    options: [
      { id: 'A', text: 'works' },
      { id: 'B', text: 'worked' },
      { id: 'C', text: 'has been working' },
      { id: 'D', text: 'had worked' },
    ],
    answer: 'C',
    explanation: 'Le **Present Perfect Continu** (has been working) s\'utilise pour une action qui a commencé dans le passé et qui continue encore maintenant. L\'indice "since 2017" confirme la durée jusqu\'au présent.',
    grammarPoint: 'Present Perfect Continuous — action qui dure depuis le passé jusqu\'au présent.',
  },
  {
    id: 'p5_t03', type: 'incomplete_sentence', part: 5, difficulty: 3,
    category: 'grammar_tenses', categoryLabel: 'Les temps verbaux',
    question: 'By the end of next quarter, the team _____ its sales target for the year.',
    options: [
      { id: 'A', text: 'will reach' },
      { id: 'B', text: 'will have reached' },
      { id: 'C', text: 'reaches' },
      { id: 'D', text: 'has reached' },
    ],
    answer: 'B',
    explanation: 'L\'expression **"By the end of..."** (d\'ici la fin de…) impose le **Future Perfect** (will have + participe passé). Elle indique qu\'une action sera terminée avant un moment futur précis.',
    grammarPoint: 'Future Perfect — action achevée avant un moment futur.',
  },
  {
    id: 'p5_t04', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'grammar_tenses', categoryLabel: 'Les temps verbaux',
    question: 'The CEO suggested that the entire staff _____ the new safety procedures.',
    options: [
      { id: 'A', text: 'follows' },
      { id: 'B', text: 'follow' },
      { id: 'C', text: 'followed' },
      { id: 'D', text: 'will follow' },
    ],
    answer: 'B',
    explanation: 'Après les verbes de suggestion (suggest, recommend, insist, propose…), on utilise le **subjonctif** en anglais : la base verbale sans "s" ni auxiliaire. Ex. : "suggest that everyone follow" (pas "follows").',
    grammarPoint: 'Subjonctif après verbes de suggestion/recommandation.',
  },
  {
    id: 'p5_t05', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'grammar_tenses', categoryLabel: 'Les temps verbaux',
    question: 'The delivery package _____ to your address within three business days.',
    options: [
      { id: 'A', text: 'delivers' },
      { id: 'B', text: 'will be delivered' },
      { id: 'C', text: 'has delivered' },
      { id: 'D', text: 'is delivering' },
    ],
    answer: 'B',
    explanation: 'Le **futur passif** (will be delivered) est nécessaire car la livraison est faite PAR quelqu\'un (la société). Le sujet "package" subit l\'action. La forme active "delivers" serait incorrecte ici.',
    grammarPoint: 'Futur passif — will be + participe passé.',
  },
  {
    id: 'p5_t06', type: 'incomplete_sentence', part: 5, difficulty: 3,
    category: 'grammar_tenses', categoryLabel: 'Les temps verbaux',
    question: 'The project _____ when the budget cuts were announced last month.',
    options: [
      { id: 'A', text: 'is being reviewed' },
      { id: 'B', text: 'was being reviewed' },
      { id: 'C', text: 'has been reviewed' },
      { id: 'D', text: 'had reviewed' },
    ],
    answer: 'B',
    explanation: 'Le **Past Continuous Passif** (was being reviewed) décrit une action en cours dans le passé au moment où un autre événement s\'est produit. "When the cuts were announced" indique le point de référence dans le passé.',
    grammarPoint: 'Past Continuous Passif — action en cours dans le passé.',
  },
  {
    id: 'p5_t07', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'grammar_tenses', categoryLabel: 'Les temps verbaux',
    question: 'Mr. Tanaka _____ in New York for six years before he was transferred to London.',
    options: [
      { id: 'A', text: 'has lived' },
      { id: 'B', text: 'lived' },
      { id: 'C', text: 'had lived' },
      { id: 'D', text: 'was living' },
    ],
    answer: 'C',
    explanation: 'Le **Past Perfect** (had lived) s\'utilise pour une action terminée AVANT une autre action passée. Ici, vivre à New York s\'est terminé AVANT le transfert à Londres. "Before" renforce ce rapport d\'antériorité.',
    grammarPoint: 'Past Perfect — antériorité par rapport à un autre événement passé.',
  },
  {
    id: 'p5_t08', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'grammar_tenses', categoryLabel: 'Les temps verbaux',
    question: 'The monthly financial results _____ at the board meeting every quarter.',
    options: [
      { id: 'A', text: 'presented' },
      { id: 'B', text: 'are presenting' },
      { id: 'C', text: 'are presented' },
      { id: 'D', text: 'present' },
    ],
    answer: 'C',
    explanation: 'Le **présent simple passif** (are presented) s\'utilise pour des actions habituelles où le sujet ("results") subit l\'action. L\'adverbe "every quarter" confirme l\'habitude. La voix passive est ici la plus naturelle.',
    grammarPoint: 'Présent simple passif — habitude, le sujet subit l\'action.',
  },
  {
    id: 'p5_t09', type: 'incomplete_sentence', part: 5, difficulty: 3,
    category: 'grammar_tenses', categoryLabel: 'Les temps verbaux',
    question: 'The quality control team _____ the product specifications three times already this morning.',
    options: [
      { id: 'A', text: 'checked' },
      { id: 'B', text: 'has checked' },
      { id: 'C', text: 'checks' },
      { id: 'D', text: 'had checked' },
    ],
    answer: 'B',
    explanation: 'Le **Present Perfect** (has checked) s\'utilise pour un résultat actuel d\'actions passées. L\'expression "already this morning" indique que l\'on parle d\'expériences de la journée en cours, rattachant l\'action au présent.',
    grammarPoint: 'Present Perfect — bilan d\'actions passées avec lien au présent.',
  },
  {
    id: 'p5_t10', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'grammar_tenses', categoryLabel: 'Les temps verbaux',
    question: 'The conference room _____ for the all-hands meeting when I arrived this morning.',
    options: [
      { id: 'A', text: 'was being set up' },
      { id: 'B', text: 'sets up' },
      { id: 'C', text: 'had been set up' },
      { id: 'D', text: 'is being set up' },
    ],
    answer: 'A',
    explanation: 'La **voix passive du passé continu** (was being set up) décrit une action passive en cours au moment de mon arrivée. L\'action de préparer la salle était en train de se dérouler quand je suis arrivé.',
    grammarPoint: 'Past Continuous Passif — action passive en cours à un moment du passé.',
  },

  // === PRÉPOSITIONS & PHRASAL VERBS (8) ===
  {
    id: 'p5_p01', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'prepositions', categoryLabel: 'Prépositions et phrasal verbs',
    question: 'Ms. Dupont is _____ the marketing and communications department.',
    options: [
      { id: 'A', text: 'in charge of' },
      { id: 'B', text: 'responsible to' },
      { id: 'C', text: 'accounting for' },
      { id: 'D', text: 'in control with' },
    ],
    answer: 'A',
    explanation: '"**In charge of**" signifie "responsable de, qui dirige". C\'est une collocation fixe. On ne dit pas "responsible to a department" (responsible to = answerable to a person), ni "accounting for" (= justifier/expliquer).',
    grammarPoint: 'Collocation : be in charge of + nom.',
  },
  {
    id: 'p5_p02', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'prepositions', categoryLabel: 'Prépositions et phrasal verbs',
    question: 'The deadline was extended _____ an additional two weeks due to unforeseen delays.',
    options: [
      { id: 'A', text: 'with' },
      { id: 'B', text: 'by' },
      { id: 'C', text: 'of' },
      { id: 'D', text: 'for' },
    ],
    answer: 'B',
    explanation: 'Pour exprimer une **quantité de changement** (une différence), on utilise **"by"** : extended by two weeks = prolongé DE deux semaines. "For" indique une durée totale (not applicable ici). "With" et "of" sont incorrects dans ce contexte.',
    grammarPoint: 'By + mesure = exprimer un écart/changement quantitatif.',
  },
  {
    id: 'p5_p03', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'prepositions', categoryLabel: 'Prépositions et phrasal verbs',
    question: 'We very much look forward _____ you at our annual investors\' conference.',
    options: [
      { id: 'A', text: 'to see' },
      { id: 'B', text: 'to seeing' },
      { id: 'C', text: 'seeing' },
      { id: 'D', text: 'at seeing' },
    ],
    answer: 'B',
    explanation: '"**Look forward to**" est un verbe composé où "to" est une **préposition** (pas un infinitif). Après une préposition, on utilise un gérondif (-ing). Donc "look forward to seeing" et non "look forward to see".',
    grammarPoint: 'Look forward to + gérondif (-ing) — "to" est une préposition ici.',
  },
  {
    id: 'p5_p04', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'prepositions', categoryLabel: 'Prépositions et phrasal verbs',
    question: 'In addition _____ submitting the form, please attach copies of your credentials.',
    options: [
      { id: 'A', text: 'of' },
      { id: 'B', text: 'with' },
      { id: 'C', text: 'to' },
      { id: 'D', text: 'for' },
    ],
    answer: 'C',
    explanation: '"**In addition to**" est une locution prépositive fixe signifiant "en plus de". Elle est toujours suivie de "to". Exemples : "In addition to English, she speaks French." Mémorisez cette collocation très courante au TOEIC.',
    grammarPoint: 'In addition to — locution prépositive fixe.',
  },
  {
    id: 'p5_p05', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'prepositions', categoryLabel: 'Prépositions et phrasal verbs',
    question: 'Third-quarter profits rose _____ 18 percent compared to the same period last year.',
    options: [
      { id: 'A', text: 'with' },
      { id: 'B', text: 'on' },
      { id: 'C', text: 'at' },
      { id: 'D', text: 'by' },
    ],
    answer: 'D',
    explanation: 'Pour exprimer une **augmentation ou diminution chiffrée**, on utilise **"by"** : "rose by 18 percent" = a augmenté DE 18 %. À ne pas confondre avec "at" (= à un niveau fixe, ex. "stocks are at 50").',
    grammarPoint: 'Rise / fall / increase / decrease by [chiffre] — variation quantitative.',
  },
  {
    id: 'p5_p06', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'prepositions', categoryLabel: 'Prépositions et phrasal verbs',
    question: 'The press release was issued _____ behalf of the entire board of directors.',
    options: [
      { id: 'A', text: 'in' },
      { id: 'B', text: 'on' },
      { id: 'C', text: 'at' },
      { id: 'D', text: 'by' },
    ],
    answer: 'B',
    explanation: '"**On behalf of**" est une locution fixe signifiant "au nom de, pour le compte de". On dit toujours "on behalf of" (pas "in behalf of", qui est une erreur courante). Très fréquent dans les communications professionnelles.',
    grammarPoint: 'On behalf of — au nom de (locution fixe).',
  },
  {
    id: 'p5_p07', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'prepositions', categoryLabel: 'Prépositions et phrasal verbs',
    question: 'The new marketing strategy is expected to result _____ a significant increase in brand awareness.',
    options: [
      { id: 'A', text: 'from' },
      { id: 'B', text: 'with' },
      { id: 'C', text: 'in' },
      { id: 'D', text: 'at' },
    ],
    answer: 'C',
    explanation: '"**Result in**" signifie "entraîner, provoquer, aboutir à" (cause → effet). À distinguer de "result from" qui signifie "être la conséquence de" (effet ← cause). Ici, la stratégie ENTRAÎNE une augmentation = "result in".',
    grammarPoint: 'Result in (= entraîner) ≠ result from (= être causé par).',
  },
  {
    id: 'p5_p08', type: 'incomplete_sentence', part: 5, difficulty: 3,
    category: 'prepositions', categoryLabel: 'Prépositions et phrasal verbs',
    question: 'The renovation project was carried _____ despite significant budget constraints.',
    options: [
      { id: 'A', text: 'off' },
      { id: 'B', text: 'out' },
      { id: 'C', text: 'on' },
      { id: 'D', text: 'over' },
    ],
    answer: 'B',
    explanation: '"**Carry out**" signifie "exécuter, réaliser, mener à bien". "Carry on" = continuer. "Carry off" = remporter/réussir (un coup difficile). "Carry over" = reporter. Dans le contexte d\'un projet de rénovation, "carry out" est la forme la plus naturelle.',
    grammarPoint: 'Carry out = réaliser/exécuter un projet ou une tâche.',
  },

  // === PRONOMS RELATIFS & CONJONCTIONS (6) ===
  {
    id: 'p5_r01', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'relative_conjunctions', categoryLabel: 'Pronoms relatifs et conjonctions',
    question: 'The employee _____ submitted the highest number of client proposals will receive a bonus.',
    options: [
      { id: 'A', text: 'which' },
      { id: 'B', text: 'whom' },
      { id: 'C', text: 'who' },
      { id: 'D', text: 'whose' },
    ],
    answer: 'C',
    explanation: '"**Who**" est utilisé comme sujet d\'une relative lorsque l\'antécédent est une personne. "Which" est pour les choses, "whom" est l\'objet (ex. "the person whom I called"), "whose" indique la possession.',
    grammarPoint: 'Who (sujet) pour les personnes — Which (sujet) pour les choses.',
  },
  {
    id: 'p5_r02', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'relative_conjunctions', categoryLabel: 'Pronoms relatifs et conjonctions',
    question: '_____ the project was significantly delayed, the team managed to deliver on schedule.',
    options: [
      { id: 'A', text: 'Despite' },
      { id: 'B', text: 'Although' },
      { id: 'C', text: 'Because of' },
      { id: 'D', text: 'In spite' },
    ],
    answer: 'B',
    explanation: '"**Although**" est une conjonction de subordination suivie d\'une **proposition complète** (sujet + verbe). "Despite" et "In spite of" sont des prépositions suivies d\'un nom/gérondif. "In spite" seul est incomplet (doit être "in spite of").',
    grammarPoint: 'Although + sujet + verbe ≠ Despite/In spite of + nom/gérondif.',
  },
  {
    id: 'p5_r03', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'relative_conjunctions', categoryLabel: 'Pronoms relatifs et conjonctions',
    question: 'The contract _____ was signed last month stipulates a penalty for late delivery.',
    options: [
      { id: 'A', text: 'who' },
      { id: 'B', text: 'whom' },
      { id: 'C', text: 'whose' },
      { id: 'D', text: 'which' },
    ],
    answer: 'D',
    explanation: '"**Which**" est utilisé pour les choses et les contrats. Il joue ici le rôle de **sujet** dans la proposition relative. "Who" et "whom" s\'utilisent pour les personnes, "whose" indique la possession.',
    grammarPoint: 'Which — pronom relatif sujet pour les choses.',
  },
  {
    id: 'p5_r04', type: 'incomplete_sentence', part: 5, difficulty: 3,
    category: 'relative_conjunctions', categoryLabel: 'Pronoms relatifs et conjonctions',
    question: '_____ the heavy traffic, Ms. Park managed to arrive at the negotiation on time.',
    options: [
      { id: 'A', text: 'Although' },
      { id: 'B', text: 'Even though' },
      { id: 'C', text: 'Despite' },
      { id: 'D', text: 'However' },
    ],
    answer: 'C',
    explanation: '"**Despite**" est une préposition suivie d\'un **nom/groupe nominal** (ici "the heavy traffic"). "Although" et "Even though" sont des conjonctions suivies d\'une proposition. "However" est un adverbe de liaison, pas une préposition.',
    grammarPoint: 'Despite + groupe nominal ≠ Although/Even though + proposition.',
  },
  {
    id: 'p5_r05', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'relative_conjunctions', categoryLabel: 'Pronoms relatifs et conjonctions',
    question: 'You may use the company vehicle _____ you obtain prior approval from your supervisor.',
    options: [
      { id: 'A', text: 'unless' },
      { id: 'B', text: 'provided that' },
      { id: 'C', text: 'despite' },
      { id: 'D', text: 'however' },
    ],
    answer: 'B',
    explanation: '"**Provided that**" signifie "à condition que" et introduit une condition positive. "Unless" = sauf si (condition négative). Le sens de la phrase est "vous pouvez utiliser le véhicule À CONDITION d\'obtenir l\'accord préalable".',
    grammarPoint: 'Provided that = à condition que (condition positive).',
  },
  {
    id: 'p5_r06', type: 'incomplete_sentence', part: 5, difficulty: 3,
    category: 'relative_conjunctions', categoryLabel: 'Pronoms relatifs et conjonctions',
    question: 'The new regulations apply to all companies, _____ their size or annual turnover.',
    options: [
      { id: 'A', text: 'despite of' },
      { id: 'B', text: 'in spite' },
      { id: 'C', text: 'regardless of' },
      { id: 'D', text: 'even though' },
    ],
    answer: 'C',
    explanation: '"**Regardless of**" signifie "quelle que soit, indépendamment de". C\'est la bonne forme. "Despite of" est une faute (on dit juste "despite"). "In spite" est incomplet (doit être "in spite of"). "Even though" est suivi d\'une proposition.',
    grammarPoint: 'Regardless of = quelle que soit (préposition + nom).',
  },

  // === VOCABULAIRE BUSINESS (6) ===
  {
    id: 'p5_v01', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'vocabulary', categoryLabel: 'Vocabulaire business',
    question: 'The board of directors voted to _____ a new customer loyalty program starting next year.',
    options: [
      { id: 'A', text: 'imply' },
      { id: 'B', text: 'implement' },
      { id: 'C', text: 'implicate' },
      { id: 'D', text: 'impose' },
    ],
    answer: 'B',
    explanation: '"**Implement**" signifie "mettre en œuvre, implémenter un programme". "Imply" = sous-entendre. "Implicate" = impliquer (souvent négativement, dans un scandale). "Impose" = imposer (une règle). Mot très fréquent au TOEIC.',
    grammarPoint: 'Implement (v.) = mettre en place/en œuvre.',
  },
  {
    id: 'p5_v02', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'vocabulary', categoryLabel: 'Vocabulaire business',
    question: 'The company\'s annual _____ reached 50 million dollars, a record for the fourth consecutive year.',
    options: [
      { id: 'A', text: 'profit' },
      { id: 'B', text: 'revenue' },
      { id: 'C', text: 'salary' },
      { id: 'D', text: 'expenditure' },
    ],
    answer: 'B',
    explanation: '"**Revenue**" = chiffre d\'affaires (le total des ventes, AVANT déduction des coûts). "Profit" = bénéfice (ce qu\'il reste APRÈS les coûts). "Salary" = salaire d\'un individu. "Expenditure" = dépenses. Différence revenue/profit cruciale au TOEIC.',
    grammarPoint: 'Revenue = CA (avant coûts) ≠ Profit = bénéfice (après coûts).',
  },
  {
    id: 'p5_v03', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'vocabulary', categoryLabel: 'Vocabulaire business',
    question: 'The training manual provides a _____ overview of all company policies and procedures.',
    options: [
      { id: 'A', text: 'comprehensible' },
      { id: 'B', text: 'comprehending' },
      { id: 'C', text: 'comprehensive' },
      { id: 'D', text: 'comprehended' },
    ],
    answer: 'C',
    explanation: '"**Comprehensive**" = complet, exhaustif (qui couvre tout). À distinguer de "comprehensible" = compréhensible (facile à comprendre). Ces deux mots se ressemblent mais n\'ont pas le même sens. Un piège classique du TOEIC.',
    grammarPoint: 'Comprehensive (= exhaustif) ≠ Comprehensible (= compréhensible).',
  },
  {
    id: 'p5_v04', type: 'incomplete_sentence', part: 5, difficulty: 3,
    category: 'vocabulary', categoryLabel: 'Vocabulaire business',
    question: 'The firm is actively seeking _____ investors to fund its expansion into Asian markets.',
    options: [
      { id: 'A', text: 'perspective' },
      { id: 'B', text: 'prospective' },
      { id: 'C', text: 'respective' },
      { id: 'D', text: 'retrospective' },
    ],
    answer: 'B',
    explanation: '"**Prospective**" = potentiel, futur, à venir (prospective investors = investisseurs potentiels). "Perspective" = point de vue. "Respective" = respectif. "Retrospective" = rétrospectif. Confusion fréquente entre ces quatre mots.',
    grammarPoint: 'Prospective (= potentiel/futur) — adjectif très fréquent au TOEIC.',
  },
  {
    id: 'p5_v05', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'vocabulary', categoryLabel: 'Vocabulaire business',
    question: 'The department head will _____ a series of interviews to fill the vacant position.',
    options: [
      { id: 'A', text: 'make' },
      { id: 'B', text: 'do' },
      { id: 'C', text: 'hold' },
      { id: 'D', text: 'conduct' },
    ],
    answer: 'D',
    explanation: '"**Conduct**" est le verbe correct avec "interviews", "a survey", "research", "a meeting". "Hold" fonctionne aussi avec "a meeting" mais pas "interviews". "Make" et "do" ne se combinent pas avec "interviews" en anglais formel.',
    grammarPoint: 'Conduct + interviews/survey/research (collocations formelles).',
  },
  {
    id: 'p5_v06', type: 'incomplete_sentence', part: 5, difficulty: 3,
    category: 'vocabulary', categoryLabel: 'Vocabulaire business',
    question: 'Please _____ the attached invoice and transfer the payment within 30 days.',
    options: [
      { id: 'A', text: 'revise' },
      { id: 'B', text: 'review' },
      { id: 'C', text: 'overlook' },
      { id: 'D', text: 'oversee' },
    ],
    answer: 'B',
    explanation: '"**Review**" = examiner, étudier attentivement un document. "Revise" = modifier/corriger (un texte). "Overlook" = négliger/ignorer (négatif). "Oversee" = superviser, surveiller une opération. Dans ce contexte de facture, "review" est le seul correct.',
    grammarPoint: 'Review (= examiner) ≠ Revise (= corriger) ≠ Overlook (= ignorer).',
  },

  // === VOIX PASSIVE (5) ===
  {
    id: 'p5_pa01', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'passive_voice', categoryLabel: 'Voix passive',
    question: 'The annual performance reviews _____ by the HR department every December.',
    options: [
      { id: 'A', text: 'conduct' },
      { id: 'B', text: 'are conducted' },
      { id: 'C', text: 'have conducted' },
      { id: 'D', text: 'were conducting' },
    ],
    answer: 'B',
    explanation: 'La **voix passive présente** (are + participe passé) s\'utilise quand le sujet subit l\'action. Ici, les "reviews" sont conduites PAR le département RH — le sujet est l\'objet de l\'action. L\'adverbe "every December" confirme l\'habitude au présent.',
    grammarPoint: 'Présent simple passif = are/is + participe passé.',
  },
  {
    id: 'p5_pa02', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'passive_voice', categoryLabel: 'Voix passive',
    question: 'The new office building _____ last spring after two years of construction.',
    options: [
      { id: 'A', text: 'has inaugurated' },
      { id: 'B', text: 'inaugurated' },
      { id: 'C', text: 'was inaugurated' },
      { id: 'D', text: 'is inaugurating' },
    ],
    answer: 'C',
    explanation: 'Le **prétérit passif** (was + participe passé) s\'utilise pour un événement passé ponctuel en passif. "Last spring" est un repère temporel précis dans le passé. Le bâtiment a été inauguré PAR quelqu\'un — voix passive nécessaire.',
    grammarPoint: 'Prétérit passif = was/were + participe passé.',
  },
  {
    id: 'p5_pa03', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'passive_voice', categoryLabel: 'Voix passive',
    question: 'All staff _____ about the merger via email before the official press announcement.',
    options: [
      { id: 'A', text: 'will notify' },
      { id: 'B', text: 'will be notified' },
      { id: 'C', text: 'notify' },
      { id: 'D', text: 'are notifying' },
    ],
    answer: 'B',
    explanation: 'Le **futur passif** (will be + participe passé) est requis car les employés ("staff") sont notifiés PAR quelqu\'un. Le sujet subit l\'action. "Will notify" serait actif et changerait le sens ("le staff va notifier quelqu\'un").',
    grammarPoint: 'Futur passif = will be + participe passé.',
  },
  {
    id: 'p5_pa04', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'passive_voice', categoryLabel: 'Voix passive',
    question: 'Overtime hours _____ at a rate of 150 percent of the regular hourly wage.',
    options: [
      { id: 'A', text: 'compensate' },
      { id: 'B', text: 'are compensated' },
      { id: 'C', text: 'compensating' },
      { id: 'D', text: 'have compensated' },
    ],
    answer: 'B',
    explanation: 'Les "overtime hours" sont rémunérées PAR l\'employeur — sujet passif. Le **présent simple passif** (are compensated) est correct pour une règle générale. "Compensate" actif signifierait que les heures rémunèrent quelqu\'un, ce qui n\'a pas de sens.',
    grammarPoint: 'Voix passive = sujet qui subit l\'action de l\'employeur/entreprise.',
  },
  {
    id: 'p5_pa05', type: 'incomplete_sentence', part: 5, difficulty: 3,
    category: 'passive_voice', categoryLabel: 'Voix passive',
    question: 'The shipment _____ have been held at customs due to incomplete documentation.',
    options: [
      { id: 'A', text: 'must' },
      { id: 'B', text: 'should' },
      { id: 'C', text: 'can' },
      { id: 'D', text: 'would' },
    ],
    answer: 'A',
    explanation: '"**Must have been**" exprime une déduction logique forte sur le passé (= ça a dû être retenu). "Should have been" = aurait dû être (regret/reproche). "Can have been" est rare. La situation décrit une déduction évidente (documentation incomplète → retenu).',
    grammarPoint: 'Must have been = déduction logique forte sur le passé.',
  },

  // === CONDITIONNEL (5) ===
  {
    id: 'p5_c01', type: 'incomplete_sentence', part: 5, difficulty: 1,
    category: 'conditionals', categoryLabel: 'Conditionnel',
    question: 'If the meeting _____ cancelled, please inform all registered participants immediately.',
    options: [
      { id: 'A', text: 'is' },
      { id: 'B', text: 'was' },
      { id: 'C', text: 'were' },
      { id: 'D', text: 'will be' },
    ],
    answer: 'A',
    explanation: 'Le **conditionnel de type 1** (If + présent simple → impératif/will) exprime une condition réelle et probable. "If the meeting is cancelled" = si la réunion est annulée (situation possible). On n\'utilise pas "will be" dans la proposition en "if".',
    grammarPoint: 'Conditionnel type 1 : If + présent simple, ... impératif/will.',
  },
  {
    id: 'p5_c02', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'conditionals', categoryLabel: 'Conditionnel',
    question: 'If we _____ additional funding, we could launch the product six months earlier.',
    options: [
      { id: 'A', text: 'had' },
      { id: 'B', text: 'have' },
      { id: 'C', text: 'would have' },
      { id: 'D', text: 'will have' },
    ],
    answer: 'A',
    explanation: 'Le **conditionnel de type 2** (If + prétérit → would + infinitif) exprime une situation hypothétique dans le présent. "If we had more funding" = si nous avions des fonds (mais ce n\'est pas le cas). On utilise le prétérit dans la condition.',
    grammarPoint: 'Conditionnel type 2 : If + prétérit, ... would + infinitif (hypothèse).',
  },
  {
    id: 'p5_c03', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'conditionals', categoryLabel: 'Conditionnel',
    question: 'If the management _____ the warning signs earlier, they would have avoided the financial crisis.',
    options: [
      { id: 'A', text: 'recognized' },
      { id: 'B', text: 'had recognized' },
      { id: 'C', text: 'would recognize' },
      { id: 'D', text: 'have recognized' },
    ],
    answer: 'B',
    explanation: 'Le **conditionnel de type 3** (If + past perfect → would have + participe passé) exprime une situation irréelle dans le passé. "If they had recognized" = s\'ils avaient reconnu (mais ils ne l\'ont pas fait). C\'est le regret sur le passé.',
    grammarPoint: 'Conditionnel type 3 : If + past perfect, ... would have + participe passé.',
  },
  {
    id: 'p5_c04', type: 'incomplete_sentence', part: 5, difficulty: 3,
    category: 'conditionals', categoryLabel: 'Conditionnel',
    question: '_____ you require any further assistance, please do not hesitate to contact our support team.',
    options: [
      { id: 'A', text: 'Unless' },
      { id: 'B', text: 'Should' },
      { id: 'C', text: 'However' },
      { id: 'D', text: 'Therefore' },
    ],
    answer: 'B',
    explanation: '"**Should**" en début de phrase remplace "If" dans un style très formel : "Should you require" = "If you should require" = "Si jamais vous avez besoin de". C\'est une inversion conditionnelle. Très fréquent dans les emails professionnels.',
    grammarPoint: 'Should + sujet + verbe = conditionnel formel (inversion).',
  },
  {
    id: 'p5_c05', type: 'incomplete_sentence', part: 5, difficulty: 2,
    category: 'conditionals', categoryLabel: 'Conditionnel',
    question: 'The project will not proceed _____ we receive written approval from all stakeholders.',
    options: [
      { id: 'A', text: 'unless' },
      { id: 'B', text: 'despite' },
      { id: 'C', text: 'so that' },
      { id: 'D', text: 'although' },
    ],
    answer: 'A',
    explanation: '"**Unless**" = sauf si, à moins que. "Unless we receive approval" = "sauf si nous recevons l\'approbation". La phrase signifie que le projet ne procédera PAS si l\'approbation est absente. "Unless" introduit la condition nécessaire (manquante).',
    grammarPoint: 'Unless = sauf si / à moins que (condition négative).',
  },
];

// --------------- PART 6 — TEXT COMPLETION (20 q = 5 textes × 4) ---------------

export const part6Questions = [

  // === TEXTE 1 : Email de confirmation de réunion ===
  {
    id: 'p6_t1_q1', type: 'text_completion', part: 6, difficulty: 2,
    passageId: 'p6_passage_01',
    passageTitle: 'Email — Confirmation de réunion',
    passage: `De : Sarah Mitchell <s.mitchell@globaltech.com>
À : Équipe commerciale
Objet : Confirmation de la réunion trimestrielle

Dear team,

I am writing to confirm that our quarterly review meeting will take place on Friday, March 14, ___1___ the conference room on the third floor. The meeting is scheduled to begin at 9:00 a.m. and should last approximately three hours.

All department heads are ___2___ to present a brief summary of their team's performance over the past quarter. Please ensure your presentations are no longer than ten minutes each. Visual aids such as slides or charts are encouraged.

Lunch will be ___3___ for all attendees. A light buffet will be set up in the adjacent room from 12:00 p.m. onward.

Please confirm your attendance ___4___ replying to this email no later than Wednesday afternoon.

Best regards,
Sarah Mitchell
Operations Director`,
    blankIndex: 1,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [1].',
    options: [
      { id: 'A', text: 'at' },
      { id: 'B', text: 'in' },
      { id: 'C', text: 'on' },
      { id: 'D', text: 'by' },
    ],
    answer: 'B',
    explanation: 'Pour les espaces fermés (pièces, bâtiments, villes), on utilise **"in"** : "in the conference room". "At" s\'utilise pour les lieux de manière générale (at work, at school). "On" s\'utilise pour les surfaces ou les étages (on the third floor), mais ici on parle de la SALLE.',
    grammarPoint: 'In + lieu fermé (salle, bureau) — AT + lieu général.',
  },
  {
    id: 'p6_t1_q2', type: 'text_completion', part: 6, difficulty: 2,
    passageId: 'p6_passage_01',
    passageTitle: 'Email — Confirmation de réunion',
    passage: `De : Sarah Mitchell <s.mitchell@globaltech.com>
À : Équipe commerciale
Objet : Confirmation de la réunion trimestrielle

Dear team,

I am writing to confirm that our quarterly review meeting will take place on Friday, March 14, in the conference room on the third floor. The meeting is scheduled to begin at 9:00 a.m. and should last approximately three hours.

All department heads are ___2___ to present a brief summary of their team's performance over the past quarter. Please ensure your presentations are no longer than ten minutes each. Visual aids such as slides or charts are encouraged.

Lunch will be ___3___ for all attendees. A light buffet will be set up in the adjacent room from 12:00 p.m. onward.

Please confirm your attendance ___4___ replying to this email no later than Wednesday afternoon.

Best regards,
Sarah Mitchell
Operations Director`,
    blankIndex: 2,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [2].',
    options: [
      { id: 'A', text: 'expected' },
      { id: 'B', text: 'expecting' },
      { id: 'C', text: 'expectation' },
      { id: 'D', text: 'expect' },
    ],
    answer: 'A',
    explanation: '"Are expected to" est la construction correcte : **be + adjectif (past participle) + to + verbe**. Ici "expected" fonctionne comme un adjectif attribut après "are". "Are expecting to" serait grammaticalement possible mais change le sens (eux qui s\'attendent à). "Are expected" = on attend d\'eux qu\'ils présentent.',
    grammarPoint: 'Be expected to + infinitif = être censé faire quelque chose.',
  },
  {
    id: 'p6_t1_q3', type: 'text_completion', part: 6, difficulty: 1,
    passageId: 'p6_passage_01',
    passageTitle: 'Email — Confirmation de réunion',
    passage: `De : Sarah Mitchell <s.mitchell@globaltech.com>
À : Équipe commerciale

Dear team,

[...] All department heads are expected to present a brief summary of their team's performance over the past quarter. Please ensure your presentations are no longer than ten minutes each. Visual aids such as slides or charts are encouraged.

Lunch will be ___3___ for all attendees. A light buffet will be set up in the adjacent room from 12:00 p.m. onward.

Please confirm your attendance by replying to this email no later than Wednesday afternoon.

Best regards,
Sarah Mitchell`,
    blankIndex: 3,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [3].',
    options: [
      { id: 'A', text: 'provided' },
      { id: 'B', text: 'providing' },
      { id: 'C', text: 'provision' },
      { id: 'D', text: 'provisional' },
    ],
    answer: 'A',
    explanation: '"**Provided**" (past participle) s\'utilise ici dans la structure passive : "lunch will be provided" = le déjeuner sera fourni. C\'est le participe passé de "provide". "Providing" serait le gérondif/participe présent. "Provision" est un nom. "Provisional" est un adjectif (= provisoire).',
    grammarPoint: 'Will be provided = futur passif (fourni par quelqu\'un).',
  },
  {
    id: 'p6_t1_q4', type: 'text_completion', part: 6, difficulty: 2,
    passageId: 'p6_passage_01',
    passageTitle: 'Email — Confirmation de réunion',
    passage: `De : Sarah Mitchell <s.mitchell@globaltech.com>
À : Équipe commerciale

[...] Lunch will be provided for all attendees. A light buffet will be set up in the adjacent room from 12:00 p.m. onward.

Please confirm your attendance ___4___ replying to this email no later than Wednesday afternoon.

Best regards,
Sarah Mitchell
Operations Director`,
    blankIndex: 4,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [4].',
    options: [
      { id: 'A', text: 'with' },
      { id: 'B', text: 'by' },
      { id: 'C', text: 'through' },
      { id: 'D', text: 'for' },
    ],
    answer: 'B',
    explanation: '"**By + gérondif**" indique le moyen, la méthode : "by replying" = en répondant. C\'est la préposition correcte pour exprimer "le moyen par lequel" on fait quelque chose. "With" serait possible avec un outil, mais pas avec un gérondif de cette façon.',
    grammarPoint: 'By + gérondif = moyen/méthode pour accomplir quelque chose.',
  },

  // === TEXTE 2 : Mémo interne ===
  {
    id: 'p6_t2_q1', type: 'text_completion', part: 6, difficulty: 2,
    passageId: 'p6_passage_02',
    passageTitle: 'Mémo — Nouvelle politique de télétravail',
    passage: `MÉMO INTERNE
DE : Direction des Ressources Humaines
À : Tous les employés
OBJET : Nouvelle politique de télétravail

Effective from the first of next month, employees in eligible positions will be ___1___ to work remotely up to three days per week. This policy has been developed in response to employee feedback gathered during last quarter's satisfaction survey.

To ___2___ for remote work, employees must have completed a minimum of six months of service and have maintained a satisfactory performance rating. Requests must be submitted to line managers at least five business days in advance.

The company will ___3___ the necessary equipment, including a laptop and secure VPN access, to approved remote workers. Personal equipment may be used as a backup only.

This policy is subject to review after six months. Your line manager will be available to answer any ___4___ you may have regarding these new arrangements.`,
    blankIndex: 1,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [1].',
    options: [
      { id: 'A', text: 'eligible' },
      { id: 'B', text: 'able' },
      { id: 'C', text: 'permitted' },
      { id: 'D', text: 'capable' },
    ],
    answer: 'C',
    explanation: '"**Permitted**" (= autorisé) dans la structure "will be permitted to" est le plus précis dans un contexte de politique officielle. "Able to" fonctionne aussi grammaticalement mais est moins formel. "Eligible" s\'utilise seul sans "to" (eligible for remote work). "Capable" = compétent techniquement.',
    grammarPoint: 'Be permitted to = être autorisé à (langage formel).',
  },
  {
    id: 'p6_t2_q2', type: 'text_completion', part: 6, difficulty: 2,
    passageId: 'p6_passage_02',
    passageTitle: 'Mémo — Nouvelle politique de télétravail',
    passage: `[...] Effective from the first of next month, employees in eligible positions will be permitted to work remotely up to three days per week.

To ___2___ for remote work, employees must have completed a minimum of six months of service and have maintained a satisfactory performance rating. Requests must be submitted to line managers at least five business days in advance.

The company will provide the necessary equipment [...].`,
    blankIndex: 2,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [2].',
    options: [
      { id: 'A', text: 'apply' },
      { id: 'B', text: 'qualify' },
      { id: 'C', text: 'appeal' },
      { id: 'D', text: 'request' },
    ],
    answer: 'B',
    explanation: '"**Qualify for**" = remplir les critères pour, avoir droit à. Dans ce contexte, il s\'agit de remplir les conditions pour le télétravail. "Apply for" = postuler/faire une demande. "Appeal" = faire appel (légal). "Request" = demander, mais ne se construit pas avec "for" de cette façon.',
    grammarPoint: 'Qualify for = remplir les conditions requises pour.',
  },
  {
    id: 'p6_t2_q3', type: 'text_completion', part: 6, difficulty: 1,
    passageId: 'p6_passage_02',
    passageTitle: 'Mémo — Nouvelle politique de télétravail',
    passage: `[...] To qualify for remote work, employees must have completed a minimum of six months of service and have maintained a satisfactory performance rating.

The company will ___3___ the necessary equipment, including a laptop and secure VPN access, to approved remote workers.

This policy is subject to review after six months. [...]`,
    blankIndex: 3,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [3].',
    options: [
      { id: 'A', text: 'supply' },
      { id: 'B', text: 'provide' },
      { id: 'C', text: 'offer' },
      { id: 'D', text: 'distribute' },
    ],
    answer: 'B',
    explanation: '"**Provide** equipment to someone" est la construction la plus naturelle en anglais professionnel. "Supply" fonctionne aussi (supply equipment to) mais est plus courant pour les matières premières. "Offer" implique le choix. "Distribute" = distribuer (contexte de masse).',
    grammarPoint: 'Provide something to someone = fournir quelque chose à quelqu\'un.',
  },
  {
    id: 'p6_t2_q4', type: 'text_completion', part: 6, difficulty: 1,
    passageId: 'p6_passage_02',
    passageTitle: 'Mémo — Nouvelle politique de télétravail',
    passage: `[...] This policy is subject to review after six months. Your line manager will be available to answer any ___4___ you may have regarding these new arrangements.`,
    blankIndex: 4,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [4].',
    options: [
      { id: 'A', text: 'questions' },
      { id: 'B', text: 'questioning' },
      { id: 'C', text: 'questionnaire' },
      { id: 'D', text: 'quest' },
    ],
    answer: 'A',
    explanation: '"**Questions**" est le seul nom qui s\'utilise naturellement après "any" dans "answer any questions". "Questioning" est un gérondif ou adjectif (a questioning look). "Questionnaire" est un formulaire. "Quest" = quête (littéraire). La collocation "answer questions" est fondamentale.',
    grammarPoint: 'Answer any questions = répondre à toutes les questions (collocation).',
  },

  // === TEXTE 3 : Email de réclamation ===
  {
    id: 'p6_t3_q1', type: 'text_completion', part: 6, difficulty: 2,
    passageId: 'p6_passage_03',
    passageTitle: 'Email — Réclamation client',
    passage: `DE : Thomas Beaumont <t.beaumont@nexacorp.fr>
À : customer.service@fastship.com
OBJET : Order #FR-48291 — Delayed Shipment

Dear Customer Service Team,

I am writing to express my dissatisfaction ___1___ the handling of my recent order. Order #FR-48291 was placed on October 3rd with an estimated delivery date of October 8th. As of today, October 15th, the package has still not arrived.

I contacted your tracking portal on two separate occasions, but the information ___2___ was contradictory and unhelpful. On both occasions, the status simply indicated "in transit" without any further explanation.

This delay has caused significant disruption to our operations, as the items ordered were ___3___ for an important client presentation scheduled for October 10th.

I would appreciate a full refund or an expedited replacement shipment at no ___4___ charge. I expect a response within 24 hours.

Sincerely,
Thomas Beaumont`,
    blankIndex: 1,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [1].',
    options: [
      { id: 'A', text: 'about' },
      { id: 'B', text: 'with' },
      { id: 'C', text: 'at' },
      { id: 'D', text: 'for' },
    ],
    answer: 'B',
    explanation: 'La collocation est "**dissatisfaction with**" (mécontentement avec/vis-à-vis de). On dit "satisfied with", "dissatisfied with", "dissatisfaction with" — toujours "with". "Dissatisfaction about" serait moins formel et moins précis.',
    grammarPoint: 'Dissatisfaction with = mécontentement vis-à-vis de (collocation).',
  },
  {
    id: 'p6_t3_q2', type: 'text_completion', part: 6, difficulty: 3,
    passageId: 'p6_passage_03',
    passageTitle: 'Email — Réclamation client',
    passage: `[...] I contacted your tracking portal on two separate occasions, but the information ___2___ was contradictory and unhelpful. On both occasions, the status simply indicated "in transit" without any further explanation.`,
    blankIndex: 2,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [2].',
    options: [
      { id: 'A', text: 'provided' },
      { id: 'B', text: 'providing' },
      { id: 'C', text: 'to provide' },
      { id: 'D', text: 'that provides' },
    ],
    answer: 'A',
    explanation: '"**Provided**" est un participe passé utilisé comme adjectif/relative réduite : "the information provided" = "the information that was provided" = les informations fournies. C\'est une réduction de proposition relative. "Providing" voudrait dire "the information that provides" (qui fournit).',
    grammarPoint: 'Participe passé en position post-nominale = relative réduite (passif).',
  },
  {
    id: 'p6_t3_q3', type: 'text_completion', part: 6, difficulty: 2,
    passageId: 'p6_passage_03',
    passageTitle: 'Email — Réclamation client',
    passage: `[...] This delay has caused significant disruption to our operations, as the items ordered were ___3___ for an important client presentation scheduled for October 10th.`,
    blankIndex: 3,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [3].',
    options: [
      { id: 'A', text: 'required' },
      { id: 'B', text: 'requiring' },
      { id: 'C', text: 'requirement' },
      { id: 'D', text: 'require' },
    ],
    answer: 'A',
    explanation: '"**Required**" est le participe passé utilisé comme adjectif : "were required for" = étaient nécessaires/requis pour. Structure : "be required for + objectif". "Requiring" serait actif (les articles qui exigent quelque chose). "Requirement" est un nom.',
    grammarPoint: 'Be required for = être nécessaire pour (adjectif post-verbal).',
  },
  {
    id: 'p6_t3_q4', type: 'text_completion', part: 6, difficulty: 1,
    passageId: 'p6_passage_03',
    passageTitle: 'Email — Réclamation client',
    passage: `[...] I would appreciate a full refund or an expedited replacement shipment at no ___4___ charge. I expect a response within 24 hours.`,
    blankIndex: 4,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [4].',
    options: [
      { id: 'A', text: 'additional' },
      { id: 'B', text: 'addition' },
      { id: 'C', text: 'additionally' },
      { id: 'D', text: 'added' },
    ],
    answer: 'A',
    explanation: 'L\'expression "**at no additional charge**" = sans frais supplémentaires est une locution très courante en anglais commercial. "Additional" est l\'adjectif qui modifie le nom "charge". "Addition" (nom) et "additionally" (adverbe) ne peuvent pas modifier un nom directement.',
    grammarPoint: 'At no additional charge = sans frais supplémentaires (expression fixe).',
  },

  // === TEXTE 4 : Newsletter ===
  {
    id: 'p6_t4_q1', type: 'text_completion', part: 6, difficulty: 2,
    passageId: 'p6_passage_04',
    passageTitle: 'Newsletter — Résultats trimestriels',
    passage: `NEXACORP INSIDER — Q3 2026 HIGHLIGHTS

Dear Colleagues,

We are delighted to share that NexaCorp has ___1___ another record-breaking quarter. Total revenue for Q3 reached €42 million, representing a 23 percent increase compared to the same period last year.

This outstanding performance is largely ___2___ to the dedication of our sales teams and the successful rollout of our new cloud-based platform, NexaCloud, which attracted over 200 new enterprise clients during the quarter.

Looking ahead, the board has approved a significant investment ___3___ research and development. This initiative aims to strengthen our competitive position and accelerate product innovation.

We would also like to take this ___4___ to thank each and every member of our team for their commitment and hard work throughout this period. Your efforts make these results possible.`,
    blankIndex: 1,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [1].',
    options: [
      { id: 'A', text: 'achieved' },
      { id: 'B', text: 'achieving' },
      { id: 'C', text: 'achievement' },
      { id: 'D', text: 'achieve' },
    ],
    answer: 'A',
    explanation: 'Après "has" (auxiliaire du present perfect), on utilise le **participe passé** : "has achieved". "Has + participe passé" = present perfect. "Achieving" serait le present participle (progrès en cours). "Achievement" est un nom.',
    grammarPoint: 'Present Perfect = have/has + participe passé.',
  },
  {
    id: 'p6_t4_q2', type: 'text_completion', part: 6, difficulty: 2,
    passageId: 'p6_passage_04',
    passageTitle: 'Newsletter — Résultats trimestriels',
    passage: `[...] This outstanding performance is largely ___2___ to the dedication of our sales teams and the successful rollout of our new cloud-based platform.`,
    blankIndex: 2,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [2].',
    options: [
      { id: 'A', text: 'attributed' },
      { id: 'B', text: 'contributed' },
      { id: 'C', text: 'dedicated' },
      { id: 'D', text: 'related' },
    ],
    answer: 'A',
    explanation: '"**Attributed to**" signifie "attribué à, dû à" : on dit qu\'une performance EST DUE à la dévotion des équipes. "Contributed to" = a contribué à (mais le sujet serait les équipes, pas la performance). "Related to" = lié à. "Is largely attributed to" est la construction correcte.',
    grammarPoint: 'Be attributed to = être attribué à / dû à.',
  },
  {
    id: 'p6_t4_q3', type: 'text_completion', part: 6, difficulty: 1,
    passageId: 'p6_passage_04',
    passageTitle: 'Newsletter — Résultats trimestriels',
    passage: `[...] the board has approved a significant investment ___3___ research and development. This initiative aims to strengthen our competitive position.`,
    blankIndex: 3,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [3].',
    options: [
      { id: 'A', text: 'at' },
      { id: 'B', text: 'for' },
      { id: 'C', text: 'in' },
      { id: 'D', text: 'on' },
    ],
    answer: 'C',
    explanation: 'La collocation est "**investment in** research and development" = investissement dans la R&D. On investit DANS quelque chose. "Investment in" est fixe en anglais d\'affaires : investment in people, in technology, in infrastructure.',
    grammarPoint: 'Investment in + domaine (collocation fixe).',
  },
  {
    id: 'p6_t4_q4', type: 'text_completion', part: 6, difficulty: 1,
    passageId: 'p6_passage_04',
    passageTitle: 'Newsletter — Résultats trimestriels',
    passage: `[...] We would also like to take this ___4___ to thank each and every member of our team for their commitment and hard work throughout this period.`,
    blankIndex: 4,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [4].',
    options: [
      { id: 'A', text: 'occasion' },
      { id: 'B', text: 'opportunity' },
      { id: 'C', text: 'chance' },
      { id: 'D', text: 'moment' },
    ],
    answer: 'B',
    explanation: '"**Take this opportunity to**" est une expression idiomatique très répandue dans les communications formelles : "profiter de cette occasion pour". "Occasion" peut fonctionner mais "take this occasion to" est moins standard. "Opportunity" est le choix privilégié dans les textes TOEIC.',
    grammarPoint: 'Take this opportunity to = profiter de cette occasion pour (expression formelle).',
  },

  // === TEXTE 5 : Annonce de recrutement ===
  {
    id: 'p6_t5_q1', type: 'text_completion', part: 6, difficulty: 3,
    passageId: 'p6_passage_05',
    passageTitle: 'Offre d\'emploi — Responsable marketing',
    passage: `OFFRE D'EMPLOI — Marketing Manager, Europe

Innovatech Solutions is a leading provider of enterprise software solutions, ___1___ in more than 30 countries. We are currently seeking a talented and driven Marketing Manager to join our European headquarters in Paris.

The successful candidate will be ___2___ for developing and executing comprehensive marketing strategies, overseeing brand identity, and managing a team of six marketing professionals.

Applicants must possess a minimum of five years of proven experience in B2B marketing, ___3___ experience in the technology sector is strongly preferred. An MBA or equivalent qualification is considered an asset.

We offer a competitive salary package, flexible working conditions, and excellent opportunities for ___4___ advancement within a fast-growing international company.`,
    blankIndex: 1,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [1].',
    options: [
      { id: 'A', text: 'operates' },
      { id: 'B', text: 'operated' },
      { id: 'C', text: 'operating' },
      { id: 'D', text: 'operation' },
    ],
    answer: 'C',
    explanation: '"**Operating**" est un participe présent utilisé comme adjectif/relative réduite : "a company operating in 30 countries" = "a company that operates in 30 countries". C\'est une réduction de proposition relative active. "Operated" serait passif (exploité PAR quelqu\'un).',
    grammarPoint: 'Participe présent (-ing) = relative réduite active.',
  },
  {
    id: 'p6_t5_q2', type: 'text_completion', part: 6, difficulty: 1,
    passageId: 'p6_passage_05',
    passageTitle: 'Offre d\'emploi — Responsable marketing',
    passage: `[...] The successful candidate will be ___2___ for developing and executing comprehensive marketing strategies, overseeing brand identity, and managing a team of six marketing professionals.`,
    blankIndex: 2,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [2].',
    options: [
      { id: 'A', text: 'responsible' },
      { id: 'B', text: 'responsibly' },
      { id: 'C', text: 'responsibility' },
      { id: 'D', text: 'responsiveness' },
    ],
    answer: 'A',
    explanation: 'La structure est "**be responsible for**" = être responsable de. "Responsible" est ici un adjectif attribut après "be". "Responsibly" est un adverbe. "Responsibility" est un nom (pas adapté ici). "Responsiveness" = réactivité. Collocation très fréquente dans les fiches de poste TOEIC.',
    grammarPoint: 'Be responsible for + gérondif = être responsable de.',
  },
  {
    id: 'p6_t5_q3', type: 'text_completion', part: 6, difficulty: 2,
    passageId: 'p6_passage_05',
    passageTitle: 'Offre d\'emploi — Responsable marketing',
    passage: `[...] Applicants must possess a minimum of five years of proven experience in B2B marketing, ___3___ experience in the technology sector is strongly preferred.`,
    blankIndex: 3,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [3].',
    options: [
      { id: 'A', text: 'while' },
      { id: 'B', text: 'although' },
      { id: 'C', text: 'otherwise' },
      { id: 'D', text: 'in addition' },
    ],
    answer: 'A',
    explanation: '"**While**" peut s\'utiliser comme conjonction de contraste/nuance : "5 years required, while tech experience is preferred" — nuance entre l\'obligatoire et le souhaitable. "Although" conviendrait aussi mais "while" est plus élégant pour un contraste parallèle sans opposition forte.',
    grammarPoint: 'While (conjonction de contraste/nuance parallèle).',
  },
  {
    id: 'p6_t5_q4', type: 'text_completion', part: 6, difficulty: 1,
    passageId: 'p6_passage_05',
    passageTitle: 'Offre d\'emploi — Responsable marketing',
    passage: `[...] We offer a competitive salary package, flexible working conditions, and excellent opportunities for ___4___ advancement within a fast-growing international company.`,
    blankIndex: 4,
    question: 'Choisissez le mot ou groupe de mots qui convient pour l\'espace [4].',
    options: [
      { id: 'A', text: 'career' },
      { id: 'B', text: 'carer' },
      { id: 'C', text: 'caring' },
      { id: 'D', text: 'careful' },
    ],
    answer: 'A',
    explanation: '"**Career advancement**" = avancement de carrière. C\'est une collocation fixe très courante dans les offres d\'emploi. "Carer" = soignant/aidant (faux ami). "Caring" = attentionné (adjectif). "Careful" = prudent. Seul "career" a du sens avec "advancement".',
    grammarPoint: 'Career advancement = avancement de carrière (collocation d\'emploi).',
  },
];

// --------------- PART 7 — READING COMPREHENSION (20 q = 5 textes × 4) ---------------

export const part7Questions = [

  // === TEXTE 1 : Email commercial ===
  {
    id: 'p7_t1_q1', type: 'reading_comprehension', part: 7, difficulty: 1,
    passageId: 'p7_passage_01',
    passageTitle: 'Email — Proposition commerciale',
    passage: `DE : Alexandra Voss <a.voss@primetrade.eu>
À : procurement@stellarcorp.com
OBJET : Partnership Proposal — Premium Office Supplies

Dear Procurement Team,

I am reaching out on behalf of PrimeTrade Europe to introduce our corporate supply program for office and stationery products. We have been supplying Fortune 500 companies and SMEs across Europe for over fifteen years.

We are pleased to offer StellarCorp a tailored contract that includes:
• A 15% discount on all catalog items for orders exceeding €2,000
• Free same-day delivery for orders placed before 11:00 a.m.
• A dedicated account manager available Monday through Friday
• Quarterly business reviews to optimize your supply chain

Our minimum order value is €500. Payment terms are net 30 days. We also offer a 2% early payment discount for invoices settled within ten days.

To arrange a discovery call at your convenience, please reply to this email or call +33 1 58 22 4400. I am also happy to visit your offices for an in-person presentation if preferred.

We look forward to the possibility of working with you.

Best regards,
Alexandra Voss
Senior Account Executive — PrimeTrade Europe`,
    question: 'Quel avantage est réservé aux commandes supérieures à 2 000 € ?',
    options: [
      { id: 'A', text: 'La livraison gratuite le jour même' },
      { id: 'B', text: 'Une remise de 15 % sur tous les articles du catalogue' },
      { id: 'C', text: 'Une réduction de 2 % pour paiement anticipé' },
      { id: 'D', text: 'Un gestionnaire de compte dédié' },
    ],
    answer: 'B',
    explanation: 'Le texte indique explicitement : "A 15% discount on all catalog items for orders **exceeding €2,000**". Les autres avantages (livraison gratuite, gestionnaire dédié, 2 % de réduction) ne sont pas conditionnels au seuil de 2 000 €.',
    grammarPoint: 'Lecture ciblée : repérer les conditions (for orders exceeding...).',
  },
  {
    id: 'p7_t1_q2', type: 'reading_comprehension', part: 7, difficulty: 1,
    passageId: 'p7_passage_01',
    passageTitle: 'Email — Proposition commerciale',
    passage: `[même texte que ci-dessus]

DE : Alexandra Voss <a.voss@primetrade.eu> — PrimeTrade Europe
OBJET : Partnership Proposal — Premium Office Supplies

[...] Our minimum order value is €500. Payment terms are net 30 days. We also offer a 2% early payment discount for invoices settled within ten days.

To arrange a discovery call at your convenience, please reply to this email or call +33 1 58 22 4400. I am also happy to visit your offices for an in-person presentation if preferred.`,
    question: 'Selon l\'email, comment peut-on obtenir la remise de 2 % ?',
    options: [
      { id: 'A', text: 'En commandant plus de 500 € de marchandises' },
      { id: 'B', text: 'En payant la facture dans les 10 jours' },
      { id: 'C', text: 'En signant un contrat annuel' },
      { id: 'D', text: 'En passant sa commande avant 11h' },
    ],
    answer: 'B',
    explanation: 'Le texte précise : "a 2% early payment discount for invoices **settled within ten days**". La remise de 2 % est accordée si la facture est réglée dans les 10 jours. C\'est une remise pour paiement anticipé.',
    grammarPoint: 'Compréhension de détail — early payment discount.',
  },
  {
    id: 'p7_t1_q3', type: 'reading_comprehension', part: 7, difficulty: 2,
    passageId: 'p7_passage_01',
    passageTitle: 'Email — Proposition commerciale',
    passage: `[même email — PrimeTrade Europe]

[...] We have been supplying Fortune 500 companies and SMEs across Europe for over fifteen years.

[...] To arrange a discovery call at your convenience, please reply to this email or call +33 1 58 22 4400. I am also happy to visit your offices for an in-person presentation if preferred.`,
    question: 'Quel est le principal objectif de cet email ?',
    options: [
      { id: 'A', text: 'Annoncer une augmentation de prix pour les fournitures de bureau' },
      { id: 'B', text: 'Proposer un partenariat commercial pour des fournitures de bureau' },
      { id: 'C', text: 'Confirmer une commande passée par StellarCorp' },
      { id: 'D', text: 'Demander le paiement d\'une facture en retard' },
    ],
    answer: 'B',
    explanation: 'Le sujet de l\'email est "Partnership Proposal" et le contenu présente les offres de PrimeTrade pour établir un contrat de fourniture. L\'objectif est clairement d\'initier une relation commerciale pour des fournitures de bureau.',
    grammarPoint: 'Compréhension globale — identifier l\'intention de communication.',
  },
  {
    id: 'p7_t1_q4', type: 'reading_comprehension', part: 7, difficulty: 2,
    passageId: 'p7_passage_01',
    passageTitle: 'Email — Proposition commerciale',
    passage: `[même email — PrimeTrade Europe]
[...] Free same-day delivery for orders placed before 11:00 a.m.
[...] Our minimum order value is €500.
[...] I am also happy to visit your offices for an in-person presentation if preferred.`,
    question: 'Qu\'est-ce que PrimeTrade propose de faire si StellarCorp le souhaite ?',
    options: [
      { id: 'A', text: 'Envoyer des échantillons gratuits par courrier' },
      { id: 'B', text: 'Offrir un essai gratuit de 30 jours' },
      { id: 'C', text: 'Se déplacer dans les bureaux pour une présentation' },
      { id: 'D', text: 'Offrir une période d\'essai sans engagement' },
    ],
    answer: 'C',
    explanation: '"I am also happy to **visit your offices** for an in-person presentation if preferred." Alexandra Voss propose de se rendre physiquement chez le client pour faire une présentation en personne.',
    grammarPoint: 'Repérage d\'information explicite dans un email commercial.',
  },

  // === TEXTE 2 : Article de presse économique ===
  {
    id: 'p7_t2_q1', type: 'reading_comprehension', part: 7, difficulty: 2,
    passageId: 'p7_passage_02',
    passageTitle: 'Article — Fusion d\'entreprises',
    passage: `BUSINESS DAILY — June 24, 2026

MERIDIAN ACQUIRES BRIGHTWAVE IN €380M DEAL

Meridian Technologies announced on Tuesday that it has reached an agreement to acquire BrightWave Communications for approximately €380 million. The deal, which is expected to close by the end of the third quarter pending regulatory approval, will significantly expand Meridian's presence in the European telecommunications market.

BrightWave, founded in Dublin in 2011, currently operates broadband and fiber networks in six European countries and serves approximately 1.2 million residential and business customers. The company reported annual revenues of €95 million in its most recent financial year.

"This acquisition is a strategic step that aligns perfectly with our vision to become a pan-European digital infrastructure provider," said Meridian CEO Jonathan Hargrove. "BrightWave's established network and loyal customer base will be invaluable as we accelerate our European expansion."

BrightWave shareholders will receive €3.80 per share, representing a 22 percent premium over the company's closing share price on Monday. The transaction is expected to generate annual cost synergies of approximately €15 million within two years of completion.

Meridian Technologies is headquartered in Amsterdam and is listed on the Euronext exchange.`,
    question: 'Combien BrightWave a-t-elle déclaré en revenus annuels ?',
    options: [
      { id: 'A', text: '€380 millions' },
      { id: 'B', text: '€15 millions' },
      { id: 'C', text: '€95 millions' },
      { id: 'D', text: '€3,80 par action' },
    ],
    answer: 'C',
    explanation: 'Le texte indique : "The company reported annual revenues of **€95 million** in its most recent financial year." Les 380 M€ sont le prix d\'acquisition, les 15 M€ sont les synergies de coûts attendues.',
    grammarPoint: 'Lecture de données chiffrées — ne pas confondre les montants.',
  },
  {
    id: 'p7_t2_q2', type: 'reading_comprehension', part: 7, difficulty: 2,
    passageId: 'p7_passage_02',
    passageTitle: 'Article — Fusion d\'entreprises',
    passage: `[...] BrightWave shareholders will receive €3.80 per share, representing a **22 percent premium** over the company's closing share price on Monday.`,
    question: 'Que représente le prix de €3,80 par action selon l\'article ?',
    options: [
      { id: 'A', text: 'Le prix de clôture de lundi dernier' },
      { id: 'B', text: 'Une prime de 22 % par rapport au cours de clôture de lundi' },
      { id: 'C', text: 'Le prix d\'émission initial des actions BrightWave' },
      { id: 'D', text: 'La valeur nette de BrightWave par action' },
    ],
    answer: 'B',
    explanation: 'L\'article précise que €3,80 par action représente "a **22 percent premium** over the company\'s closing share price on Monday." C\'est donc une prime de 22 % au-dessus du cours de clôture de lundi.',
    grammarPoint: 'Compréhension de chiffres et pourcentages dans un contexte financier.',
  },
  {
    id: 'p7_t2_q3', type: 'reading_comprehension', part: 7, difficulty: 3,
    passageId: 'p7_passage_02',
    passageTitle: 'Article — Fusion d\'entreprises',
    passage: `[...] The deal, which is expected to close by the end of the third quarter **pending regulatory approval** [...]

"This acquisition is a strategic step that aligns perfectly with our vision to become a pan-European digital infrastructure provider," said Meridian CEO Jonathan Hargrove.`,
    question: 'Qu\'est-ce qui pourrait empêcher la finalisation de l\'accord ?',
    options: [
      { id: 'A', text: 'Le refus des actionnaires de BrightWave' },
      { id: 'B', text: 'Le non-obtention de l\'approbation des régulateurs' },
      { id: 'C', text: 'La mauvaise performance financière de BrightWave' },
      { id: 'D', text: 'La démission du PDG de Meridian' },
    ],
    answer: 'B',
    explanation: '"**Pending regulatory approval**" signifie "sous réserve de l\'approbation réglementaire". L\'accord ne sera conclu que si les autorités de réglementation donnent leur accord. C\'est la condition suspensive mentionnée dans l\'article.',
    grammarPoint: 'Pending = sous réserve de / en attente de (terme juridique/commercial).',
  },
  {
    id: 'p7_t2_q4', type: 'reading_comprehension', part: 7, difficulty: 2,
    passageId: 'p7_passage_02',
    passageTitle: 'Article — Fusion d\'entreprises',
    passage: `[...] The transaction is expected to generate annual cost synergies of approximately €15 million **within two years of completion**.

Meridian Technologies is headquartered in Amsterdam and is listed on the Euronext exchange.`,
    question: 'Où est installé le siège social de Meridian Technologies ?',
    options: [
      { id: 'A', text: 'À Dublin' },
      { id: 'B', text: 'À Paris' },
      { id: 'C', text: 'À Amsterdam' },
      { id: 'D', text: 'À Londres' },
    ],
    answer: 'C',
    explanation: 'La dernière phrase indique clairement : "Meridian Technologies is **headquartered in Amsterdam**." Dublin est la ville de fondation de BrightWave (la société acquise), pas de Meridian.',
    grammarPoint: 'Headquartered in = dont le siège social est situé à.',
  },

  // === TEXTE 3 : Formulaire / Tableau ===
  {
    id: 'p7_t3_q1', type: 'reading_comprehension', part: 7, difficulty: 1,
    passageId: 'p7_passage_03',
    passageTitle: 'Programme de conférence',
    passage: `INNOVATE FORWARD 2026 — CONFERENCE SCHEDULE
Grand Palais des Congrès, Lyon | September 18–19, 2026

═══ DAY 1 — THURSDAY, SEPTEMBER 18 ═══

08:30–09:00  Registration & Welcome Coffee (Lobby, Ground Floor)
09:00–09:45  Opening Keynote: "The Future of AI in Business" — Dr. Elena Marchetti
09:45–10:30  Plenary Session: Digital Transformation Trends — Panel Discussion
10:30–11:00  Coffee Break (Exhibition Hall)
11:00–12:30  Workshop A: Data Analytics for Non-Technical Managers (Room 101)
11:00–12:30  Workshop B: Cybersecurity Essentials (Room 203)
12:30–14:00  Networking Lunch (Terrace Restaurant, 3rd Floor)
14:00–15:30  Workshop C: Sustainable Business Practices (Room 101)
14:00–15:30  Workshop D: AI Tools for Marketing Teams (Room 203)
15:30–16:00  Coffee Break
16:00–17:30  Closing Plenary: "Leadership in the Digital Age" — Sarah Kimura, CEO MindBridge

═══ DAY 2 — FRIDAY, SEPTEMBER 19 ═══

09:00–10:30  Workshop E: Agile Project Management (Room 101)
09:00–10:30  Workshop F: Financial Modeling with AI (Room 203)
10:30–11:00  Coffee Break
11:00–12:30  Case Study Presentations (Auditorium)
12:30–13:30  Farewell Lunch & Networking (Terrace Restaurant)
13:30–15:00  Optional Guided City Tour (Meeting point: Hotel Lobby)

* All sessions will be simultaneously translated into French and German.
* Workshop capacity is limited to 40 participants. Pre-registration required.`,
    question: 'Quand se déroule la conférence inaugurale du Jour 1 ?',
    options: [
      { id: 'A', text: 'De 08h30 à 09h00' },
      { id: 'B', text: 'De 09h00 à 09h45' },
      { id: 'C', text: 'De 09h45 à 10h30' },
      { id: 'D', text: 'De 16h00 à 17h30' },
    ],
    answer: 'B',
    explanation: 'L\'Opening Keynote (conférence inaugurale) par Dr. Elena Marchetti est programmée de **09:00 à 09:45**. La plage 08:30–09:00 correspond à l\'enregistrement et au café de bienvenue.',
    grammarPoint: 'Lecture de tableau/programme — repérage de créneaux horaires.',
  },
  {
    id: 'p7_t3_q2', type: 'reading_comprehension', part: 7, difficulty: 1,
    passageId: 'p7_passage_03',
    passageTitle: 'Programme de conférence',
    passage: `[programme ci-dessus]
* Workshop capacity is limited to 40 participants. Pre-registration required.`,
    question: 'Que faut-il faire pour participer aux ateliers (workshops) ?',
    options: [
      { id: 'A', text: 'Payer des frais supplémentaires' },
      { id: 'B', text: 'S\'inscrire à l\'avance' },
      { id: 'C', text: 'Être manager senior' },
      { id: 'D', text: 'Être membre de la chambre de commerce' },
    ],
    answer: 'B',
    explanation: 'La note de bas de programme indique : "**Pre-registration required**" pour les ateliers. La capacité est limitée à 40 participants par atelier. Aucune condition de poste ou d\'adhésion n\'est mentionnée.',
    grammarPoint: 'Lecture de notes de bas de page / conditions particulières.',
  },
  {
    id: 'p7_t3_q3', type: 'reading_comprehension', part: 7, difficulty: 2,
    passageId: 'p7_passage_03',
    passageTitle: 'Programme de conférence',
    passage: `[programme ci-dessus — Jour 1 & Jour 2]`,
    question: 'Quels ateliers se tiennent simultanément le matin du Jour 2 ?',
    options: [
      { id: 'A', text: 'Workshop A et Workshop B' },
      { id: 'B', text: 'Workshop C et Workshop D' },
      { id: 'C', text: 'Workshop E et Workshop F' },
      { id: 'D', text: 'Workshop A et Workshop C' },
    ],
    answer: 'C',
    explanation: 'Le Jour 2 (Friday, September 19), de 09:00 à 10:30, les **Workshop E** (Agile Project Management) et **Workshop F** (Financial Modeling with AI) se déroulent en parallèle, tous deux dans des salles différentes.',
    grammarPoint: 'Lecture d\'un planning — identifier les événements simultanés.',
  },
  {
    id: 'p7_t3_q4', type: 'reading_comprehension', part: 7, difficulty: 2,
    passageId: 'p7_passage_03',
    passageTitle: 'Programme de conférence',
    passage: `[programme ci-dessus]
13:30–15:00  Optional Guided City Tour (Meeting point: Hotel Lobby)`,
    question: 'Quelle activité est proposée en option l\'après-midi du Jour 2 ?',
    options: [
      { id: 'A', text: 'Un atelier sur l\'IA' },
      { id: 'B', text: 'Une visite guidée de la ville' },
      { id: 'C', text: 'Une session de réseautage supplémentaire' },
      { id: 'D', text: 'Une présentation d\'études de cas' },
    ],
    answer: 'B',
    explanation: 'De 13h30 à 15h00, le programme propose une "**Optional Guided City Tour**" (visite guidée de la ville en option). Le point de rendez-vous est indiqué au lobby de l\'hôtel.',
    grammarPoint: 'Optional = facultatif — repérage d\'activités optionnelles dans un programme.',
  },

  // === TEXTE 4 : Double passage ===
  {
    id: 'p7_t4_q1', type: 'reading_comprehension', part: 7, difficulty: 3,
    passageId: 'p7_passage_04',
    passageTitle: 'Double passage — Offre & Réponse',
    passage: `=== TEXTE A : Email d'invitation ===

DE : James Whitfield <j.whitfield@lexcomgroup.com>
À : Maria Santos <m.santos@brightpath.pt>
OBJET : Speaking Invitation — FinTech Summit Lisbon

Dear Ms. Santos,

We would be delighted to invite you to speak at the FinTech Summit Lisbon, scheduled for November 5–6, 2026, at the Lisbon Convention Centre. The summit brings together over 500 industry professionals from across Europe.

We would like you to deliver a 30-minute keynote address on the topic of "Open Banking: Opportunities and Risks for SMEs." Based on your extensive experience as Chief Innovation Officer at BrightPath Financial, we believe your insights would be exceptionally valuable to our audience.

We are pleased to offer an honorarium of €1,500, full travel reimbursement, and two nights' accommodation at the conference hotel.

Please let us know your availability by September 1st.

Best regards,
James Whitfield, Conference Director

=== TEXTE B : Réponse ===

DE : Maria Santos <m.santos@brightpath.pt>
À : James Whitfield <j.whitfield@lexcomgroup.com>
OBJET : RE: Speaking Invitation — FinTech Summit Lisbon

Dear Mr. Whitfield,

Thank you for your kind invitation. I would be honored to participate in the FinTech Summit Lisbon as a keynote speaker.

I am available on both days of the summit. However, I would prefer to speak on November 6th if possible, as I have a prior commitment on the morning of November 5th.

Regarding your proposed topic, I would like to suggest a slight modification: rather than focusing solely on SMEs, I would prefer to address the broader theme of "Open Banking Regulation: A European Perspective," which I believe would resonate with a wider audience.

I will need confirmation of the accommodation and a detailed logistics brief no later than October 1st to finalize my preparation.

Looking forward to contributing to this important event.

Warm regards,
Maria Santos`,
    question: 'Quel poste occupe Maria Santos ?',
    options: [
      { id: 'A', text: 'Directrice de conférence' },
      { id: 'B', text: 'Directrice de l\'innovation chez BrightPath Financial' },
      { id: 'C', text: 'Responsable marketing chez LexCom Group' },
      { id: 'D', text: 'Présidente de la chambre de commerce de Lisbonne' },
    ],
    answer: 'B',
    explanation: 'L\'email A mentionne : "Based on your extensive experience as **Chief Innovation Officer at BrightPath Financial**". James Whitfield s\'adresse à Maria Santos en utilisant ce titre.',
    grammarPoint: 'Lecture ciblée de titres professionnels dans un double passage.',
  },
  {
    id: 'p7_t4_q2', type: 'reading_comprehension', part: 7, difficulty: 3,
    passageId: 'p7_passage_04',
    passageTitle: 'Double passage — Offre & Réponse',
    passage: `[Double passage A + B ci-dessus]`,
    question: 'Pourquoi Maria Santos préfère-t-elle intervenir le 6 novembre ?',
    options: [
      { id: 'A', text: 'Elle n\'est pas disponible le 5 novembre' },
      { id: 'B', text: 'Elle a un engagement préalable le matin du 5 novembre' },
      { id: 'C', text: 'Le sujet qu\'elle préfère est prévu le 6' },
      { id: 'D', text: 'L\'honoraire est plus élevé ce jour-là' },
    ],
    answer: 'B',
    explanation: 'Maria Santos écrit : "I would prefer to speak on November 6th if possible, as I have **a prior commitment on the morning of November 5th**." Elle est disponible LES DEUX jours, mais a un engagement le matin du 5.',
    grammarPoint: 'Lecture d\'inférences — distinguer indisponibilité totale et partielle.',
  },
  {
    id: 'p7_t4_q3', type: 'reading_comprehension', part: 7, difficulty: 3,
    passageId: 'p7_passage_04',
    passageTitle: 'Double passage — Offre & Réponse',
    passage: `[Double passage A + B]`,
    question: 'Quelle modification Maria Santos propose-t-elle pour le sujet de sa conférence ?',
    options: [
      { id: 'A', text: 'Parler uniquement des start-ups FinTech portugaises' },
      { id: 'B', text: 'Élargir le sujet à une perspective européenne de la réglementation Open Banking' },
      { id: 'C', text: 'Réduire la durée de son intervention à 20 minutes' },
      { id: 'D', text: 'Ajouter un co-intervenant de BrightPath Financial' },
    ],
    answer: 'B',
    explanation: 'Maria Santos propose de modifier le sujet de "Open Banking: Opportunities and Risks for SMEs" en "Open Banking Regulation: A European Perspective" — un sujet plus large pour "resonate with a wider audience".',
    grammarPoint: 'Synthèse de double passage — comparer les positions des deux interlocuteurs.',
  },
  {
    id: 'p7_t4_q4', type: 'reading_comprehension', part: 7, difficulty: 2,
    passageId: 'p7_passage_04',
    passageTitle: 'Double passage — Offre & Réponse',
    passage: `=== TEXTE A ===
We are pleased to offer an honorarium of €1,500, full travel reimbursement, and two nights' accommodation at the conference hotel.
Please let us know your availability by September 1st.

=== TEXTE B ===
I will need confirmation of the accommodation and a detailed logistics brief no later than October 1st [...]`,
    question: 'Qu\'est-ce que l\'organisateur avait demandé à Maria Santos de faire avant le 1er septembre ?',
    options: [
      { id: 'A', text: 'Confirmer ses disponibilités' },
      { id: 'B', text: 'Envoyer sa biographie pour le programme' },
      { id: 'C', text: 'Fournir ses coordonnées bancaires' },
      { id: 'D', text: 'Soumettre le plan de sa présentation' },
    ],
    answer: 'A',
    explanation: 'L\'email A se termine par : "Please let us know **your availability** by September 1st." L\'organisateur demandait à Maria Santos de confirmer si elle était disponible aux dates de la conférence.',
    grammarPoint: 'Lecture de détail — identifier une demande précise dans un premier texte.',
  },

  // === TEXTE 5 : Publicité / Annonce ===
  {
    id: 'p7_t5_q1', type: 'reading_comprehension', part: 7, difficulty: 1,
    passageId: 'p7_passage_05',
    passageTitle: 'Publicité — Abonnement logiciel',
    passage: `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          WORKSTREAM PRO — MANAGE SMARTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The all-in-one project management platform designed for growing teams.

⭐ WHAT'S INCLUDED IN EVERY PLAN:
  ✔ Unlimited projects and tasks
  ✔ Real-time collaboration tools
  ✔ Time tracking and reporting
  ✔ Integration with 50+ popular apps
  ✔ 24/7 customer support via chat

📊 PRICING PLANS:

  STARTER     — €12/user/month   Up to 10 users
  PROFESSIONAL — €24/user/month  Up to 50 users  ← Most Popular
  ENTERPRISE   — Custom pricing  Unlimited users + dedicated onboarding

🎁 LIMITED-TIME OFFER:
  Get 3 months FREE when you upgrade to Professional or Enterprise.
  Offer valid until July 31, 2026. New subscribers only.

💡 WHY TEAMS LOVE WORKSTREAM PRO:
  "We reduced our project delivery time by 30% in just two months."
   — Operations Manager, Helix Consulting

  "The reporting features alone were worth switching for."
   — CEO, BlueArc Solutions

🔗 Start your FREE 14-day trial at workstreampro.io
   No credit card required. Cancel anytime.`,
    question: 'Quel est le prix du plan Professionnel ?',
    options: [
      { id: 'A', text: '€12 par utilisateur par mois' },
      { id: 'B', text: '€24 par utilisateur par mois' },
      { id: 'C', text: 'Tarif personnalisé' },
      { id: 'D', text: 'Gratuit pendant 14 jours' },
    ],
    answer: 'B',
    explanation: 'Le tableau de prix indique clairement : **PROFESSIONAL — €24/user/month**. Le plan Starter est à €12, l\'Enterprise est sur devis (custom pricing). La période gratuite de 14 jours est un essai disponible pour tous, pas un prix.',
    grammarPoint: 'Lecture de tableau de prix — distinguer les différents niveaux d\'offre.',
  },
  {
    id: 'p7_t5_q2', type: 'reading_comprehension', part: 7, difficulty: 1,
    passageId: 'p7_passage_05',
    passageTitle: 'Publicité — Abonnement logiciel',
    passage: `[publicité WorkStream Pro ci-dessus]
🎁 LIMITED-TIME OFFER:
  Get 3 months FREE when you upgrade to Professional or Enterprise.
  Offer valid until July 31, 2026. New subscribers only.`,
    question: 'À qui s\'adresse l\'offre de 3 mois gratuits ?',
    options: [
      { id: 'A', text: 'À tous les utilisateurs actuels du plan Starter' },
      { id: 'B', text: 'Aux nouveaux abonnés uniquement' },
      { id: 'C', text: 'Aux entreprises de plus de 50 utilisateurs' },
      { id: 'D', text: 'À toute personne qui essaie le produit gratuitement' },
    ],
    answer: 'B',
    explanation: 'L\'offre précise : "**New subscribers only.**" Seuls les nouveaux abonnés peuvent bénéficier des 3 mois gratuits. L\'offre s\'applique lors de la souscription aux plans Professionnel ou Entreprise.',
    grammarPoint: 'Lire les conditions générales d\'une offre promotionnelle.',
  },
  {
    id: 'p7_t5_q3', type: 'reading_comprehension', part: 7, difficulty: 2,
    passageId: 'p7_passage_05',
    passageTitle: 'Publicité — Abonnement logiciel',
    passage: `[publicité WorkStream Pro ci-dessus]
⭐ WHAT'S INCLUDED IN EVERY PLAN:
  ✔ Unlimited projects and tasks
  ✔ Real-time collaboration tools
  ✔ Time tracking and reporting
  ✔ Integration with 50+ popular apps
  ✔ 24/7 customer support via chat`,
    question: 'Quelle fonctionnalité est incluse dans TOUS les plans ?',
    options: [
      { id: 'A', text: 'Un onboarding dédié' },
      { id: 'B', text: 'Un nombre illimité d\'utilisateurs' },
      { id: 'C', text: 'Le suivi du temps et les rapports' },
      { id: 'D', text: 'Un tarif personnalisé' },
    ],
    answer: 'C',
    explanation: 'La section "WHAT\'S INCLUDED IN EVERY PLAN" liste les fonctionnalités communes à tous les plans, dont "**Time tracking and reporting**". L\'onboarding dédié est réservé au plan Entreprise. Les utilisateurs illimités aussi.',
    grammarPoint: 'Identifier ce qui est universel vs. ce qui est limité à certains plans.',
  },
  {
    id: 'p7_t5_q4', type: 'reading_comprehension', part: 7, difficulty: 2,
    passageId: 'p7_passage_05',
    passageTitle: 'Publicité — Abonnement logiciel',
    passage: `[publicité WorkStream Pro ci-dessus]
💡 WHY TEAMS LOVE WORKSTREAM PRO:
  "We reduced our project delivery time by 30% in just two months."
   — Operations Manager, Helix Consulting`,
    question: 'Selon le témoignage du manager d\'Helix Consulting, quel résultat a-t-il obtenu ?',
    options: [
      { id: 'A', text: 'Une augmentation de 30 % du chiffre d\'affaires' },
      { id: 'B', text: 'Une réduction de 30 % du temps de livraison des projets' },
      { id: 'C', text: 'Une économie de 30 % sur les coûts logiciels' },
      { id: 'D', text: 'Une croissance de 30 % de l\'équipe' },
    ],
    answer: 'B',
    explanation: 'Le témoignage indique : "We **reduced our project delivery time by 30%** in just two months." Il s\'agit d\'une réduction du temps de livraison des projets, pas du chiffre d\'affaires ni des coûts.',
    grammarPoint: 'Lecture précise d\'un témoignage — repérer la métrique et sa nature.',
  },
];

// --------------- QUESTIONS DE POSITIONNEMENT (test initial) ---------------

export const positioningQuestions = [
  {
    id: 'pos_01', type: 'incomplete_sentence', part: 5, difficulty: 1,
    question: 'The meeting _____ at 9 AM every Monday morning.',
    options: [
      { id: 'A', text: 'start' }, { id: 'B', text: 'starts' },
      { id: 'C', text: 'started' }, { id: 'D', text: 'starting' },
    ],
    answer: 'B',
    explanation: 'Avec "every Monday", on utilise le présent simple. Le sujet "The meeting" est singulier, donc "starts" avec le -s.',
  },
  {
    id: 'pos_02', type: 'incomplete_sentence', part: 5, difficulty: 1,
    question: 'Please submit your report _____ the end of the day.',
    options: [
      { id: 'A', text: 'until' }, { id: 'B', text: 'by' },
      { id: 'C', text: 'since' }, { id: 'D', text: 'during' },
    ],
    answer: 'B',
    explanation: '"By" = avant/au plus tard. "Submit by the end of the day" = remettre au plus tard en fin de journée.',
  },
  {
    id: 'pos_03', type: 'incomplete_sentence', part: 5, difficulty: 2,
    question: 'She has _____ worked for this company for ten years.',
    options: [
      { id: 'A', text: 'already' }, { id: 'B', text: 'yet' },
      { id: 'C', text: 'still' }, { id: 'D', text: 'just' },
    ],
    answer: 'A',
    explanation: '"Already" avec le present perfect exprime qu\'une action a déjà eu lieu avant le moment attendu.',
  },
  {
    id: 'pos_04', type: 'incomplete_sentence', part: 5, difficulty: 2,
    question: 'The contract _____ signed by both parties before the project begins.',
    options: [
      { id: 'A', text: 'must be' }, { id: 'B', text: 'must have' },
      { id: 'C', text: 'should have been' }, { id: 'D', text: 'would be' },
    ],
    answer: 'A',
    explanation: '"Must be + participe passé" = obligation au passif. Le contrat DOIT être signé (obligation présente/future).',
  },
  {
    id: 'pos_05', type: 'incomplete_sentence', part: 5, difficulty: 2,
    question: 'The manager decided to _____ the meeting until next week.',
    options: [
      { id: 'A', text: 'postpone' }, { id: 'B', text: 'postponing' },
      { id: 'C', text: 'postponed' }, { id: 'D', text: 'postponement' },
    ],
    answer: 'A',
    explanation: 'Après "decide to", on utilise l\'infinitif : "to postpone" (reporter). "Postponement" est un nom.',
  },
  {
    id: 'pos_06', type: 'incomplete_sentence', part: 5, difficulty: 2,
    question: 'The report was _____ presented to the board of directors yesterday.',
    options: [
      { id: 'A', text: 'success' }, { id: 'B', text: 'successful' },
      { id: 'C', text: 'successfully' }, { id: 'D', text: 'succeed' },
    ],
    answer: 'C',
    explanation: 'Pour modifier un verbe ("presented"), on utilise un adverbe. "Successfully" = avec succès. "Successful" est un adjectif.',
  },
  {
    id: 'pos_07', type: 'incomplete_sentence', part: 5, difficulty: 3,
    question: 'Had the team received the specifications earlier, they _____ the project on time.',
    options: [
      { id: 'A', text: 'would finish' }, { id: 'B', text: 'will have finished' },
      { id: 'C', text: 'would have finished' }, { id: 'D', text: 'had finished' },
    ],
    answer: 'C',
    explanation: 'Conditionnel type 3 avec inversion : "Had + sujet + pp" = "If + past perfect". Résultat = "would have + pp".',
  },
  {
    id: 'pos_08', type: 'incomplete_sentence', part: 5, difficulty: 3,
    question: 'The new policy, _____ was approved last month, will take effect in January.',
    options: [
      { id: 'A', text: 'that' }, { id: 'B', text: 'which' },
      { id: 'C', text: 'who' }, { id: 'D', text: 'what' },
    ],
    answer: 'B',
    explanation: '"Which" s\'utilise dans une relative non-restrictive (entre virgules) pour les choses. "That" ne s\'utilise pas dans les relatives entre virgules.',
  },
  {
    id: 'pos_09', type: 'incomplete_sentence', part: 5, difficulty: 3,
    question: 'The more _____ you are about your goals, the easier it is to achieve them.',
    options: [
      { id: 'A', text: 'specific' }, { id: 'B', text: 'specifically' },
      { id: 'C', text: 'specificity' }, { id: 'D', text: 'specify' },
    ],
    answer: 'A',
    explanation: 'Dans la structure "The more + adj., the easier", on utilise un adjectif après "more". "Specific" est le seul adjectif de la liste.',
  },
  {
    id: 'pos_10', type: 'incomplete_sentence', part: 5, difficulty: 3,
    question: 'Neither the CEO _____ the board members were informed about the acquisition.',
    options: [
      { id: 'A', text: 'and' }, { id: 'B', text: 'or' },
      { id: 'C', text: 'nor' }, { id: 'D', text: 'but' },
    ],
    answer: 'C',
    explanation: '"Neither...nor..." = ni...ni. C\'est une structure corrélative négative. "Neither A nor B" = ni A ni B (les deux sont exclus).',
  },
];

// --------------- EXPORT GROUPÉ ---------------

export const allQuestions = [...part5Questions, ...part6Questions, ...part7Questions];

export const getQuestionsByDifficulty = (difficulty) =>
  allQuestions.filter(q => q.difficulty === difficulty);

export const getQuestionsByCategory = (category) =>
  allQuestions.filter(q => q.category === category);

export const getQuestionsByPart = (part) =>
  allQuestions.filter(q => q.part === part);

export const getRandomQuestions = (count, filters = {}) => {
  let pool = allQuestions;
  if (filters.part) pool = pool.filter(q => q.part === filters.part);
  if (filters.difficulty) pool = pool.filter(q => q.difficulty === filters.difficulty);
  if (filters.excludeIds) pool = pool.filter(q => !filters.excludeIds.includes(q.id));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};
