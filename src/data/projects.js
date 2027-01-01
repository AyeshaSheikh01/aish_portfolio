export const PROJECT_CATEGORIES = [
  'All',
  'AI / ML',
  'Software Development',
  'Mobile Development',
  'Computer Vision',
];

export const PROJECTS = [
  {
    id: 'parallel',
    index: '01',
    name: 'Parallel',
    categoryLabel: 'AI / Decision Support',
    filters: ['AI / ML', 'Software Development', 'Mobile Development'],
    featured: true,
    motif: 'parallel',
    status: 'In development',
    summary:
      'An AI-powered decision support application designed to help users think through complex decisions through a structured multi-stage process rather than an unrestricted chatbot.',
    overview:
      'Parallel replaces open-ended chat threads with a guided reasoning workflow. Instead of offering a single generic answer, the system breaks a decision down across dedicated stages so users can examine context, potential consequences, and clear next steps.',
    problem:
      'General-purpose chat interfaces often feel unstructured when someone is navigating an important decision, making it easy to overlook trade-offs or lose track of past reasoning.',
    solution:
      'A mobile-first decision support flow powered by a multi-stage agent architecture. Decisions are persisted in Firestore so users can revisit and reflect on their history over time.',
    implementation: [
      'Flutter frontend delivering a structured, step-by-step decision experience',
      'Python backend orchestrating the multi-stage reasoning pipeline',
      'Firebase Authentication for user access and session handling',
      'Firestore storage for maintaining personal decision history',
      'Three-stage agent design: Understanding Agent, Consequence Agent, and Decision Agent',
    ],
    technologies: [
      'Flutter',
      'Python',
      'Firebase Auth',
      'Firestore',
      'AI Agents',
    ],
    githubUrl: 'https://github.com/AyeshaSheikh01/parallel',
    liveUrl: null,
  },
  {
    id: 'signbridge-ai',
    index: '02',
    name: 'SignBridge AI',
    categoryLabel: 'Computer Vision / Machine Learning',
    filters: ['AI / ML', 'Computer Vision'],
    featured: false,
    motif: 'signbridge',
    status: 'Experimental',
    summary:
      'An experimental American Sign Language static hand-sign recognition project exploring computer vision pipelines and comparative machine learning models.',
    overview:
      'SignBridge AI investigates how hand landmarks and visual features can be classified into static American Sign Language hand signs using classical machine learning and deep learning experiments.',
    problem:
      'Recognizing hand signs from live camera frames involves trade-offs between raw image classification, landmark geometry, model complexity, and inference responsiveness.',
    solution:
      'Built an experimental workspace comparing MediaPipe hand landmark extraction against image-based CNN experiments, alongside MLP and Random Forest classifiers with webcam prediction tests.',
    implementation: [
      'MediaPipe hand landmark extraction for geometric hand-pose features',
      'CNN-based image classification experiments',
      'MLP and Random Forest classification comparisons',
      'Python, OpenCV, and PyTorch experimentation workflow',
      'Webcam prediction experiments focused strictly on static hand signs',
    ],
    technologies: ['Python', 'OpenCV', 'PyTorch', 'MediaPipe', 'Scikit-learn'],
    githubUrl: 'https://github.com/AyeshaSheikh01/SignBridgeAI',
    liveUrl: null,
    scopeNote:
      'This is an experimental static hand-sign recognition project — not a complete continuous sign-language translation system.',
  },
  {
    id: 'numl-insider',
    index: '03',
    name: 'NUML Insider',
    categoryLabel: 'Mobile Development',
    filters: ['Mobile Development', 'Software Development'],
    featured: false,
    motif: 'numl',
    status: 'In development',
    summary:
      'A university companion application focused on campus navigation and university-related information built with Flutter and Firebase.',
    overview:
      'NUML Insider aims to bring everyday campus navigation and university information together in a single mobile companion app tailored for students.',
    problem:
      'Campus information and location details are often scattered across different channels, making navigation and quick updates inconvenient for students on the move.',
    solution:
      'Developing a cross-platform mobile experience combining map-based campus features, authenticated Firebase storage, and native device integrations.',
    implementation: [
      'Flutter and Dart cross-platform mobile application foundation',
      'Firebase Authentication integration',
      'Firebase database CRUD workflows',
      'Google Maps integration and device location functionality',
      'Image picker and external URL launching capabilities',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Firebase Auth',
      'Firebase Database',
      'Google Maps',
    ],
    githubUrl: null,
    liveUrl: null,
    scopeNote:
      'Currently in active development. Only core implementation areas explored so far are listed above.',
  },
  {
    id: 'legal-ai-assistant',
    index: '04',
    name: 'Pakistani Legal AI Assistant',
    categoryLabel: 'AI / RAG',
    filters: ['AI / ML', 'Software Development'],
    featured: false,
    motif: 'legal',
    status: 'Exploration',
    summary:
      'An AI-based legal information assistant focused on Pakistani legal information using retrieval-augmented generation concepts.',
    overview:
      'An exploratory AI application investigating how Retrieval-Augmented Generation (RAG) and large language models can help structure and retrieve Pakistani legal information.',
    problem:
      'Legal texts are dense and difficult to navigate quickly, while ungrounded language model responses risk omitting or misstating source context.',
    solution:
      'Exploring retrieval-first pipelines in Python that pair document lookup concepts with LLM-based information retrieval to keep responses anchored in relevant legal material.',
    implementation: [
      'Exploration of Retrieval-Augmented Generation (RAG) architecture',
      'LLM-based information retrieval patterns',
      'Python-based AI application prototyping',
    ],
    technologies: ['Python', 'RAG', 'LLMs', 'Generative AI'],
    githubUrl: null,
    liveUrl: null,
    scopeNote:
      'Exploratory project focused on architecture and retrieval workflows. No production accuracy claims or benchmark metrics are stated.',
  },
  {
    id: 'bossify',
    index: '05',
    name: 'Bossify',
    categoryLabel: 'AI Application',
    filters: ['AI / ML', 'Software Development'],
    featured: false,
    motif: 'bossify',
    status: 'Deployed',
    summary:
      'A deployed Node.js web application integrating the Gemini API. Repository and live deployment are publicly accessible while full documentation is being prepared.',
    overview:
      'Bossify is a live web application built on Node.js with Gemini API integration. Full product documentation and feature breakdowns can be added directly through the centralized project data file.',
    problem:
      'Full problem framing and feature documentation have not yet been published for this repository.',
    solution:
      'Implemented and deployed as a Node.js application connected to the Gemini API, hosted on Vercel for public access.',
    implementation: [
      'Node.js application architecture',
      'Gemini API integration',
      'Live public deployment on Vercel',
    ],
    technologies: ['Node.js', 'Gemini API', 'JavaScript'],
    githubUrl: 'https://github.com/AyeshaSheikh01/Bossify',
    liveUrl: 'https://bossify-two.vercel.app',
    scopeNote:
      'Documentation for Bossify is intentionally concise until detailed feature notes are added.',
  },
];
