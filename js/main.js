/* ============================================================
   CodeQueen Sisterhood — main.js
   All onboarding logic and dashboard interactivity.
   Depends on: api.js (loaded first in dashboard.html)
   ============================================================ */


/* ============================================================
   SECTION A: ONBOARDING STATE
   Single object that tracks everything the user enters.
   ============================================================ */

const onboardingData = {
  firstName: '',
  lastName:  '',
  email:     '',
  password:  '',
  location:  '',
  cohort:    '',
  skills:    [],
  mentoring: '',
  role:      '',
  bio:       '',
};


/* ============================================================
   SECTION B: LEFT PANEL CONTENT PER STEP
   Changes the story text on the left as user progresses.
   ============================================================ */

const LEFT_CONTENT = {
  1: {
    headline: 'Who are you,<br /><span class="gold">Queen?</span>',
    body:     'You are joining 1,000+ brilliant women who chose to build Africa\'s technology future — together.',
  },
  2: {
    headline: 'Every cohort<br />is a <span class="gold">chapter.</span>',
    body:     'Your cohort is where you come from. The wider sisterhood is where you belong.',
  },
  3: {
    headline: 'Your skills<br />are <span class="gold">bridges.</span>',
    body:     'The right sisters will find you. The right opportunities will follow.',
  },
  4: {
    headline: 'Put your face<br />to your <span class="gold">name.</span>',
    body:     'Sisters connect with people, not profiles. A photo makes all the difference.',
  },
};


/* ============================================================
   SECTION C: ROTATING QUOTES
   Changes every 5 seconds on the left panel.
   ============================================================ */

const QUOTES = [
  {
    text:     '"CodeQueen didn\'t just teach me to code. It taught me I belonged in every room I walked into."',
    initials: 'NS',
    color:    '#C9A84C',
    name:     'Naledi Ssemwogerere',
    role:     'C-01 · Data Scientist, Google',
  },
  {
    text:     '"I built my startup because this sisterhood showed me I did not have to do it alone."',
    initials: 'ZM',
    color:    '#8B3A5A',
    name:     'Zawadi Mutumba',
    role:     'C-02 · Founder, Safi Technologies',
  },
  {
    text:     '"My first job offer came through a sister in my cohort. That is what this community actually is."',
    initials: 'AO',
    color:    '#C4622D',
    name:     'Amara Otieno',
    role:     'C-03 · Frontend Engineer, Andela',
  },
  {
    text:     '"The moment I joined I stopped feeling like I had to figure everything out alone."',
    initials: 'ZN',
    color:    '#4A7C6F',
    name:     'Zuri Nakabuye',
    role:     'C-05 · UX Lead, MTN Uganda',
  },
];

let currentQuoteIndex = 0;

/* Rotate quotes every 5 seconds */
setInterval(() => {
  const quoteEl = document.getElementById('ob-left');
  if (!quoteEl) return;

  currentQuoteIndex = (currentQuoteIndex + 1) % QUOTES.length;
  const q = QUOTES[currentQuoteIndex];

  const textEl   = document.getElementById('quote-text');
  const nameEl   = document.querySelector('.ob-left__quote-name');
  const roleEl   = document.querySelector('.ob-left__quote-role');
  const avatarEl = document.querySelector('.ob-left__quote-author .avatar');

  if (textEl)   textEl.textContent                          = q.text;
  if (nameEl)   nameEl.textContent                          = q.name;
  if (roleEl)   roleEl.textContent                          = q.role;
  if (avatarEl) {
    avatarEl.textContent                                    = q.initials;
    avatarEl.style.background = `radial-gradient(circle at 35% 35%, ${q.color}ee, ${q.color}44)`;
  }
}, 5000);


/* ============================================================
   SECTION D: SKILLS LIST
   ============================================================ */

const SKILLS = [
  'Web development', 'Python', 'Javascript', 'UI/UX Design',
  'Product Management', 'Figma', 'Node.js', 'Machine Learning',
  'Java', 'DevOps', 'Cybersecurity', 'Cloud Computing',
  'Entrepreneurship', 'Leadership', 'Mobile Dev', 'Research',
  'Brand Design', 'Community Building',
];


