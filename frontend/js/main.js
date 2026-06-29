// ============================================
// Mobile nav toggle
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ============================================
// Footer year
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// Fallback data (used if the API is unreachable,
// so the site never looks broken to a visitor)
// ============================================
const FALLBACK_PROJECTS = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured online store with product catalog, cart, and checkout flow. Built with the MERN stack.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    imageUrl: '',
    githubUrl: '#',
    liveUrl: '',
  },
  {
    title: 'Task Management App',
    description:
      'A Kanban-style task board with drag-and-drop and real-time updates via WebSockets.',
    techStack: ['React', 'Express', 'Socket.io', 'PostgreSQL'],
    imageUrl: '',
    githubUrl: '#',
    liveUrl: '',
  },
];

const FALLBACK_SKILLS = [
  { name: 'JavaScript', category: 'Frontend', proficiency: 90 },
  { name: 'React.js', category: 'Frontend', proficiency: 85 },
  { name: 'Node.js', category: 'Backend', proficiency: 85 },
  { name: 'Express.js', category: 'Backend', proficiency: 85 },
  { name: 'MongoDB', category: 'Database', proficiency: 80 },
  { name: 'Git & GitHub', category: 'Tools', proficiency: 90 },
];

// ============================================
// Fetch + render projects
// ============================================
async function loadProjects() {
  const container = document.getElementById('projectsContainer');
  try {
    const res = await fetch(`${API_BASE_URL}/projects`);
    if (!res.ok) throw new Error('Failed to fetch projects');
    const json = await res.json();
    renderProjects(json.data && json.data.length ? json.data : FALLBACK_PROJECTS);
  } catch (err) {
    console.warn('Using fallback projects:', err.message);
    renderProjects(FALLBACK_PROJECTS);
  }
}

function renderProjects(projects) {
  const container = document.getElementById('projectsContainer');
  if (!projects.length) {
    container.innerHTML = '<div class="empty-state">No projects yet. Check back soon.</div>';
    return;
  }

  container.innerHTML = projects
    .map((p) => {
      const tech = (p.techStack || [])
        .map((t) => `<span class="tech-pill">${escapeHTML(t)}</span>`)
        .join('');
      const imageBlock = p.imageUrl
        ? `<div class="project-image"><img src="${escapeHTML(p.imageUrl)}" alt="${escapeHTML(p.title)} screenshot" loading="lazy" /></div>`
        : '';
      const liveLink = p.liveUrl ? `<a href="${escapeHTML(p.liveUrl)}" target="_blank" rel="noopener">Live Demo</a>` : '';
      const githubLink = p.githubUrl ? `<a href="${escapeHTML(p.githubUrl)}" target="_blank" rel="noopener">Source Code</a>` : '';

      return `
        <article class="project-card">
          ${imageBlock}
          <div class="project-body">
            <h3 class="project-title">${escapeHTML(p.title)}</h3>
            <p class="project-desc">${escapeHTML(p.description)}</p>
            <div class="project-tech">${tech}</div>
            <div class="project-links">${githubLink}${liveLink}</div>
          </div>
        </article>
      `;
    })
    .join('');
}

// ============================================
// Fetch + render skills (grouped by category)
// ============================================
async function loadSkills() {
  try {
    const res = await fetch(`${API_BASE_URL}/skills`);
    if (!res.ok) throw new Error('Failed to fetch skills');
    const json = await res.json();
    renderSkills(json.data && json.data.length ? json.data : FALLBACK_SKILLS);
  } catch (err) {
    console.warn('Using fallback skills:', err.message);
    renderSkills(FALLBACK_SKILLS);
  }
}

function renderSkills(skills) {
  const container = document.getElementById('skillsContainer');
  const grouped = skills.reduce((acc, s) => {
    const cat = s.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(s);
    return acc;
  }, {});

  container.innerHTML = Object.entries(grouped)
    .map(([category, items]) => {
      const itemsHTML = items
        .map(
          (s) => `
        <div class="skill-item">
          <div class="skill-name"><span>${escapeHTML(s.name)}</span><span>${s.proficiency}%</span></div>
          <div class="skill-bar-track">
            <div class="skill-bar-fill" style="width: ${s.proficiency}%"></div>
          </div>
        </div>
      `
        )
        .join('');
      return `
        <div class="skill-category">
          <h3>${escapeHTML(category)}</h3>
          ${itemsHTML}
        </div>
      `;
    })
    .join('');

  // Also populate the short tag list in the About section
  const aboutList = document.getElementById('aboutSkillsList');
  if (aboutList) {
    const topSkills = skills.slice(0, 8);
    aboutList.innerHTML = topSkills.map((s) => `<li>${escapeHTML(s.name)}</li>`).join('');
  }
}

// ============================================
// Contact form submission
// ============================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  const data = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    subject: document.getElementById('subject').value.trim(),
    message: document.getElementById('message').value.trim(),
  };

  if (!data.name || !data.email || !data.message) {
    formStatus.textContent = 'Please fill in all required fields.';
    formStatus.classList.add('error');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';

  try {
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();

    if (res.ok && json.success) {
      formStatus.textContent = 'Message sent! I\u2019ll get back to you soon.';
      formStatus.classList.add('success');
      contactForm.reset();
    } else {
      throw new Error(json.message || 'Something went wrong');
    }
  } catch (err) {
    formStatus.textContent = `Couldn\u2019t send message: ${err.message}`;
    formStatus.classList.add('error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
  }
});

// ============================================
// Utility: escape HTML to prevent injection from
// stored data being rendered back into the DOM
// ============================================
function escapeHTML(str) {
  if (str === undefined || str === null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ============================================
// Init
// ============================================
loadProjects();
loadSkills();
