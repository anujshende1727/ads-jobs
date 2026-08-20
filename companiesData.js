window.companiesData = [
  {
    id: "comp-1",
    name: "TCS (Tata Consultancy Services)",
    category: "Mass Recruiter / IT Services",
    logoColor: "from-blue-600 to-indigo-700",
    badge: "NQT / Digital / Prime",
    eligibility: {
      cgpa: "60% or 6.0 CGPA throughout 10th, 12th, UG/PG",
      backlogs: "Max 1 active backlog allowed at time of test",
      gap: "Overall academic gap should not exceed 24 months",
      branches: "BE / B.Tech / ME / M.Tech / MCA / M.Sc (All CS/IT & Core Branches)"
    },
    examPattern: {
      testDuration: "165 Minutes Total",
      sections: [
        { name: "Numerical Ability", questions: 20, time: "25 mins" },
        { name: "Verbal Ability", questions: 25, time: "25 mins" },
        { name: "Reasoning Ability", questions: 20, time: "25 mins" },
        { name: "Advanced Aptitude & Logic", questions: 15, time: "25 mins" },
        { name: "Hands-on Coding (2 Questions)", questions: 2, time: "65 mins" }
      ],
      negativeMarking: "No negative marking in basic section; negative marking present in advanced section."
    },
    rounds: [
      { step: 1, title: "TCS NQT National Test", desc: "Online assessment consisting of Aptitude, Verbal, Logical, Advanced Reasoning & Coding." },
      { step: 2, title: "Technical Interview", desc: "Focuses on core subjects (DBMS, OOPs, OS), final year project, C/Python/Java programming." },
      { step: 3, title: "Managerial & HR Round", desc: "Relocation willingness, shift flexibility, communication, and situational scenarios." }
    ],
    syllabus: [
      "Quantitative: Percentages, Profit & Loss, Time-Speed-Distance, Permutations, Data Interpretation.",
      "Reasoning: Blood Relations, Coding-Decoding, Syllogisms, Data Sufficiency.",
      "Coding: Arrays, String Manipulation, Basic Math (GCD, Primes), Searching & Sorting."
    ]
  },
  {
    id: "comp-2",
    name: "Google",
    category: "Product Tech Giant",
    logoColor: "from-red-500 via-yellow-500 to-green-500",
    badge: "FAANG / Big Tech",
    eligibility: {
      cgpa: "No minimum CGPA requirement (Skill & Problem Solving First)",
      backlogs: "No active backlogs allowed upon joining",
      gap: "No restriction on career gaps",
      branches: "CS, IT, ECE, EE, Mathematics, or equivalent self-taught experience"
    },
    examPattern: {
      testDuration: "90 Minutes (Online Screening) / 45 Mins per Interview Round",
      sections: [
        { name: "Online Screening (OA)", questions: "2 LeetCode Medium/Hard Questions", time: "90 mins" },
        { name: "Technical Interviews (4-5 Rounds)", questions: "Data Structures & Algorithmic Problem Solving", time: "45 mins each" },
        { name: "Googleyness & Leadership", questions: "Behavioral & Culture Fit Scenarios", time: "45 mins" }
      ],
      negativeMarking: "N/A (Evaluated on Code Efficiency, Edge Cases, and Complexity)"
    },
    rounds: [
      { step: 1, title: "Online Assessment (OA)", desc: "2 complex algorithmic coding problems on HackerEarth/TestGorilla platform." },
      { step: 2, title: "Technical Phone Screen", desc: "45-minute live coding session on Google Docs with an engineer focusing on DSA." },
      { step: 3, title: "Onsite / Loop Interviews (4 Rounds)", desc: "3 pure DSA coding rounds + 1 System Design / Googleyness & Behavioral round." }
    ],
    syllabus: [
      "DSA: Dynamic Programming, Graph Traversal (BFS/DFS, Dijkstra), Binary Search, Trees, Tries, Segment Trees.",
      "System Design: Distributed Caching, Load Balancing, Microservices, Database Sharding.",
      "Behavioral: Conflict resolution, ambiguity handling, cross-team collaboration."
    ]
  },
  {
    id: "comp-3",
    name: "Amazon",
    category: "Product Tech Giant",
    logoColor: "from-amber-500 to-yellow-600",
    badge: "FAANG / SDE-1",
    eligibility: {
      cgpa: "6.5 CGPA or equivalent throughout academics",
      backlogs: "Zero active backlogs",
      gap: "Max 1 year academic gap permitted",
      branches: "B.E / B.Tech / M.Tech in CS/IT/ECE/EE"
    },
    examPattern: {
      testDuration: "120 Minutes (Online Assessment)",
      sections: [
        { name: "Code Debugging", questions: "7 Debugging snippets", time: "20 mins" },
        { name: "Coding Test", questions: "2 DSA Coding Problems", time: "70 mins" },
        { name: "Work Simulation & LP", questions: "Amazon Leadership Principles Scenarios", time: "30 mins" }
      ],
      negativeMarking: "N/A"
    },
    rounds: [
      { step: 1, title: "Online Assessment (OA 1 & 2)", desc: "Debugging, 2 DSA coding questions, and Amazon Work Simulation test." },
      { step: 2, title: "Technical Rounds (3 Rounds)", desc: "Live coding on DSA, Object-Oriented Design (OOD), and deep dive into 16 Leadership Principles." },
      { step: 3, title: "Bar Raiser Round", desc: "High-level technical review with an independent senior bar raiser focusing on culture alignment." }
    ],
    syllabus: [
      "DSA: Trees, BST, Graphs, Heap/Priority Queue, Sliding Window, DP, Matrix manipulation.",
      "Leadership Principles: Customer Obsession, Ownership, Bias for Action, Deliver Results.",
      "Low Level Design: Parking Lot, Elevator System, BookMyShow design patterns."
    ]
  },
  {
    id: "comp-4",
    name: "Infosys",
    category: "IT Services",
    logoColor: "from-blue-500 to-cyan-600",
    badge: "SE / DSE / Specialist Programmer",
    eligibility: {
      cgpa: "60% or 6.0 CGPA in 10th, 12th & Graduation",
      backlogs: "No active backlogs at time of selection",
      gap: "Max 2 years allowed",
      branches: "BE / B.Tech / ME / M.Tech / MCA / M.Sc"
    },
    examPattern: {
      testDuration: "100 Minutes (InfyTQ / HackWithInfy)",
      sections: [
        { name: "Reasoning Ability", questions: 15, time: "25 mins" },
        { name: "Mathematical Ability", questions: 10, time: "35 mins" },
        { name: "Verbal Ability", questions: 20, time: "20 mins" },
        { name: "Pseudocode & Puzzle Test", questions: 10, time: "20 mins" }
      ],
      negativeMarking: "No negative marking"
    },
    rounds: [
      { step: 1, title: "Online Test (HackWithInfy / InfyTQ)", desc: "Screening test assessing aptitude, pseudocode, and coding proficiency." },
      { step: 2, title: "Technical Interview", desc: "Questions on OOPs, Database queries, Data Structures, and project work." },
      { step: 3, title: "HR Interview", desc: "Discussion on role choices, location preferences, and communication skills." }
    ],
    syllabus: [
      "Aptitude: Cryptarithmetic, Data Sufficiency, Permutation & Combination, Syllogisms.",
      "Technical: DBMS SQL Queries, OOPs pillars, Recursion, Array & String problems."
    ]
  }
];