/* ============================================================
   SECTION E: COHORT MESSAGES
   Shown when a user picks their cohort.
   ============================================================ */

const COHORT_MESSAGES = {
  1:  'Cohort 1 — the very first chapter. The women who built the foundation.',
  2:  'Cohort 2 — the sisters who proved this was more than a programme.',
  3:  'Cohort 3 — where the culture began to take its own shape.',
  4:  'Cohort 4 — growing stronger, reaching further.',
  5:  'Cohort 5 — the middle chapter, and one of our most vibrant.',
  6:  'Cohort 6 — builders, designers, leaders.',
  7:  'Cohort 7 — the sisterhood was now a movement.',
  8:  'Cohort 8 — technical, creative, unstoppable.',
  9:  'Cohort 9 — carrying the energy of everything before them.',
  10: 'Cohort 10 — a milestone chapter in the CodeQueen story.',
  11: 'Cohort 11 — sharp, focused, ready.',
  12: 'Cohort 12 — your chapter. Make it count.',
  13: 'Cohort 13 — the next generation is already building.',
  14: 'Cohort 14 — welcome to the front of the wave.',
  15: 'Cohort 15 — the newest chapter of a growing legacy.',
};


/* ============================================================
   SECTION F: TAG STYLES
   Colors for each post type in the feed.
   ============================================================ */

const TAG_STYLES = {
  win: {
    accentColor: '#C9A84C',
    badgeBg:     'rgba(201,168,76,0.1)',
    badgeColor:  '#C9A84C',
    badgeBorder: 'rgba(201,168,76,0.3)',
    label:       '🏆 Win',
  },
  opportunity: {
    accentColor: '#D4956A',
    badgeBg:     'rgba(212,149,106,0.1)',
    badgeColor:  '#D4956A',
    badgeBorder: 'rgba(212,149,106,0.3)',
    label:       '💼 Opportunity',
  },
  reflection: {
    accentColor: '#A882D4',
    badgeBg:     'rgba(106,58,139,0.12)',
    badgeColor:  '#A882D4',
    badgeBorder: 'rgba(106,58,139,0.3)',
    label:       '💬 Reflection',
  },
  resource: {
    accentColor: '#7AB8A8',
    badgeBg:     'rgba(74,124,111,0.12)',
    badgeColor:  '#7AB8A8',
    badgeBorder: 'rgba(74,124,111,0.3)',
    label:       '📚 Resource',
  },
};


/* ============================================================
   SECTION G: CURRENT STEP TRACKER
   ============================================================ */

let currentStep = 1;


/* ============================================================
   SECTION H: STEP NAVIGATION
   nextStep(from) — validates then advances.
   prevStep(from) — goes back without validation.
   ============================================================ */

function nextStep(from) {

  /* Validate current step before advancing */
  if (!validateStep(from)) return;

  /* Collect data from current step */
  collectStep(from);

  /* If this was the last step — submit and show dashboard */
  if (from === 4) {
    submitOnboarding();
    return;
  }

  /* Move to next step */
  showStep(from + 1);
}

function prevStep(from) {
  if (from <= 1) return;
  showStep(from - 1);
}

function showStep(stepNumber) {
  /* Hide current step */
  const current = document.getElementById(`step-${currentStep}`);
  if (current) {
    current.classList.add('ob-step--hidden');
  }

  /* Show new step */
  const next = document.getElementById(`step-${stepNumber}`);
  if (next) {
    next.classList.remove('ob-step--hidden');
    next.style.animation = 'none';
    next.offsetHeight; /* Force reflow to restart animation */
    next.style.animation = '';
  }

  currentStep = stepNumber;

  /* Update progress bar */
  updateProgress(stepNumber);

  /* Update left panel story text */
  updateLeftPanel(stepNumber);

  /* Scroll right panel to top */
  const rightPanel = document.querySelector('.ob-right');
  if (rightPanel) rightPanel.scrollTop = 0;
}


/* ============================================================
   SECTION I: VALIDATION
   Returns true if step is valid, false + shows error if not.
   ============================================================ */

