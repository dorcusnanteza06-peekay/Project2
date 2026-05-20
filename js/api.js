/* ============================================================
   CodeQueen Sisterhood — api.js
   All API communication lives here.
   Base URL can be changed to match our backend.
   ============================================================ */

const API_BASE = 'http://localhost:3000/api';


/* ============================================================
   getPosts()
   Fetches all posts from the backend.
   Returns: Array of post objects.

   Expected response shape from backend:
   [
     {
       id: 1,
       author: 'Naledi Ssemwogerere',
       cohort: '01',
       role: 'Frontend Developer · Gheeni',
       color: '#C9A84C',
       type: 'win',
       content: 'Post content here.',
       timestamp: '2025-06-01T10:00:00Z'
     },
     ...
   ]
============================================================ */

async function getPosts() {
  try {
    const response = await fetch(`${API_BASE}/posts`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`getPosts failed: ${response.status}`);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.warn('getPosts: API unavailable. Using fallback data.', error.message);

    /* Fallback data — shown when backend is not running.
       Remove this block once our backend is connected. */
    return [
      {
        id:        1,
        author:    'Zawadi Mutumba',
        initials:  'ZM',
        cohort:    '02',
        role:      'Founder & CEO · Safi Technologies',
        color:     '#8B3A5A',
        type:      'win',
        content:   'Launched my startup this week. 18 months of building in silence, failing privately, growing quietly. To every sister still in the building phase — your launch day is coming.',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id:        2,
        author:    'Naledi Ssemwogerere',
        initials:  'NS',
        cohort:    '01',
        role:      'Senior Data Scientist · Google',
        color:     '#C9A84C',
        type:      'opportunity',
        content:   'Andela is hiring Frontend Engineers — fully remote, competitive pay. Deadline June 30. Sisters with 2+ years React, this one is for you. I know someone on the hiring team.',
        timestamp: new Date(Date.now() - 14400000).toISOString(),
      },
      {
        id:        3,
        author:    'Amara Otieno',
        initials:  'AO',
        cohort:    '03',
        role:      'Frontend Engineer · Andela',
        color:     '#C4622D',
        type:      'reflection',
        content:   'How do you handle being the only woman in a technical meeting? Three years in and some days it still lands hard. What is your strategy, sisters?',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id:        4,
        author:    'Zuri Nakabuye',
        initials:  'ZN',
        cohort:    '05',
        role:      'UX Lead · MTN Uganda',
        color:     '#4A7C6F',
        type:      'resource',
        content:   'Added a complete Figma component library to the Vault — built specifically for African fintech products. 120+ components, light and dark mode. Free for every CodeQueen sister.',
        timestamp: new Date(Date.now() - 172800000).toISOString(),
      },
      {
        id:        5,
        author:    'Tendo Akello',
        initials:  'TA',
        cohort:    '07',
        role:      'Software Engineer · Huawei',
        color:     '#6B4090',
        type:      'win',
        content:   'Got the Google Africa Developer Scholarship. Applied three times. Third time was the one. Never stop submitting, sisters. They are not rejecting you — they are preparing you.',
        timestamp: new Date(Date.now() - 259200000).toISOString(),
      },
      {
        id:        6,
        author:    'Imani Awori',
        initials:  'IA',
        cohort:    '09',
        role:      'Product Manager · Safaricom',
        color:     '#8B4A2A',
        type:      'resource',
        content:   'Uploaded my full product spec template to the Vault — the exact format I used at Safaricom to get three features approved in one quarter.',
        timestamp: new Date(Date.now() - 432000000).toISOString(),
      },
    ];
  }
}


/* ============================================================
   createPost(data)
   Sends a new post to the backend.

   Expects:
   {
     content: string,
     type: 'win' | 'opportunity' | 'reflection' | 'resource',
     authorId: number (or from session/token)
   }

   Returns: The created post object.
============================================================ */

async function createPost(data) {
  try {
    const response = await fetch(`${API_BASE}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`createPost failed: ${response.status}`);
    }

    const created = await response.json();
    return created;

  } catch (error) {
    console.warn('createPost: API unavailable. Returning local object.', error.message);

    /* Fallback — return a local post object so the UI still updates */
    return {
      id:        Date.now(),
      author:    data.authorName   || 'You',
      initials:  data.initials     || 'Q',
      cohort:    data.cohort       || '—',
      role:      data.role         || '',
      color:     data.color        || '#7A4A2A',
      type:      data.type         || 'reflection',
      content:   data.content,
      timestamp: new Date().toISOString(),
    };
  }
}


/* ============================================================
   createUser(data)
   Sends completed onboarding data to create a new user account.

   Expects: the full onboardingData object:
   {
     firstName, lastName, email, password,
     location, cohort, skills, mentoring, role, bio
   }

   Returns: The created user object (with id, token, etc.)
============================================================ */

async function createUser(data) {
  try {
    const response = await fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`createUser failed: ${response.status}`);
    }

    const user = await response.json();
    return user;

  } catch (error) {
    console.warn('createUser: API unavailable. Continuing without backend.', error.message);

    /* Fallback — return a mock user so UI can proceed */
    return {
      id:        Date.now(),
      firstName: data.firstName,
      lastName:  data.lastName,
      email:     data.email,
      cohort:    data.cohort,
      role:      data.role,
      bio:       data.bio,
      skills:    data.skills,
      mentoring: data.mentoring,
    };
  }
}