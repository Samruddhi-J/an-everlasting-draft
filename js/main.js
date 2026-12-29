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
      const sorted = [...entries].sort(
        (a, b) => b.date.localeCompare(a.date)
      );

      entriesContainer.innerHTML = sorted.map((entry, index) => `
        <article class="entry">
          <p class="entry-date">
            ${formatDate(entry.date)} · ${entry.category}
          </p>

          <h3>${entry.title}</h3>

          <p>${entry.excerpt}</p>

          <a class="read-more" href="#"
             onclick="openEntry(${index}); return false;">
            Read entry →
          </a>
        </article>
      `).join("");
    }

    function openEntry(index) {
      const sorted = [...entries].sort(
        (a, b) => b.date.localeCompare(a.date)
      );

      const entry = sorted[index];

      alert(entry.title + "\n\n" + entry.content);
    }

    // Theme toggle with saved preference.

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