function validateStep(step) {
  const errEl = document.getElementById(`err-${step}`);
  if (errEl) errEl.textContent = '';

  if (step === 1) {
    const first    = document.getElementById('inp-first').value.trim();
    const last     = document.getElementById('inp-last').value.trim();
    const email    = document.getElementById('inp-email').value.trim();
    const password = document.getElementById('inp-password').value.trim();
    const location = document.getElementById('inp-location').value.trim();

    if (!first)    return showError(errEl, 'Please enter your first name.');
    if (!last)     return showError(errEl, 'Please enter your last name.');
    if (!email || !email.includes('@')) return showError(errEl, 'Please enter a valid email address.');
    if (password.length < 6) return showError(errEl, 'Password must be at least 6 characters.');
    if (!location) return showError(errEl, 'Please enter your city and country.');
  }

  if (step === 2) {
    if (!onboardingData.cohort) {
      return showError(document.getElementById('err-2'), 'Please select your cohort.');
    }
  }

  if (step === 3) {
    if (onboardingData.skills.length === 0) {
      return showError(document.getElementById('err-3'), 'Please select at least one skill.');
    }
  }

  return true;
}

function showError(el, message) {
  if (el) el.textContent = message;
  return false;
}


/* ============================================================
   SECTION J: DATA COLLECTION
   Reads inputs and stores into onboardingData.
   ============================================================ */

function collectStep(step) {
  if (step === 1) {
    onboardingData.firstName = document.getElementById('inp-first').value.trim();
    onboardingData.lastName  = document.getElementById('inp-last').value.trim();
    onboardingData.email     = document.getElementById('inp-email').value.trim();
    onboardingData.password  = document.getElementById('inp-password').value.trim();
    onboardingData.location  = document.getElementById('inp-location').value.trim();
  }

  if (step === 4) {
    onboardingData.role = document.getElementById('inp-role').value.trim();
    onboardingData.bio  = document.getElementById('inp-bio').value.trim();
  }
  /* Cohort is set in selectCohort().
     Skills are set in toggleSkill().
     Mentoring is set in onMentorChange(). */
}


/* ============================================================
   SECTION K: PROGRESS INDICATOR
   ============================================================ */

function updateProgress(step) {
  /* Update label */
  const label = document.getElementById('progress-label');
  if (label) label.textContent = `Step ${step} of 4`;

  /* Update fill bar */
  const fill = document.getElementById('progress-fill');
  if (fill) fill.style.width = `${(step / 4) * 100}%`;

  /* Update dots */
  for (let i = 1; i <= 4; i++) {
    const dot = document.getElementById(`dot-${i}`);
    if (!dot) continue;
    dot.classList.remove('ob-dot--active', 'ob-dot--done');
    if (i < step)      dot.classList.add('ob-dot--done');
    else if (i === step) dot.classList.add('ob-dot--active');
  }
}


/* ============================================================
   SECTION L: LEFT PANEL UPDATE
   ============================================================ */

function updateLeftPanel(step) {
  const content   = LEFT_CONTENT[step];
  const headlineEl = document.getElementById('ob-headline');
  const bodyEl     = document.getElementById('ob-body');

  if (!content || !headlineEl || !bodyEl) return;

  /* Fade out */
  headlineEl.style.opacity = '0';
  headlineEl.style.transform = 'translateY(10px)';
  bodyEl.style.opacity = '0';

  setTimeout(() => {
    headlineEl.innerHTML  = content.headline;
    bodyEl.textContent    = content.body;
    headlineEl.style.transition = 'all 0.5s cubic-bezier(0.16,1,0.3,1)';
    bodyEl.style.transition     = 'opacity 0.5s ease';
    headlineEl.style.opacity    = '1';
    headlineEl.style.transform  = 'translateY(0)';
    bodyEl.style.opacity        = '1';
  }, 220);
}


/* ============================================================
   SECTION M: COHORT GRID
   Builds the 1–15 cohort selection buttons.
   ============================================================ */

