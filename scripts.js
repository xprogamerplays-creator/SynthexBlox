// Add or edit cards in this list. Keep scripts intended for Roblox Studio projects you own or are authorized to edit.
const scripts = [
  {
    id: "leaderstats",
    title: "Simple Leaderstats",
    category: "Gameplay",
    version: "v1.0",
    description: "Creates a basic Coins stat for each player. Place this Script inside ServerScriptService in your own Roblox experience.",
    tags: ["leaderboard", "coins", "beginner"],
    code: `game.Players.PlayerAdded:Connect(function(player)\n    local leaderstats = Instance.new("Folder")\n    leaderstats.Name = "leaderstats"\n    leaderstats.Parent = player\n\n    local coins = Instance.new("IntValue")\n    coins.Name = "Coins"\n    coins.Value = 0\n    coins.Parent = leaderstats\nend)`,
    tip: "Use this in a Roblox Studio experience you own. For saved currency, connect it to a properly configured DataStore."
  },
  {
    id: "welcome-ui",
    title: "Welcome Message UI",
    category: "UI",
    version: "v1.0",
    description: "Displays a friendly welcome message when a player joins. Add as a LocalScript under StarterPlayerScripts.",
    tags: ["gui", "welcome", "beginner"],
    code: `local Players = game:GetService("Players")\nlocal player = Players.LocalPlayer\n\nplayer.CharacterAdded:Connect(function()\n    print("Welcome to the game, " .. player.Name .. "!")\nend)`,
    tip: "This starter example prints to the client output. You can replace the print with your own ScreenGui."
  },
  {
    id: "part-touch",
    title: "Part Touch Detector",
    category: "Utilities",
    version: "v1.0",
    description: "Detects when a character touches a part in your own place. Put this Script inside the part.",
    tags: ["events", "parts", "beginner"],
    code: `local part = script.Parent\n\npart.Touched:Connect(function(hit)\n    local character = hit.Parent\n    local humanoid = character:FindFirstChildOfClass("Humanoid")\n\n    if humanoid then\n        print(character.Name .. " touched the part!")\n    end\nend)`,
    tip: "For gameplay that changes player data, validate and handle the action on the server."
  }
];

const grid = document.getElementById("script-grid");
const search = document.getElementById("search");
const filters = document.getElementById("filters");
const count = document.getElementById("result-count");
const empty = document.getElementById("empty-state");
const modal = document.getElementById("modal");
let activeCategory = "All";
let activeScript = null;

function render() {
  const query = search.value.trim().toLowerCase();
  const shown = scripts.filter(item => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const haystack = [item.title, item.description, item.category, ...item.tags].join(" ").toLowerCase();
    return matchesCategory && haystack.includes(query);
  });
  count.textContent = String(shown.length).padStart(2, "0");
  empty.hidden = shown.length !== 0;
  grid.innerHTML = shown.map(item => `
    <article class="script-card">
      <div class="card-top"><span class="tag">${escapeHTML(item.category)}</span><span class="version">${escapeHTML(item.version)}</span></div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <div class="card-bottom"><span class="card-meta">${item.tags.length} TAGS</span><button class="view-button" data-open="${escapeHTML(item.id)}">View script ↗</button></div>
    </article>`).join("");
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function openScript(id) {
  activeScript = scripts.find(item => item.id === id);
  if (!activeScript) return;
  document.getElementById("modal-category").textContent = activeScript.category.toUpperCase() + " / SCRIPT DETAILS";
  document.getElementById("modal-title").textContent = activeScript.title;
  document.getElementById("modal-description").textContent = activeScript.description;
  document.getElementById("modal-code").textContent = activeScript.code;
  document.getElementById("modal-tip").textContent = activeScript.tip;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }
search.addEventListener("input", render);
filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  filters.querySelectorAll("button").forEach(item => item.classList.toggle("active", item === button));
  render();
});
grid.addEventListener("click", event => {
  const button = event.target.closest("button[data-open]");
  if (button) openScript(button.dataset.open);
});
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
document.getElementById("copy-code").addEventListener("click", async () => {
  if (!activeScript) return;
  const button = document.getElementById("copy-code");
  try {
    await navigator.clipboard.writeText(activeScript.code);
    button.textContent = "Copied ✓";
    setTimeout(() => button.textContent = "Copy code ↗", 1500);
  } catch {
    button.textContent = "Select code to copy";
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
render();
