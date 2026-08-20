window.prepData = {
  notes: {
    aptitude: [
      {
        id: "apt-1",
        title: "Quantitative Aptitude Formulas & Tricks",
        category: "Quantitative",
        readTime: "8 min read",
        summary: "Essential formulas for Time & Work, Speed Distance, Profit & Loss, and Permutations.",
        content: `
          <h3>1. Time & Work</h3>
          <ul>
            <li>If A can do a piece of work in <i>n</i> days, then A's 1 day's work = <b>1 / n</b>.</li>
            <li>If A is twice as good a workman as B, ratio of work done by A:B = <b>2:1</b>.</li>
            <li>Combined work rate: <b>Work Rate (A + B) = (1/A) + (1/B) = (A + B) / (A × B)</b> days.</li>
          </ul>
          <h3>2. Speed, Distance & Time</h3>
          <ul>
            <li>Speed = Distance / Time.</li>
            <li>1 km/hr = <b>5/18 m/s</b> &nbsp;|&nbsp; 1 m/s = <b>18/5 km/hr</b>.</li>
            <li>Average Speed (Equal Distances) = <b>(2 × S1 × S2) / (S1 + S2)</b>.</li>
            <li>Relative Speed: Opposite Directions = <b>(S1 + S2)</b> | Same Direction = <b>|S1 - S2|</b>.</li>
          </ul>
          <h3>3. Profit, Loss & Discount</h3>
          <ul>
            <li>Profit % = <b>(Profit / Cost Price) × 100</b>.</li>
            <li>Selling Price (SP) = Cost Price × (100 + Profit %) / 100.</li>
            <li>Discount is always calculated on <b>Marked Price (MP)</b>.</li>
          </ul>
        `
      },
      {
        id: "apt-2",
        title: "Logical Reasoning & Pattern Shortcuts",
        category: "Logical",
        readTime: "6 min read",
        summary: "Key concepts in Syllogisms, Blood Relations, and Coding-Decoding.",
        content: `
          <h3>1. Syllogism Rules</h3>
          <ul>
            <li>Universal Positive: "All A are B" | Universal Negative: "No A is B".</li>
            <li>Particular Positive: "Some A are B" | Particular Negative: "Some A are not B".</li>
            <li>Venn Diagram Method: Draw minimum overlapping circles to verify conclusions.</li>
          </ul>
          <h3>2. Blood Relations Shortcuts</h3>
          <ul>
            <li>Represent Male with <b>(+)</b> and Female with <b>(-)</b>.</li>
            <li>Same generation = Horizontal line (A — B) | Different generations = Vertical line.</li>
            <li>Always work backwards from "My father's only son's..."</li>
          </ul>
        `
      },
      {
        id: "apt-3",
        title: "Verbal Ability & Grammar Rules",
        category: "Verbal",
        readTime: "5 min read",
        summary: "Subject-Verb Agreement, Idioms, and Reading Comprehension strategy.",
        content: `
          <h3>1. Subject-Verb Agreement</h3>
          <ul>
            <li>"Neither... nor" / "Either... or": Verb agrees with the <i>closest noun</i>. Example: "Neither the manager nor the <u>employees were</u> present."</li>
            <li>Words like <i>"everyone, somebody, each, nowhere"</i> always take a <b>singular verb</b>.</li>
          </ul>
          <h3>2. Reading Comprehension Strategy</h3>
          <ul>
            <li>Scan questions first before reading long passages (Keywords-First Approach).</li>
            <li>Identify main idea vs supporting details. Beware of extreme choices (e.g. "always", "never").</li>
          </ul>
        `
      }
    ],
    dsa: [
      {
        id: "dsa-note-1",
        title: "Big-O Time & Space Complexity Master Sheet",
        category: "Complexity Analysis",
        readTime: "10 min read",
        summary: "Instant cheat sheet for Arrays, Hash Tables, Trees, and Sorting algorithm complexities.",
        content: `
          <h3>Data Structure Operations Complexity</h3>
          <table style="width:100%; border-collapse: collapse; margin-top:10px;">
            <thead>
              <tr style="background:#1e293b; color:#38bdf8;">
                <th style="padding:8px; border:1px solid #334155;">Data Structure</th>
                <th style="padding:8px; border:1px solid #334155;">Access</th>
                <th style="padding:8px; border:1px solid #334155;">Search</th>
                <th style="padding:8px; border:1px solid #334155;">Insertion</th>
                <th style="padding:8px; border:1px solid #334155;">Deletion</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style="padding:8px; border:1px solid #334155;">Array</td><td>O(1)</td><td>O(n)</td><td>O(n)</td><td>O(n)</td></tr>
              <tr><td style="padding:8px; border:1px solid #334155;">Hash Table</td><td>N/A</td><td>O(1)</td><td>O(1)</td><td>O(1)</td></tr>
              <tr><td style="padding:8px; border:1px solid #334155;">Binary Search Tree</td><td>O(log n)</td><td>O(log n)</td><td>O(log n)</td><td>O(log n)</td></tr>
              <tr><td style="padding:8px; border:1px solid #334155;">Stack / Queue</td><td>O(n)</td><td>O(n)</td><td>O(1)</td><td>O(1)</td></tr>
            </tbody>
          </table>
          <h3 style="margin-top:15px;">Sorting Algorithms</h3>
          <ul>
            <li><b>Quick Sort:</b> Best/Avg: O(n log n), Worst: O(n²) | Space: O(log n).</li>
            <li><b>Merge Sort:</b> Best/Avg/Worst: O(n log n) | Space: O(n) (Stable sort).</li>
            <li><b>Heap Sort:</b> Best/Avg/Worst: O(n log n) | Space: O(1) (In-place sort).</li>
          </ul>
        `
      }
    ],
    technical: [
      {
        id: "tech-1",
        title: "Operating Systems (OS) Core Revision",
        category: "Operating Systems",
        readTime: "12 min read",
        summary: "Process vs Thread, Deadlocks (4 Coffman Conditions), Paging & Virtual Memory.",
        content: `
          <h3>1. Process vs Thread</h3>
          <ul>
            <li><b>Process:</b> Independent execution unit with its own virtual address space, file handles, and memory.</li>
            <li><b>Thread:</b> Lightweight process inside a parent process. Shares stack/heap memory with sibling threads.</li>
          </ul>
          <h3>2. Deadlock & 4 Necessary Conditions</h3>
          <p>Deadlock occurs when processes are blocked forever waiting for resources held by each other.</p>
          <ul>
            <li><b>Mutual Exclusion:</b> Resource cannot be shared.</li>
            <li><b>Hold and Wait:</b> Process holds one resource while waiting for another.</li>
            <li><b>No Preemption:</b> Resource can only be released voluntarily.</li>
            <li><b>Circular Wait:</b> Closed chain of processes where each waits for a resource held by the next.</li>
          </ul>
          <h3>3. Virtual Memory & Paging</h3>
          <p>Paging maps virtual memory pages to physical memory frames using a <b>Page Table</b>. A <i>Page Fault</i> occurs when a requested page is not currently in RAM.</p>
        `
      },
      {
        id: "tech-2",
        title: "DBMS & SQL Interview Essentials",
        category: "DBMS & SQL",
        readTime: "10 min read",
        summary: "ACID properties, Normalization (1NF to BCNF), and Indexing.",
        content: `
          <h3>1. ACID Properties</h3>
          <ul>
            <li><b>Atomicity:</b> Transaction completes fully or rolls back completely ("All or Nothing").</li>
            <li><b>Consistency:</b> Database moves from one valid state to another, maintaining constraints.</li>
            <li><b>Isolation:</b> Concurrent transactions execute independently without interfering (Isolation Levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable).</li>
            <li><b>Durability:</b> Committed transactions survive power loss or system crashes.</li>
          </ul>
          <h3>2. Normalization Levels</h3>
          <ul>
            <li><b>1NF:</b> Atomic values (no repeating groups/arrays).</li>
            <li><b>2NF:</b> 1NF + No partial dependency (non-key attributes depend on whole primary key).</li>
            <li><b>3NF:</b> 2NF + No transitive dependency (non-key attributes depend ONLY on primary key).</li>
            <li><b>BCNF:</b> Strict 3NF where for every functional dependency X → Y, X must be a super key.</li>
          </ul>
        `
      },
      {
        id: "tech-3",
        title: "Computer Networks & Web Protocols",
        category: "Networking",
        readTime: "8 min read",
        summary: "OSI vs TCP/IP model, HTTP vs HTTPS, DNS resolution, and TCP 3-Way Handshake.",
        content: `
          <h3>1. TCP 3-Way Handshake</h3>
          <ol>
            <li><b>SYN:</b> Client sends Synchronize packet to Server with Initial Sequence Number (ISN).</li>
            <li><b>SYN-ACK:</b> Server responds with Synchronize-Acknowledge.</li>
            <li><b>ACK:</b> Client sends final Acknowledge packet. Connection established!</li>
          </ol>
          <h3>2. HTTP vs HTTPS</h3>
          <p>HTTPS encrypts HTTP requests using <b>TLS/SSL</b> over port 443 (HTTP uses port 80). Uses symmetric key encryption for data transfer after asymmetric key exchange.</p>
        `
      }
    ],
    hr: [
      {
        id: "hr-1",
        title: "The STAR Method for Behavioral Interviews",
        category: "Framework",
        readTime: "6 min read",
        summary: "Structure your behavioral answers: Situation, Task, Action, Result.",
        content: `
          <h3>The STAR Framework Breakdown</h3>
          <ul>
            <li><b>S - Situation (15%):</b> Describe the specific context, project, or challenge you faced. Keep it brief.</li>
            <li><b>T - Task (15%):</b> Explain your core responsibility or what needed to be solved.</li>
            <li><b>A - Action (50%):</b> Detail the exact steps YOU took. Use "I" instead of "We". Highlight technical decisions, initiative, and conflict resolution.</li>
            <li><b>R - Result (20%):</b> Share quantitative outcomes! (e.g., "Reduced latency by 35%", "Delivered 2 weeks ahead of schedule").</li>
          </ul>
        `
      },
      {
        id: "hr-2",
        title: "Top 10 Must-Prepare HR Questions & Model Structure",
        category: "Question Guide",
        readTime: "8 min read",
        summary: "How to answer 'Tell me about yourself', 'Weaknesses', and 'Where do you see yourself in 5 years?'.",
        content: `
          <h3>1. "Tell me about yourself" (Elevator Pitch)</h3>
          <p><b>Formula: Present → Past → Future</b></p>
          <p>Start with your current role/degree, highlight 1-2 major technical achievements or projects, and conclude with why you are excited about this specific opportunity.</p>
          <h3>2. "What is your biggest weakness?"</h3>
          <p>Pick a genuine non-fatal technical/soft skill, explain how you recognized it, and detail the active steps you are taking to overcome it (e.g. "I used to struggle with public speaking, so I joined a tech reading group").</p>
        `
      }
    ]
  },

  practice: [
    {
      id: "q-1",
      category: "Aptitude",
      topic: "Quantitative",
      question: "A train running at a speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
      options: ["120 metres", "150 metres", "180 metres", "324 metres"],
      correctIndex: 1,
      explanation: "Speed in m/s = 60 × (5/18) = 50/3 m/s. Length of train = Speed × Time = (50/3) × 9 = 150 metres."
    },
    {
      id: "q-2",
      category: "Aptitude",
      topic: "Logical",
      question: "Point P is 10m North of Q. Point R is 10m East of P. In which direction is R with respect to Q?",
      options: ["North-West", "South-East", "North-East", "South-West"],
      correctIndex: 2,
      explanation: "P is North of Q, and R is East of P. Forming a right-angled triangle, R lies North-East relative to Q."
    },
    {
      id: "q-3",
      category: "Technical",
      topic: "Operating Systems",
      question: "Which of the following is NOT one of the 4 necessary conditions for a Deadlock to occur?",
      options: ["Mutual Exclusion", "Hold and Wait", "Preemption allowed", "Circular Wait"],
      correctIndex: 2,
      explanation: "Deadlock requires NO PREEMPTION. If resources can be preempted, deadlock cannot occur."
    },
    {
      id: "q-4",
      category: "Technical",
      topic: "DBMS",
      question: "Which SQL command is used to remove all records from a table without logging individual row deletions (DDL command)?",
      options: ["DELETE", "TRUNCATE", "DROP", "REMOVE"],
      correctIndex: 1,
      explanation: "TRUNCATE is a DDL command that resets the table storage instantly without logging row-by-row deletions like DELETE (DML)."
    },
    {
      id: "q-5",
      category: "Technical",
      topic: "OOPs",
      question: "Which concept allows a child class to provide a specific implementation of a method already defined in its parent class?",
      options: ["Method Overloading", "Method Overriding", "Encapsulation", "Abstraction"],
      correctIndex: 1,
      explanation: "Method Overriding is runtime polymorphism where a subclass redefines a parent class method with identical signature."
    },
    {
      id: "q-6",
      category: "HR",
      topic: "STAR Technique",
      question: "In the STAR framework, which phase should take up the largest portion (~50%) of your spoken response?",
      options: ["Situation", "Task", "Action", "Result"],
      correctIndex: 2,
      explanation: "The Action section details your personal contribution, technical decisions, and steps taken, making it the most important part."
    }
  ]
};