function buildCohortGrid() {
  const grid = document.getElementById('cohort-grid');
  if (!grid) return;

  for (let i = 1; i <= 15; i++) {
    const btn = document.createElement('button');
    btn.className   = 'cohort-btn';
    btn.textContent = i;
    btn.setAttribute('data-cohort', i);
    btn.addEventListener('click', () => selectCohort(i, btn));
    grid.appendChild(btn);
  }
}

function selectCohort(number, btnEl) {
  /* Deselect all */
  document.querySelectorAll('.cohort-btn').forEach(b => b.classList.remove('cohort-btn--selected'));

  /* Select this one */
  btnEl.classList.add('cohort-btn--selected');
  onboardingData.cohort = String(number);

  /* Show message */
  const msgEl = document.getElementById('cohort-msg');
  if (msgEl) {
    msgEl.textContent = COHORT_MESSAGES[number] || `Cohort ${number} — welcome.`;
    msgEl.classList.add('cohort-msg--visible');
  }

  /* Clear any error */
  const errEl = document.getElementById('err-2');
  if (errEl) errEl.textContent = '';
}


/* ============================================================
   SECTION N: SKILLS PILLS
   Builds clickable skill pills with max-3 selection.
   ============================================================ */

function buildSkillPills() {
  const wrap = document.getElementById('skills-wrap');
  if (!wrap) return;

  SKILLS.forEach(skill => {
    const pill = document.createElement('button');
    pill.className   = 'skill-pill';
    pill.textContent = skill;
    pill.setAttribute('data-skill', skill);
    pill.addEventListener('click', () => toggleSkill(skill, pill));
    wrap.appendChild(pill);
  });
}

function toggleSkill(skill, pillEl) {
  const index = onboardingData.skills.indexOf(skill);

  if (index > -1) {
    /* Already selected — deselect */
    onboardingData.skills.splice(index, 1);
    pillEl.classList.remove('skill-pill--selected');
  } else {
    /* Not selected — only allow if under limit */
    if (onboardingData.skills.length >= 3) return;
    onboardingData.skills.push(skill);
    pillEl.classList.add('skill-pill--selected');
  }

  /* Update counter */
  const countEl = document.getElementById('skill-count-num');
  if (countEl) countEl.textContent = onboardingData.skills.length;

  /* Lock unselected pills when at max */
  document.querySelectorAll('.skill-pill').forEach(p => {
    if (!p.classList.contains('skill-pill--selected')) {
      p.classList.toggle('skill-pill--locked', onboardingData.skills.length >= 3);
    }
  });

  /* Clear error */
  const errEl = document.getElementById('err-3');
  if (errEl) errEl.textContent = '';
}


/* ============================================================
   SECTION O: MENTOR RADIO
   Called when user picks a mentor option.
   ============================================================ */

function onMentorChange(radioEl) {
  onboardingData.mentoring = radioEl.value;
}


/* ============================================================
   SECTION P: PHOTO UPLOAD
   ============================================================ */

function handlePhoto(input) {
  if (!input.files || !input.files[0]) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const preview = document.getElementById('photo-preview');
    const icon    = document.getElementById('photo-icon');
    const hint    = document.getElementById('photo-hint');

    if (preview) {
      preview.src          = e.target.result;
      preview.style.display = 'block';
    }
    if (icon) icon.style.display = 'none';
    if (hint) hint.style.display = 'none';
  };
  reader.readAsDataURL(input.files[0]);
}


/* ============================================================
   SECTION Q: SUBMIT ONBOARDING
   Sends data to API then shows dashboard.
   ============================================================ */

async function submitOnboarding() {
  /* Collect step 4 data */
  collectStep(4);

  /* Send to backend */
  await createUser(onboardingData);

  /* Transition to dashboard */
  showDashboard();
}


/* ============================================================
   SECTION R: SHOW DASHBOARD
   Hides onboarding, shows dashboard, populates user info.
   ============================================================ */

