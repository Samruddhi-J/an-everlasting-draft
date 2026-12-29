    // Public journal entries.
    // Add new entries at the top of this array.

    
const entries = [
  {
    id: "the-year-i-decided-to-remember",
    date: "2027-01-01",
    category: "Personal Reflections",
    title: "The year I decided to remember",
    excerpt: "Some beginnings don't need a grand announcement. Sometimes, all they need is a blank page.",
    content: "This is where your first journal entry will go.",
    published: true
  },
  {
    id: "an-unfinished-list-of-dreams",
    date: "2027-01-05",
    category: "Curiosity",
    title: "An unfinished list of dreams",
    excerpt: "Astronomy, computer science, writing, entrepreneurship... where do I even begin?",
    content: "Write your reflections here.",
    published: false
  }
];

    const entriesContainer = document.getElementById("entries");

    function formatDate(dateString) {
      return new Date(dateString + "T12:00:00")
        .toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "long",
          year: "numeric"
        });
    }

    
function renderEntries() {
  // Display only published entries.
  const publishedEntries = entries
    .filter(entry => entry.published === true)
    .sort((a, b) => b.date.localeCompare(a.date));

  // Handle an empty journal.
  if (publishedEntries.length === 0) {
    entriesContainer.textContent =
      "No entries have been published yet. Check back soon!";
    return;
  }

  // Generate the journal entries.
  entriesContainer.replaceChildren();

  publishedEntries.forEach(entry => {
    const article = document.createElement("article");
    article.className = "entry";

    const date = document.createElement("p");
    date.className = "entry-date";
    date.textContent =
      `${formatDate(entry.date)} · ${entry.category}`;

    const title = document.createElement("h3");
    title.textContent = entry.title;

    const excerpt = document.createElement("p");
    excerpt.textContent = entry.excerpt;

    const readButton = document.createElement("button");
    readButton.className = "read-more";
    readButton.textContent = "Read entry →";

    readButton.addEventListener("click", () => {
    openEntry(entry.id);
});

    article.append(date, title, excerpt, readButton);
    entriesContainer.appendChild(article);
  });
}

function openEntry(entryId) {
  const entry = entries.find(
    item => item.id === entryId && item.published === true
  );

  if (!entry) return;

  entriesContainer.hidden = true;
  document.getElementById("articleView").hidden = false;

  document.getElementById("articleDate").textContent =
    `${formatDate(entry.date)} · ${entry.category}`;

  document.getElementById("articleTitle").textContent =
    entry.title;

  document.getElementById("articleContent").textContent =
    entry.content;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeEntry() {
  document.getElementById("articleView").hidden = true;
  entriesContainer.hidden = false;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("backToJournal").addEventListener(
  "click",
  closeEntry
);

    const toggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("sj-theme");

    if (savedTheme) {
      document.documentElement.dataset.theme = savedTheme;
    }

    function updateThemeButton() {
      const dark =
        document.documentElement.dataset.theme === "dark";

      toggle.textContent = dark ? "☀" : "☾";
      toggle.setAttribute(
        "aria-label",
        dark ? "Switch to light theme" : "Switch to dark theme"
      );
    }

    toggle.addEventListener("click", () => {
      const current =
        document.documentElement.dataset.theme;

      const next = current === "dark" ? "light" : "dark";

      document.documentElement.dataset.theme = next;
      localStorage.setItem("sj-theme", next);
      updateThemeButton();
    });

    updateThemeButton();
    renderEntries();
