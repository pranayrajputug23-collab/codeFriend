const API = {
  problems: localStorage.getItem('codefriend-problems-api') || 'http://localhost:3000/api/v1/problems',
  contests: localStorage.getItem('codefriend-contests-api') || 'http://localhost:3002/api/v1/contests'
};

function unwrap(payload) {
  return payload?.Data ?? payload?.data ?? payload;
}

async function loadProblems() {
  const status = document.querySelector('#api-status');
  try {
    const response = await fetch(`${API.problems}?limit=5`);
    if (!response.ok) throw new Error(`Problems API returned ${response.status}`);
    const problems = unwrap(await response.json());
    if (!Array.isArray(problems)) throw new Error('Unexpected Problems API response');
    status.textContent = 'PROBLEMS SERVICE CONNECTED';
    document.querySelector('#solved-count').innerHTML = `00 <small>/ ${String(problems.length).padStart(2, '0')}</small>`;
    if (problems[0]) {
      document.querySelector('#featured-title').textContent = problems[0].title || 'Untitled problem';
      document.querySelector('#featured-desc').textContent = (problems[0].description || 'Open this challenge to review its details.').split('\n')[0];
    }
    const rows = document.querySelector('#problem-rows');
    rows.innerHTML = problems.slice(0, 4).map(problem => {
      const difficulty = String(problem.difficulty || 'PRACTICE').toUpperCase();
      return `<div class="problem-row"><span class="problem-row-title">${escapeHTML(problem.title || 'Untitled problem')}</span><span class="problem-row-tag ${difficulty === 'HARD' ? 'hard' : ''}">${escapeHTML(difficulty)}</span><span class="row-arrow">↗</span></div>`;
    }).join('') || '<div class="empty-state">No problems published yet.</div>';
  } catch (error) {
    status.textContent = 'DEMO VIEW · API NOT CONNECTED';
    document.querySelector('#problem-rows').innerHTML = '<div class="empty-state">Connect the Problems service at <code>localhost:3000</code> to load live challenges.</div>';
    document.querySelector('#featured-title').textContent = 'Your next challenge awaits';
    document.querySelector('#featured-desc').textContent = 'Start the Problems service to browse the practice library.';
  }
}

async function loadContests() {
  try {
    const response = await fetch(`${API.contests}?limit=3`);
    if (!response.ok) return;
    const contests = unwrap(await response.json());
    if (!Array.isArray(contests) || !contests[0]) return;
    const contest = contests[0];
    const date = contest.startTime ? new Date(contest.startTime) : null;
    const month = date ? date.toLocaleString('en', { month: 'short' }).toUpperCase() : 'UP';
    const day = date ? String(date.getDate()).padStart(2, '0') : '—';
    const dateLabel = date ? date.toLocaleString('en', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'Schedule to be announced';
    document.querySelector('#contest-content').innerHTML = `<div class="contest-date"><span class="date-month">${month}</span><strong>${day}</strong></div><div class="contest-info"><span class="tag tag-live">UPCOMING CONTEST</span><h3>${escapeHTML(contest.name || 'CodeFriend contest')}</h3><p>${escapeHTML(dateLabel)}</p></div><div class="contest-bottom"><span>Practice, compete, improve</span><a href="#contests">View calendar ↗</a></div>`;
  } catch (_) { /* Keep the designed calendar preview available offline. */ }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

loadProblems();
loadContests();