function showDashboard() {
  /* Hide onboarding */
  const ob = document.getElementById('onboarding-section');
  if (ob) ob.style.display = 'none';

  /* Show dashboard */
  const dash = document.getElementById('dashboard-section');
  if (dash) {
    dash.classList.remove('dashboard--hidden');
    dash.style.animation = 'fadeIn 0.6s ease both';
  }

  /* Populate user info in top nav */
  const displayName = `${onboardingData.firstName} ${onboardingData.lastName}`.trim() || 'Queen';
  const initials    = [onboardingData.firstName, onboardingData.lastName]
    .filter(Boolean)
    .map(n => n[0].toUpperCase())
    .join('') || 'Q';

  const nameEl   = document.getElementById('dash-user-name');
  const cohortEl = document.getElementById('dash-user-cohort');
  const greetEl  = document.getElementById('dash-greeting');

  if (nameEl)   nameEl.textContent   = displayName;
  if (cohortEl) cohortEl.textContent = `Cohort ${onboardingData.cohort || '—'}`;
  if (greetEl)  greetEl.textContent  = `${getGreeting()}, ${onboardingData.firstName || 'Queen'}`;

  /* Set avatars */
  ['dash-avatar', 'dash-nav-avatar', 'compose-avatar'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = initials;
      el.style.background = 'radial-gradient(circle at 35% 35%, #7A4A2Aee, #7A4A2A55)';
    }
  });

  /* Load posts */
  loadPosts();
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}


/* ============================================================
   SECTION S: FEED — LOAD AND RENDER POSTS
   ============================================================ */

let allPosts      = [];
let activeFilter  = 'all';
const warmedPosts = new Set();

async function loadPosts() {
  const loadingEl = document.getElementById('feed-loading');
  if (loadingEl) loadingEl.style.display = 'block';

  /* Fetch from API (or fallback) */
  allPosts = await getPosts();

  if (loadingEl) loadingEl.style.display = 'none';

  renderPosts();
}

function renderPosts() {
  const listEl = document.getElementById('feed-list');
  if (!listEl) return;

  /* Clear existing post cards but keep loading indicator */
  const existingCards = listEl.querySelectorAll('.post-card');
  existingCards.forEach(card => card.remove());

  /* Filter */
  const visible = activeFilter === 'all'
    ? allPosts
    : allPosts.filter(p => p.type === activeFilter);

  /* Empty state */
  if (visible.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'feed-loading';
    empty.style.fontStyle = 'italic';
    empty.textContent = 'No moments here yet. Be the first to share.';
    listEl.appendChild(empty);
    return;
  }

  /* Build and append each card */
  visible.forEach((post, i) => {
    const card = buildPostCard(post, i);
    listEl.appendChild(card);
  });
}

function buildPostCard(post, index) {
  const tag      = TAG_STYLES[post.type] || TAG_STYLES.reflection;
  const isWarmed = warmedPosts.has(post.id);
  const warmth   = post.warmth || 0;
  const timeAgo  = formatTime(post.timestamp);

  const card = document.createElement('div');
  card.className   = 'post-card';
  card.dataset.id  = post.id;
  card.dataset.type = post.type;
  card.style.animationDelay = `${index * 0.06}s`;

  card.innerHTML = `
    <div class="post-card__accent"
         style="background:linear-gradient(90deg,${tag.accentColor},transparent);">
    </div>
    <div class="post-card__body">
      <div class="post-card__author">
        <div class="avatar"
             style="width:44px;height:44px;font-size:14px;background:radial-gradient(circle at 35% 35%,${post.color}ee,${post.color}44);">
          ${post.initials || post.author.slice(0,2).toUpperCase()}
        </div>
        <div class="post-card__author-meta">
          <div class="post-card__author-top">
            <span class="post-card__name">${post.author}</span>
            <span class="post-card__badge"
                  style="background:${post.color}22;color:${post.color};border-color:${post.color}44;">
              C-${post.cohort}
            </span>
            <span class="post-card__badge"
                  style="background:${tag.badgeBg};color:${tag.badgeColor};border-color:${tag.badgeBorder};">
              ${tag.label}
            </span>
            <span class="post-card__time">${timeAgo}</span>
          </div>
          <div class="post-card__role">${post.role || ''}</div>
        </div>
      </div>
      <p class="post-card__content">${post.content}</p>
      <div class="post-card__actions">
        <button
          class="action-btn ${isWarmed ? 'action-btn--warmed' : ''}"
          id="warm-${post.id}"
          onclick="toggleWarm(${post.id}, ${warmth})"
        >
          🤍 <span id="warm-count-${post.id}">${isWarmed ? warmth + 1 : warmth}</span>
        </button>
        <button class="action-btn">Reply</button>
        <button class="share-btn">Share ↗</button>
      </div>
    </div>
  `;

  return card;
}


