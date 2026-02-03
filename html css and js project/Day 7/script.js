const galleryEl = document.getElementById("gallery");
const spinnerEl = document.getElementById("spinner");
const statsEl = document.getElementById("stats");
const exportBtn = document.getElementById("exportBtn");

// Simulated async JSON fetch (Promise)
function fetchUsers() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "Alice", email: "alice@mail.com", active: true },
        { id: 2, name: "Bob", email: "bob@mail.com", active: false },
        { id: 3, name: "Charlie", email: "charlie@mail.com", active: true },
        { id: 4, name: "Daisy", email: "daisy@mail.com", active: true },
        { id: 5, name: "Evan", email: "evan@mail.com", active: false }
      ]);
    }, 1500);
  });
}

// Render spinner
function showSpinner(show) {
  spinnerEl.classList.toggle("hidden", !show);
}

// Render users async
async function loadUsers() {
  showSpinner(true);

  const users = await fetchUsers(); // async/await

  // map → format data
  const formattedUsers = users.map(user => ({
    ...user,
    displayName: user.name.toUpperCase()
  }));

  // filter → active users
  const activeUsers = formattedUsers.filter(user => user.active);

  // reduce → statistics
  const stats = formattedUsers.reduce(
    (acc, user) => {
      acc.total++;
      user.active ? acc.active++ : acc.inactive++;
      return acc;
    },
    { total: 0, active: 0, inactive: 0 }
  );

  renderStats(stats);
  renderGallery(formattedUsers);

  // Export active JSON
  exportBtn.onclick = () => exportJSON(activeUsers);

  showSpinner(false);
}

// Render cards
function renderGallery(users) {
  galleryEl.innerHTML = "";

  users.forEach(user => {
    const card = document.createElement("div");
    card.className = `card ${user.active ? "active" : "inactive"}`;

    card.innerHTML = `
      <h3>${user.displayName}</h3>
      <p>${user.email}</p>
      <small>Status: ${user.active ? "Active" : "Inactive"}</small>
    `;

    galleryEl.appendChild(card);
  });
}

// Render stats
function renderStats(stats) {
  statsEl.innerHTML = `
    <p>
      Total: ${stats.total} |
      Active: ${stats.active} |
      Inactive: ${stats.inactive}
    </p>
  `;
}

// Export filtered JSON
function exportJSON(data) {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "active-users.json";
  a.click();

  URL.revokeObjectURL(url);
}

// Init
loadUsers();
