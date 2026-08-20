// ADS Jobs Engine
document.addEventListener('DOMContentLoaded', () => {
  // App State Initialization
  const state = {
    currentTab: 'jobs',
    prepSubTab: 'aptitude',
    savedJobIds: JSON.parse(localStorage.getItem('ads_saved_jobs') || '[]'),
    appliedJobs: JSON.parse(localStorage.getItem('ads_applied_jobs') || '[]'),
    postedJobs: JSON.parse(localStorage.getItem('ads_posted_jobs') || '[]'),
    dsaStatus: JSON.parse(localStorage.getItem('ads_dsa_status') || '{}'),
    theme: localStorage.getItem('ads_theme') || 'dark',

    // Filters
    jobSearch: '',
    jobWorkMode: 'All',
    jobExperience: 'All',

    dsaSearch: '',
    dsaTopic: 'All',
    dsaDifficulty: 'All',
    dsaStatusFilter: 'All',

    quizAnswers: {}
  };

  // DOM Elements
  const navItems = document.querySelectorAll('.nav-item');
  const tabContents = document.querySelectorAll('.tab-content');

  // Initialization
  initTheme();
  initNavigation();
  renderJobs();
  renderPrepNotes();
  renderPracticeQuiz();
  renderCompanies();
  renderDsaSheet();
  renderDashboard();

  // Theme Manager
  function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    if (state.theme === 'light') {
      document.body.classList.add('light-theme');
      if (toggleBtn) toggleBtn.innerHTML = '☀️ Light';
    } else {
      document.body.classList.remove('light-theme');
      if (toggleBtn) toggleBtn.innerHTML = '🌙 Dark';
    }

    if (toggleBtn) {
      toggleBtn.onclick = () => {
        if (document.body.classList.contains('light-theme')) {
          document.body.classList.remove('light-theme');
          state.theme = 'dark';
          toggleBtn.innerHTML = '🌙 Dark';
          showToast('Switched to Dark Mode');
        } else {
          document.body.classList.add('light-theme');
          state.theme = 'light';
          toggleBtn.innerHTML = '☀️ Light';
          showToast('Switched to Light Mode');
        }
        localStorage.setItem('ads_theme', state.theme);
      };
    }
  }

  // Toast Notification
  function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  // Navigation Logic
  function initNavigation() {
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const tab = item.getAttribute('data-tab');
        state.currentTab = tab;
        
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');

        tabContents.forEach(tc => {
          tc.classList.remove('active');
          if (tc.id === `tab-${tab}`) {
            tc.classList.add('active');
          }
        });

        if (tab === 'dashboard') renderDashboard();
      });
    });

    // Sub-nav for Preparation module
    const prepSubNavs = document.querySelectorAll('#prep-sub-nav .sub-nav-item');
    prepSubNavs.forEach(subItem => {
      subItem.addEventListener('click', () => {
        const subTab = subItem.getAttribute('data-subtab');
        state.prepSubTab = subTab;
        prepSubNavs.forEach(s => s.classList.remove('active'));
        subItem.classList.add('active');
        
        document.querySelectorAll('.prep-sub-content').forEach(el => {
          el.style.display = 'none';
        });
        const activeSubEl = document.getElementById(`prep-sub-${subTab}`);
        if (activeSubEl) activeSubEl.style.display = 'block';
      });
    });
  }

  /* ==========================================================================
     MODULE 1: JOB PORTAL
     ========================================================================== */
  function getCombinedJobs() {
    return [...state.postedJobs, ...window.jobsData];
  }

  function renderJobs() {
    const grid = document.getElementById('jobs-grid');
    if (!grid) return;

    const allJobs = getCombinedJobs();
    const filtered = allJobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(state.jobSearch.toLowerCase()) ||
                            job.company.toLowerCase().includes(state.jobSearch.toLowerCase()) ||
                            job.tags.some(t => t.toLowerCase().includes(state.jobSearch.toLowerCase()));
      const matchesWorkMode = state.jobWorkMode === 'All' || job.workMode === state.jobWorkMode;
      const matchesExp = state.jobExperience === 'All' || job.experience.includes(state.jobExperience);
      return matchesSearch && matchesWorkMode && matchesExp;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 0; color: var(--text-muted);">
          <h3>No matching job vacancies found on ADS Jobs</h3>
          <p>Try adjusting your search query or clear filters.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(job => {
      const isSaved = state.savedJobIds.includes(job.id);
      const isApplied = state.appliedJobs.some(a => a.jobId === job.id);
      return `
        <div class="glass-card job-card">
          <div>
            <div class="job-header">
              <div class="company-avatar bg-gradient-to-br ${job.logoColor || 'from-indigo-600 to-purple-600'}">
                ${job.companyInitial || job.company.charAt(0)}
              </div>
              <div>
                <h3 class="job-title">${job.title}</h3>
                <div class="company-name">${job.company} &bull; ${job.location}</div>
              </div>
            </div>
            
            <div style="display:flex; gap:8px; margin: 12px 0;">
              <span class="badge badge-indigo">${job.type}</span>
              <span class="badge badge-emerald">${job.workMode}</span>
              <span class="badge badge-amber">${job.experience}</span>
            </div>

            <p style="font-size:0.88rem; color:var(--text-muted); line-height:1.5; margin-bottom:12px;">
              ${job.description.substring(0, 110)}...
            </p>

            <div class="tags-row">
              ${job.tags.map(tag => `<span class="tag-chip">${tag}</span>`).join('')}
            </div>
          </div>

          <div class="job-footer">
            <span class="salary-tag">${job.salary}</span>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-secondary btn-save" data-id="${job.id}" style="padding: 8px 12px;">
                ${isSaved ? '❤️ Saved' : '🤍 Save'}
              </button>
              <button class="btn btn-primary btn-view-job" data-id="${job.id}" style="padding: 8px 14px;">
                ${isApplied ? 'Applied ✓' : 'View Details'}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach listeners
    grid.querySelectorAll('.btn-save').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        if (state.savedJobIds.includes(id)) {
          state.savedJobIds = state.savedJobIds.filter(x => x !== id);
          showToast('Job removed from saved bookmarks.');
        } else {
          state.savedJobIds.push(id);
          showToast('Job saved to your bookmarks!');
        }
        localStorage.setItem('ads_saved_jobs', JSON.stringify(state.savedJobIds));
        renderJobs();
      });
    });

    grid.querySelectorAll('.btn-view-job').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        openJobModal(id);
      });
    });
  }

  // Job Filters Listeners
  const searchInput = document.getElementById('job-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.jobSearch = e.target.value;
      renderJobs();
    });
  }
  const modeSelect = document.getElementById('job-mode-select');
  if (modeSelect) {
    modeSelect.addEventListener('change', (e) => {
      state.jobWorkMode = e.target.value;
      renderJobs();
    });
  }

  // Job Detail Modal
  function openJobModal(jobId) {
    const allJobs = getCombinedJobs();
    const job = allJobs.find(j => j.id === jobId);
    if (!job) return;

    const isApplied = state.appliedJobs.some(a => a.jobId === job.id);
    const modal = document.getElementById('job-detail-modal');
    const content = document.getElementById('job-modal-content');

    content.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:20px;">
        <div>
          <span class="badge badge-indigo" style="margin-bottom:8px;">${job.type}</span>
          <h2 style="font-size:1.6rem; font-weight:800; color:var(--text-main);">${job.title}</h2>
          <p style="color:var(--text-muted); margin-top:4px;">${job.company} &bull; ${job.location}</p>
        </div>
        <div style="text-align:right;">
          <div class="salary-tag" style="font-size:1.3rem;">${job.salary}</div>
          <span style="font-size:0.8rem; color:var(--text-muted);">${job.applicantsCount || 100} Applicants</span>
        </div>
      </div>

      <div style="margin: 20px 0;">
        <h4 style="color:var(--text-main); margin-bottom:8px;">About the Role</h4>
        <p style="color:var(--text-muted); font-size:0.95rem;">${job.description}</p>
      </div>

      <div style="margin: 20px 0;">
        <h4 style="color:var(--text-main); margin-bottom:8px;">Key Requirements</h4>
        <ul style="color:var(--text-muted); padding-left:20px; font-size:0.92rem; line-height:1.7;">
          ${job.requirements ? job.requirements.map(req => `<li>${req}</li>`).join('') : '<li>Strong problem solving and relevant technical experience.</li>'}
        </ul>
      </div>

      <div style="margin-top:28px; display:flex; justify-content:flex-end; gap:12px;">
        <button class="btn btn-secondary modal-close-btn">Cancel</button>
        <button class="btn btn-primary" id="modal-apply-btn" ${isApplied ? 'disabled style="opacity:0.6;"' : ''}>
          ${isApplied ? 'Application Submitted ✓' : 'Submit Application via ADS Jobs'}
        </button>
      </div>
    `;

    modal.classList.add('active');

    modal.querySelector('.modal-close-btn').onclick = () => modal.classList.remove('active');
    const applyBtn = modal.querySelector('#modal-apply-btn');
    if (applyBtn && !isApplied) {
      applyBtn.onclick = () => {
        state.appliedJobs.push({
          jobId: job.id,
          appliedDate: new Date().toLocaleDateString(),
          status: 'Applied'
        });
        localStorage.setItem('ads_applied_jobs', JSON.stringify(state.appliedJobs));
        showToast(`Successfully applied to ${job.company} for ${job.title}!`);
        modal.classList.remove('active');
        renderJobs();
      };
    }
  }

  // Recruiter Post Job Modal listener
  const postJobBtn = document.getElementById('btn-post-job-open');
  if (postJobBtn) {
    postJobBtn.onclick = () => {
      const modal = document.getElementById('post-job-modal');
      if (modal) modal.classList.add('active');
    };
  }

  const postJobForm = document.getElementById('post-job-form');
  if (postJobForm) {
    postJobForm.onsubmit = (e) => {
      e.preventDefault();
      const title = document.getElementById('pj-title').value;
      const company = document.getElementById('pj-company').value;
      const location = document.getElementById('pj-location').value;
      const type = document.getElementById('pj-type').value;
      const salary = document.getElementById('pj-salary').value;
      const tags = document.getElementById('pj-tags').value.split(',').map(t => t.trim());
      const desc = document.getElementById('pj-desc').value;

      const newJob = {
        id: 'user-job-' + Date.now(),
        title,
        company,
        companyInitial: company.charAt(0).toUpperCase(),
        logoColor: 'from-purple-600 to-indigo-600',
        location,
        workMode: location.toLowerCase().includes('remote') ? 'Remote' : 'Onsite',
        type,
        experience: '0-3 Years',
        salary,
        tags,
        description: desc,
        requirements: ['Hands-on project experience', 'Solid analytical skills'],
        applicantsCount: 1,
        postedDate: 'Just now'
      };

      state.postedJobs.unshift(newJob);
      localStorage.setItem('ads_posted_jobs', JSON.stringify(state.postedJobs));
      showToast(`Job vacancy "${title}" published on ADS Jobs!`);
      document.getElementById('post-job-modal').classList.remove('active');
      postJobForm.reset();
      renderJobs();
    };
  }

  /* ==========================================================================
     MODULE 2: PREPARATION (NOTES & PRACTICE)
     ========================================================================== */
  function renderPrepNotes() {
    ['aptitude', 'dsa', 'technical', 'hr'].forEach(category => {
      const container = document.getElementById(`notes-list-${category}`);
      if (!container) return;

      const notes = window.prepData.notes[category] || [];
      container.innerHTML = notes.map(note => `
        <div class="glass-card" style="padding:24px; margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span class="badge badge-indigo">${note.category}</span>
            <span style="font-size:0.8rem; color:var(--text-muted);">${note.readTime}</span>
          </div>
          <h3 style="font-size:1.2rem; color:var(--text-main); font-weight:700; margin-bottom:8px;">${note.title}</h3>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:16px;">${note.summary}</p>
          <div style="background:rgba(0,0,0,0.06); padding:16px; border-radius:var(--radius-sm); border:1px solid var(--border-color); color:var(--text-main); font-size:0.9rem;">
            ${note.content}
          </div>
        </div>
      `).join('');
    });
  }

  function renderPracticeQuiz() {
    const container = document.getElementById('practice-quiz-container');
    if (!container) return;

    const questions = window.prepData.practice || [];
    container.innerHTML = questions.map((q, qIndex) => `
      <div class="glass-card" style="padding:24px; margin-bottom:20px;" id="quiz-card-${q.id}">
        <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
          <span class="badge badge-emerald">${q.category} &bull; ${q.topic}</span>
          <span style="font-size:0.82rem; color:var(--text-muted);">Question ${qIndex + 1} of ${questions.length}</span>
        </div>
        <h4 style="font-size:1.05rem; color:var(--text-main); font-weight:600; margin-bottom:16px;">${q.question}</h4>
        
        <div class="options-group">
          ${q.options.map((opt, oIndex) => `
            <button class="option-btn" data-qid="${q.id}" data-optindex="${oIndex}">
              <span><b>${String.fromCharCode(65 + oIndex)}.</b> ${opt}</span>
            </button>
          `).join('')}
        </div>

        <div class="quiz-explanation" id="exp-${q.id}" style="display:none; margin-top:16px; padding:14px; background:rgba(16, 185, 129, 0.1); border-left:4px solid var(--accent-emerald); border-radius:var(--radius-sm); font-size:0.88rem; color:var(--accent-emerald);">
          <b>Explanation:</b> ${q.explanation}
        </div>
      </div>
    `).join('');

    // Option clicks
    container.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const qid = btn.getAttribute('data-qid');
        const chosen = parseInt(btn.getAttribute('data-optindex'));
        const q = questions.find(x => x.id === qid);
        const card = document.getElementById(`quiz-card-${qid}`);
        
        const allOpts = card.querySelectorAll('.option-btn');
        allOpts.forEach(b => b.style.pointerEvents = 'none');

        if (chosen === q.correctIndex) {
          btn.classList.add('correct');
          showToast('Correct Answer! 🎉');
        } else {
          btn.classList.add('incorrect');
          allOpts[q.correctIndex].classList.add('correct');
          showToast('Incorrect answer. Review explanation below.');
        }

        const expEl = document.getElementById(`exp-${qid}`);
        if (expEl) expEl.style.display = 'block';
      });
    });
  }

  /* ==========================================================================
     MODULE 3: COMPANY HIRING PROCESS
     ========================================================================== */
  function renderCompanies() {
    const grid = document.getElementById('companies-grid');
    if (!grid) return;

    const companies = window.companiesData || [];
    grid.innerHTML = companies.map(comp => `
      <div class="glass-card" style="padding:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="font-size:1.25rem; font-weight:700; color:var(--text-main);">${comp.name}</h3>
          <span class="badge badge-indigo">${comp.badge}</span>
        </div>
        
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:16px;">
          Category: <b>${comp.category}</b>
        </p>

        <div style="background:rgba(99, 102, 241, 0.05); padding:12px; border-radius:var(--radius-sm); margin-bottom:16px; font-size:0.85rem;">
          <div style="color:var(--accent-amber); font-weight:600; margin-bottom:4px;">Eligibility Criteria:</div>
          <div style="color:var(--text-muted);">${comp.eligibility.cgpa}</div>
        </div>

        <button class="btn btn-primary btn-view-company" data-id="${comp.id}" style="width:100%; justify-content:center;">
          View Exam Pattern & Syllabus
        </button>
      </div>
    `).join('');

    grid.querySelectorAll('.btn-view-company').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openCompanyModal(id);
      });
    });
  }

  function openCompanyModal(companyId) {
    const comp = window.companiesData.find(c => c.id === companyId);
    if (!comp) return;

    const modal = document.getElementById('company-detail-modal');
    const content = document.getElementById('company-modal-content');

    content.innerHTML = `
      <div style="margin-bottom:20px;">
        <span class="badge badge-indigo" style="margin-bottom:8px;">${comp.badge}</span>
        <h2 style="font-size:1.8rem; font-weight:800; color:var(--text-main);">${comp.name} Hiring Process</h2>
        <p style="color:var(--text-muted);">${comp.category}</p>
      </div>

      <!-- Eligibility -->
      <div style="margin-bottom:24px; padding:16px; background:rgba(99, 102, 241, 0.1); border:1px solid rgba(99, 102, 241, 0.2); border-radius:var(--radius-sm);">
        <h4 style="color:var(--accent-indigo); margin-bottom:8px;">Eligibility Criteria</h4>
        <ul style="color:var(--text-main); font-size:0.9rem; padding-left:20px; line-height:1.6;">
          <li><b>CGPA / Cutoff:</b> ${comp.eligibility.cgpa}</li>
          <li><b>Backlogs:</b> ${comp.eligibility.backlogs}</li>
          <li><b>Academic Gap:</b> ${comp.eligibility.gap}</li>
          <li><b>Branches:</b> ${comp.eligibility.branches}</li>
        </ul>
      </div>

      <!-- Exam Pattern -->
      <div style="margin-bottom:24px;">
        <h4 style="color:var(--text-main); margin-bottom:12px;">Exam Pattern (${comp.examPattern.testDuration})</h4>
        <table style="width:100%; border-collapse:collapse; font-size:0.88rem;">
          <thead>
            <tr style="background:rgba(99, 102, 241, 0.08); color:var(--accent-cyan); text-align:left;">
              <th style="padding:8px 12px;">Section Name</th>
              <th style="padding:8px 12px;">Questions</th>
              <th style="padding:8px 12px;">Time Allotted</th>
            </tr>
          </thead>
          <tbody>
            ${comp.examPattern.sections.map(s => `
              <tr style="border-bottom:1px solid var(--border-color);">
                <td style="padding:8px 12px; color:var(--text-main);">${s.name}</td>
                <td style="padding:8px 12px; color:var(--text-muted);">${s.questions}</td>
                <td style="padding:8px 12px; color:var(--text-muted);">${s.time}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <p style="font-size:0.8rem; color:var(--text-muted); margin-top:8px;">* ${comp.examPattern.negativeMarking}</p>
      </div>

      <!-- Selection Rounds -->
      <div style="margin-bottom:24px;">
        <h4 style="color:var(--text-main); margin-bottom:12px;">Selection Rounds</h4>
        ${comp.rounds.map(r => `
          <div style="margin-bottom:12px; padding:12px; background:rgba(99, 102, 241, 0.04); border-left:3px solid var(--accent-purple); border-radius:var(--radius-sm);">
            <div style="color:var(--text-main); font-weight:700; font-size:0.95rem;">Round ${r.step}: ${r.title}</div>
            <div style="color:var(--text-muted); font-size:0.88rem; margin-top:4px;">${r.desc}</div>
          </div>
        `).join('')}
      </div>

      <div style="display:flex; justify-content:flex-end;">
        <button class="btn btn-secondary modal-close-btn">Close</button>
      </div>
    `;

    modal.classList.add('active');
    modal.querySelector('.modal-close-btn').onclick = () => modal.classList.remove('active');
  }

  /* ==========================================================================
     MODULE 4: DEDICATED TOPIC-WISE DSA PREP SHEET
     ========================================================================== */
  function renderDsaSheet() {
    const listContainer = document.getElementById('dsa-list-container');
    if (!listContainer) return;

    const problems = window.dsaSheetData || [];
    
    // Filter problems
    const filtered = problems.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(state.dsaSearch.toLowerCase()) ||
                            p.topic.toLowerCase().includes(state.dsaSearch.toLowerCase());
      const matchesTopic = state.dsaTopic === 'All' || p.topic === state.dsaTopic;
      const matchesDiff = state.dsaDifficulty === 'All' || p.difficulty === state.dsaDifficulty;
      const status = state.dsaStatus[p.id] || 'Unsolved';
      const matchesStatus = state.dsaStatusFilter === 'All' || status === state.dsaStatusFilter;
      return matchesSearch && matchesTopic && matchesDiff && matchesStatus;
    });

    // Compute progress
    const totalCount = problems.length;
    const solvedCount = Object.values(state.dsaStatus).filter(s => s === 'Solved').length;
    const progressPct = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

    const progressEl = document.getElementById('dsa-progress-text');
    if (progressEl) progressEl.textContent = `${solvedCount} / ${totalCount} Solved (${progressPct}%)`;
    
    const progressBar = document.getElementById('dsa-progress-bar-fill');
    if (progressBar) progressBar.style.width = `${progressPct}%`;

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div style="text-align:center; padding:40px 0; color:var(--text-muted);">
          <p>No DSA problems match your filter criteria.</p>
        </div>
      `;
      return;
    }

    listContainer.innerHTML = `
      <table style="width:100%; border-collapse:collapse; font-size:0.9rem;">
        <thead>
          <tr style="background:rgba(99, 102, 241, 0.05); color:var(--text-muted); text-align:left; border-bottom:1px solid var(--border-color);">
            <th style="padding:12px;">Status</th>
            <th style="padding:12px;">Problem Title</th>
            <th style="padding:12px;">Topic</th>
            <th style="padding:12px;">Difficulty</th>
            <th style="padding:12px;">Target Companies</th>
            <th style="padding:12px; text-align:right;">Action</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map(p => {
            const currentStatus = state.dsaStatus[p.id] || 'Unsolved';
            let diffBadge = 'badge-emerald';
            if (p.difficulty === 'Medium') diffBadge = 'badge-amber';
            if (p.difficulty === 'Hard') diffBadge = 'badge-rose';

            return `
              <tr style="border-bottom:1px solid var(--border-color);" class="dsa-row">
                <td style="padding:12px;">
                  <select class="form-select dsa-status-select" data-id="${p.id}" style="padding:4px 8px; font-size:0.8rem;">
                    <option value="Unsolved" ${currentStatus === 'Unsolved' ? 'selected' : ''}>Unsolved</option>
                    <option value="In Progress" ${currentStatus === 'In Progress' ? 'selected' : ''}>In Progress</option>
                    <option value="Solved" ${currentStatus === 'Solved' ? 'selected' : ''}>Solved ✓</option>
                    <option value="Revision" ${currentStatus === 'Revision' ? 'selected' : ''}>Needs Revision</option>
                  </select>
                </td>
                <td style="padding:12px; font-weight:600; color:var(--text-main);">
                  ${p.title}
                </td>
                <td style="padding:12px; color:var(--text-muted);">${p.topic}</td>
                <td style="padding:12px;"><span class="badge ${diffBadge}">${p.difficulty}</span></td>
                <td style="padding:12px; color:var(--text-muted); font-size:0.82rem;">
                  ${p.companies.join(', ')}
                </td>
                <td style="padding:12px; text-align:right;">
                  <button class="btn btn-secondary btn-solve-dsa" data-id="${p.id}" style="padding:6px 12px; font-size:0.82rem;">
                    Solve & Solution
                  </button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

    // Listeners for status dropdowns
    listContainer.querySelectorAll('.dsa-status-select').forEach(sel => {
      sel.addEventListener('change', (e) => {
        const id = sel.getAttribute('data-id');
        const val = e.target.value;
        state.dsaStatus[id] = val;
        localStorage.setItem('ads_dsa_status', JSON.stringify(state.dsaStatus));
        showToast(`Problem status updated to "${val}"`);
        renderDsaSheet();
      });
    });

    // Listeners for solve buttons
    listContainer.querySelectorAll('.btn-solve-dsa').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openDsaProblemModal(id);
      });
    });
  }

  // DSA Filters
  const dsaSearchInput = document.getElementById('dsa-search-input');
  if (dsaSearchInput) {
    dsaSearchInput.addEventListener('input', (e) => {
      state.dsaSearch = e.target.value;
      renderDsaSheet();
    });
  }
  const dsaDiffSelect = document.getElementById('dsa-diff-select');
  if (dsaDiffSelect) {
    dsaDiffSelect.addEventListener('change', (e) => {
      state.dsaDifficulty = e.target.value;
      renderDsaSheet();
    });
  }

  function openDsaProblemModal(problemId) {
    const p = window.dsaSheetData.find(x => x.id === problemId);
    if (!p) return;

    const modal = document.getElementById('dsa-problem-modal');
    const content = document.getElementById('dsa-modal-content');

    let activeLang = 'cpp';

    function renderModalBody() {
      content.innerHTML = `
        <div style="margin-bottom:16px;">
          <div style="display:flex; gap:8px; margin-bottom:8px;">
            <span class="badge badge-indigo">${p.topic}</span>
            <span class="badge badge-emerald">${p.difficulty}</span>
          </div>
          <h2 style="font-size:1.6rem; font-weight:800; color:var(--text-main);">${p.title}</h2>
          <p style="color:var(--text-muted); font-size:0.85rem;">Companies: ${p.companies.join(', ')}</p>
        </div>

        <div style="margin-bottom:20px; color:var(--text-main); font-size:0.95rem; line-height:1.6;">
          <h4>Problem Statement</h4>
          <p style="color:var(--text-muted); margin-top:4px;">${p.description}</p>
        </div>

        <div style="margin-bottom:20px; background:rgba(99, 102, 241, 0.05); padding:12px; border-radius:var(--radius-sm); border:1px solid var(--border-color);">
          <div style="font-weight:600; color:var(--accent-amber); font-size:0.85rem;">Constraints & Complexity</div>
          <div style="color:var(--text-muted); font-size:0.85rem; white-space:pre-line; margin-top:4px;">${p.constraints}</div>
          <div style="margin-top:8px; color:var(--accent-emerald); font-weight:600; font-size:0.85rem;">
            Time: ${p.timeComplexity} | Space: ${p.spaceComplexity}
          </div>
        </div>

        <!-- Language Code Tabs -->
        <div>
          <h4 style="color:var(--text-main); margin-bottom:10px;">Optimal Code Solution</h4>
          <div class="sub-nav" style="margin-bottom:10px;">
            <div class="sub-nav-item ${activeLang === 'cpp' ? 'active' : ''}" data-lang="cpp">C++</div>
            <div class="sub-nav-item ${activeLang === 'java' ? 'active' : ''}" data-lang="java">Java</div>
            <div class="sub-nav-item ${activeLang === 'python' ? 'active' : ''}" data-lang="python">Python</div>
            <div class="sub-nav-item ${activeLang === 'javascript' ? 'active' : ''}" data-lang="javascript">JavaScript</div>
          </div>
          <pre><code>${p.solutions[activeLang]}</code></pre>
        </div>

        <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:24px;">
          <button class="btn btn-secondary modal-close-btn">Close</button>
          <button class="btn btn-primary" id="btn-mark-solved">Mark as Solved ✓</button>
        </div>
      `;

      modal.querySelector('.modal-close-btn').onclick = () => modal.classList.remove('active');

      content.querySelectorAll('.sub-nav-item').forEach(item => {
        item.onclick = () => {
          activeLang = item.getAttribute('data-lang');
          renderModalBody();
        };
      });

      const markSolvedBtn = content.querySelector('#btn-mark-solved');
      if (markSolvedBtn) {
        markSolvedBtn.onclick = () => {
          state.dsaStatus[p.id] = 'Solved';
          localStorage.setItem('ads_dsa_status', JSON.stringify(state.dsaStatus));
          showToast(`Great job! "${p.title}" marked as Solved 🎉`);
          modal.classList.remove('active');
          renderDsaSheet();
        };
      }
    }

    renderModalBody();
    modal.classList.add('active');
  }

  /* ==========================================================================
     MODULE 5: USER DASHBOARD
     ========================================================================== */
  function renderDashboard() {
    const container = document.getElementById('dashboard-container');
    if (!container) return;

    const allJobs = getCombinedJobs();
    const savedJobs = allJobs.filter(j => state.savedJobIds.includes(j.id));
    const appliedJobsDetails = state.appliedJobs.map(a => {
      const job = allJobs.find(j => j.id === a.jobId);
      return { ...a, job };
    });

    const solvedDsa = Object.values(state.dsaStatus).filter(s => s === 'Solved').length;

    container.innerHTML = `
      <!-- Stats Overview -->
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:20px; margin-bottom:32px;">
        <div class="glass-card" style="padding:20px; text-align:center;">
          <div style="font-size:2rem; font-weight:800; color:var(--accent-indigo);">${appliedJobsDetails.length}</div>
          <div style="color:var(--text-muted); font-size:0.9rem;">Applications Submitted</div>
        </div>
        <div class="glass-card" style="padding:20px; text-align:center;">
          <div style="font-size:2rem; font-weight:800; color:var(--accent-purple);">${savedJobs.length}</div>
          <div style="color:var(--text-muted); font-size:0.9rem;">Saved Job Bookmarks</div>
        </div>
        <div class="glass-card" style="padding:20px; text-align:center;">
          <div style="font-size:2rem; font-weight:800; color:var(--accent-emerald);">${solvedDsa}</div>
          <div style="color:var(--text-muted); font-size:0.9rem;">DSA Problems Solved</div>
        </div>
      </div>

      <!-- Applied Jobs List -->
      <div class="glass-card" style="padding:24px; margin-bottom:32px;">
        <h3 style="font-size:1.2rem; font-weight:700; color:var(--text-main); margin-bottom:16px;">My Job Applications</h3>
        ${appliedJobsDetails.length === 0 ? `
          <p style="color:var(--text-muted);">You haven't applied to any job vacancies on ADS Jobs yet.</p>
        ` : `
          <div style="display:flex; flex-direction:column; gap:12px;">
            ${appliedJobsDetails.map(item => item.job ? `
              <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:rgba(99, 102, 241, 0.04); border-radius:var(--radius-sm);">
                <div>
                  <div style="font-weight:700; color:var(--text-main);">${item.job.title}</div>
                  <div style="font-size:0.85rem; color:var(--text-muted);">${item.job.company} &bull; Applied on ${item.appliedDate}</div>
                </div>
                <span class="badge badge-emerald">${item.status}</span>
              </div>
            ` : '').join('')}
          </div>
        `}
      </div>

      <!-- Saved Bookmarks -->
      <div class="glass-card" style="padding:24px;">
        <h3 style="font-size:1.2rem; font-weight:700; color:var(--text-main); margin-bottom:16px;">Saved Job Bookmarks</h3>
        ${savedJobs.length === 0 ? `
          <p style="color:var(--text-muted);">No bookmarked jobs.</p>
        ` : `
          <div style="display:flex; flex-direction:column; gap:12px;">
            ${savedJobs.map(job => `
              <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:rgba(99, 102, 241, 0.04); border-radius:var(--radius-sm);">
                <div>
                  <div style="font-weight:700; color:var(--text-main);">${job.title}</div>
                  <div style="font-size:0.85rem; color:var(--text-muted);">${job.company} &bull; ${job.salary}</div>
                </div>
                <button class="btn btn-primary btn-view-job" data-id="${job.id}" style="padding:6px 12px; font-size:0.82rem;">
                  View & Apply
                </button>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;

    container.querySelectorAll('.btn-view-job').forEach(btn => {
      btn.addEventListener('click', () => openJobModal(btn.getAttribute('data-id')));
    });
  }
});