/* ============================================================
   SECTION T: FEED INTERACTIONS
   ============================================================ */

function setFilter(tabEl, type) {
  /* Update active tab */
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('filter-tab--active'));
  tabEl.classList.add('filter-tab--active');

  activeFilter = type;
  renderPosts();
}

function toggleWarm(postId, baseCount) {
  const wasWarmed = warmedPosts.has(postId);

  if (wasWarmed) {
    warmedPosts.delete(postId);
  } else {
    warmedPosts.add(postId);
  }

  const isNowWarmed = warmedPosts.has(postId);

  /* Update button */
  const btn     = document.getElementById(`warm-${postId}`);
  const countEl = document.getElementById(`warm-count-${postId}`);

  if (btn)     btn.classList.toggle('action-btn--warmed', isNowWarmed);
  if (countEl) countEl.textContent = isNowWarmed ? baseCount + 1 : baseCount;
}

function formatTime(timestamp) {
  if (!timestamp) return '';

  const now   = Date.now();
  const then  = new Date(timestamp).getTime();
  const diff  = Math.floor((now - then) / 1000);

  if (diff < 60)                  return 'Just now';
  if (diff < 3600)                return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400)               return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800)              return `${Math.floor(diff / 86400)}d ago`;
  return new Date(timestamp).toLocaleDateString();
}


/* ============================================================
   SECTION U: COMPOSE MODAL
   ============================================================ */

let selectedPostType = 'win';

function openCompose() {
  document.getElementById('modal-overlay').classList.add('open');
  setTimeout(() => {
    const ta = document.getElementById('modal-text');
    if (ta) ta.focus();
  }, 80);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  const ta = document.getElementById('modal-text');
  if (ta) ta.value = '';
}

function closeOnOverlay(event) {
  if (event.target === document.getElementById('modal-overlay')) {
    closeModal();
  }
}

function selectType(btnEl, type) {
  document.querySelectorAll('.modal__type').forEach(b => b.classList.remove('modal__type--active'));
  btnEl.classList.add('modal__type--active');
  selectedPostType = type;
}

async function submitPost() {
  const content = document.getElementById('modal-text').value.trim();
  if (!content) return;

  /* Build post data */
  const postData = {
    content,
    type:       selectedPostType,
    authorName: `${onboardingData.firstName} ${onboardingData.lastName}`.trim() || 'Trudy K.',
    initials:   [onboardingData.firstName, onboardingData.lastName]
                  .filter(Boolean).map(n => n[0]).join('') || 'TK',
    cohort:     onboardingData.cohort || '12',
    role:       onboardingData.role   || '',
    color:      '#7A4A2A',
  };

  /* Send to API */
  const newPost = await createPost(postData);

  /* Add to top of feed */
  allPosts.unshift({
    ...newPost,
    author:  postData.authorName,
    warmth:  0,
  });

  /* Close modal */
  closeModal();

  /* Reset filter to all so new post is visible */
  activeFilter = 'all';
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('filter-tab--active'));
  const allTab = document.querySelector('.filter-tab');
  if (allTab) allTab.classList.add('filter-tab--active');

  /* Re-render */
  renderPosts();
}


/* ============================================================
   SECTION V: NAV ICON ACTIVE STATE
   ============================================================ */

document.querySelectorAll('.nav-icon[data-label]').forEach(icon => {
  icon.addEventListener('click', () => {
    document.querySelectorAll('.nav-icon').forEach(n => n.classList.remove('active'));
    icon.classList.add('active');
  });
});


/* ============================================================
   SECTION W: INITIALISE
   Run everything on page load.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  /* Build dynamic onboarding elements */
  buildCohortGrid();
  buildSkillPills();

  /* Set initial left panel content */
  updateLeftPanel(1);
});