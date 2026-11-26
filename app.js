/* FFXIV Retainer Venture Planner - Offline Static Web App */
const VENTURES_KEY = 'ffxiv-ventures';
const ITEM_GOALS_KEY = 'ffxiv-item-goals';
const GIL_TARGETS_KEY = 'ffxiv-gil-targets';

// Data storage with fallback to empty arrays
function loadVentures() {
  const data = localStorage.getItem(VENTURES_KEY);
  return data ? JSON.parse(data) : [];
}

function saveVentures(ventures) {
  localStorage.setItem(VENTURES_KEY, JSON.stringify(ventures));
}

function loadItemGoals() {
  const data = localStorage.getItem(ITEM_GOALS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveItemGoals(goals) {
  localStorage.setItem(ITEM_GOALS_KEY, JSON.stringify(goals));
}

function loadGilTargets() {
  const data = localStorage.getItem(GIL_TARGETS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveGilTargets(targets) {
  localStorage.setItem(GIL_TARGETS_KEY, JSON.stringify(targets));
}

// Render Ventures
function renderVentures() {
  const list = document.getElementById('ventures-list');
  const ventures = loadVentures();
  list.innerHTML = '';

  if (ventures.length === 0) {
    list.innerHTML = '<p>No active ventures. Add one above!</p>';
    return;
  }

  ventures.forEach((v, i) => {
    const endTime = new Date(v.startTime + v.duration * 60000);
    const remaining = Math.max(0, Math.ceil((v.startTime + v.duration * 60000 - Date.now()) / 60000));
    const elapsed = Math.max(0, Math.floor((Date.now() - v.startTime) / 60000));

    const div = document.createElement('div');
    div.className = 'venture-item';
    div.innerHTML = `
      <div>
        <strong>${v.name}</strong>
        <div>Remaining: ${remaining > 0 ? remaining + ' min' : 'Complete!'}</div>
        <div>Started: ${new Date(v.startTime).toLocaleTimeString()}</div>
      </div>
      <div>
        <small>Elapsed: ${elapsed} min</small>
        <button class="remove-btn" data-index="${i}">Remove</button>
      </div>
    `;
    list.appendChild(div);
  });

  // Attach remove handlers
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      removeVenture(index);
    });
  });
}

// Render Item Goals
function renderItemGoals() {
  const list = document.getElementById('item-goals-list');
  const goals = loadItemGoals();
  list.innerHTML = '';

  if (goals.length === 0) {
    list.innerHTML = '<p>No item goals set. Add some above!</p>';
    return;
  }

  goals.forEach((g, i) => {
    const div = document.createElement('div');
    div.className = 'goal-item';
    div.innerHTML = `
      <span>${g.name} × ${g.quantity}</span>
      <button class="remove-btn" data-index="${i}">Remove</button>
    `;
    list.appendChild(div);
  });

  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      removeItemGoal(index);
    });
  });
}

// Render Gil Targets
function renderGilTargets() {
  const list = document.getElementById('gil-targets-list');
  const targets = loadGilTargets();
  list.innerHTML = '';

  if (targets.length === 0) {
    list.innerHTML = '<p>No gil targets set. Add some above!</p>';
    return;
  }

  targets.forEach((t, i) => {
    const div = document.createElement('div');
    div.className = 'gil-item';
    div.innerHTML = `
      <span>${t.amount.toLocaleString()} gil</span>
      <button class="remove-btn" data-index="${i}">Remove</button>
    `;
    list.appendChild(div);
  });

  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      removeGilTarget(index);
    });
  });
}

// Add Venture
function addVenture(name, duration) {
  const startTime = Date.now();
  const ventures = loadVentures();
  ventures.push({ name, duration, startTime });
  saveVentures(ventures);
  renderVentures();
}

// Remove Venture
function removeVenture(index) {
  const ventures = loadVentures();
  ventures.splice(index, 1);
  saveVentures(ventures);
  renderVentures();
}

// Add Item Goal
function addItemGoal(name, quantity) {
  const goals = loadItemGoals();
  goals.push({ name, quantity });
  saveItemGoals(goals);
  renderItemGoals();
}

// Remove Item Goal
function removeItemGoal(index) {
  const goals = loadItemGoals();
  goals.splice(index, 1);
  saveItemGoals(goals);
  renderItemGoals();
}

// Add Gil Target
function addGilTarget(amount) {
  const targets = loadGilTargets();
  targets.push({ amount });
  saveGilTargets(targets);
  renderGilTargets();
}

// Remove Gil Target
function removeGilTarget(index) {
  const targets = loadGilTargets();
  targets.splice(index, 1);
  saveGilTargets(targets);
  renderGilTargets();
}

// Export data functions for testing
module.exports = {
  loadVentures,
  saveVentures,
  loadItemGoals,
  saveItemGoals,
  loadGilTargets,
  saveGilTargets
};

// Initial render
document.addEventListener('DOMContentLoaded', () => {
  renderVentures();
  renderItemGoals();
  renderGilTargets();

  // Add Venture
  document.getElementById('venture-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('venture-name').value;
    const duration = parseInt(document.getElementById('venture-duration').value);
    addVenture(name, duration);
    e.target.reset();
  });

  // Add Item Goal
  document.getElementById('item-goal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('item-name').value;
    const quantity = parseInt(document.getElementById('item-quantity').value);
    addItemGoal(name, quantity);
    e.target.reset();
  });

  // Add Gil Target
  document.getElementById('gil-target-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseInt(document.getElementById('gil-amount').value);
    addGilTarget(amount);
    e.target.reset();
  });
});