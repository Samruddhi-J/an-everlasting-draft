const entries = [
  {
    id: "the-year-i-decided-to-remember",
    date: "2027-01-01",
    category: "Personal Reflections",
    title: "The year I decided to remember",
    excerpt: "Some beginnings don't need a grand announcement. Sometimes, all they need is a blank page.",
    content: `
  <p>
    Some beginnings don't need a grand announcement.
    Sometimes, all they need is a blank page.
  </p>

  <h2>A new beginning</h2>

  <p>
    This is the beginning of a journey filled with
    <strong>curiosity, discoveries and possibilities.</strong>
  </p>

  <blockquote>
    Somewhere between who I was and who I'll become.
  </blockquote>

  <p>
    And perhaps that's what makes this year special.
  </p>
`,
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

let selectedCategory = "All";

    const entriesContainer = document.getElementById("entries");
    const toggle = document.getElementById("themeToggle");
    const siteTitle = document.title;

    function formatDate(dateString) {
      return new Date(dateString + "T12:00:00")
        .toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "long",
          year: "numeric"
        });
    }

function getReadingTime(content) {
  const text = content.replace(/<[^>]*>/g, " ");
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
}

function sanitizeArticleHTML(html) {
  const parsed = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  const allowedTags = new Set([
    "p", "h2", "h3", "h4",
    "strong", "b", "em", "i",
    "blockquote",
    "ul", "ol", "li",
    "a", "br", "hr",
    "code", "pre", "div", "span"
  ]);

  const blockedTags = new Set([
    "script", "style", "iframe",
    "object", "embed", "svg", "math",
    "template", "form", "input",
    "button", "textarea", "select",
    "video", "audio", "source"
  ]);

  function cleanNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return document.createTextNode(node.textContent);
    }

    if (node.nodeType !== Node.ELEMENT_NODE) {
      return document.createDocumentFragment();
    }

    const tag = node.tagName.toLowerCase();

    if (blockedTags.has(tag)) {
      return document.createDocumentFragment();
    }

    if (!allowedTags.has(tag)) {
      const fragment = document.createDocumentFragment();

      node.childNodes.forEach(child => {
        fragment.appendChild(cleanNode(child));
      });

      return fragment;
    }

    const element = document.createElement(tag);

    if (tag === "a" && node.hasAttribute("href")) {
      try {
        const url = new URL(
          node.getAttribute("href"),
          window.location.href
        );

      if (url.username || url.password) {
      return element;
    }

        if (url.protocol === "http:" || url.protocol === "https:") {
          element.href = url.href;
          element.target = "_blank";
          element.rel = "noopener noreferrer";
        }
      } catch {
        // Invalid URLs are ignored.
      }
    }

    node.childNodes.forEach(child => {
      element.appendChild(cleanNode(child));
    });

    return element;
  }

  const fragment = document.createDocumentFragment();

  parsed.body.childNodes.forEach(node => {
    fragment.appendChild(cleanNode(node));
  });

  return fragment;
}

function renderCategoryFilters() {
  const filtersContainer =
    document.getElementById("categoryFilters");

  const publishedEntries = entries
    .filter(entry => entry.published === true);

  const categories = [
    "All",
    ...new Set(publishedEntries.map(entry => entry.category))
  ];

  filtersContainer.replaceChildren();

  categories.forEach(category => {
    const button = document.createElement("button");
    button.className = "category-filter";
    button.textContent = category;
    button.type = "button";

    if (category === selectedCategory) {
      button.setAttribute("aria-pressed", "true");
    } else {
      button.setAttribute("aria-pressed", "false");
    }

    button.addEventListener("click", () => {
      selectedCategory = category;
      renderCategoryFilters();
      renderEntries();
    });

    filtersContainer.appendChild(button);
  });
}

function renderEntries() {
  const publishedEntries = entries
    .filter(entry => entry.published === true)
    .filter(entry =>
      selectedCategory === "All" ||
      entry.category === selectedCategory
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  entriesContainer.replaceChildren();

  if (publishedEntries.length === 0) {
    entriesContainer.textContent =
      "No entries have been published yet. Check back soon!";
    return;
  }

  publishedEntries.forEach(entry => {
    const article = document.createElement("article");
    article.className = "entry";

    const date = document.createElement("p");
    date.className = "entry-date";

    const time = document.createElement("time");
    time.dateTime = entry.date;
    time.textContent = formatDate(entry.date);
    date.append(time, ` · ${entry.category}`);

    const title = document.createElement("h3");
    title.textContent = entry.title;

    const excerpt = document.createElement("p");
    excerpt.textContent = entry.excerpt;

    const readingTime = document.createElement("p");
    readingTime.className = "entry-date";
    readingTime.textContent = getReadingTime(entry.content);

    const readButton = document.createElement("a");
    readButton.className = "read-more";
    readButton.href = `#article/${encodeURIComponent(entry.id)}`;
    readButton.textContent = "Read entry →";
    readButton.addEventListener("click", event => {
      event.preventDefault();
      openEntry(entry.id);
    });

    article.append(date, title, excerpt, readingTime, readButton);
    entriesContainer.appendChild(article);
  });
}

function getPublishedEntries() {
  return entries
    .filter(entry => entry.published === true)
    .sort((a, b) => b.date.localeCompare(a.date));
}

function openEntry(entryId, addHistory = true) {
  const publishedEntries = getPublishedEntries();

  const index = publishedEntries.findIndex(
    entry => entry.id === entryId
  );

  if (index === -1) {
    closeEntry(false);
    return;
  }

  const entry = publishedEntries[index];
  document.title = `${entry.title} | An Everlasting Draft`;

  if (addHistory) {
    history.pushState(
      null,
      "",
      `#article/${encodeURIComponent(entry.id)}`
    );
  }

  entriesContainer.hidden = true;

  const articleView = document.getElementById("articleView");
  articleView.hidden = false;

  document.getElementById("articleDate").textContent =
    `${formatDate(entry.date)} · ${entry.category}`;

  document.getElementById("articleTitle").textContent =
    entry.title;

  document.getElementById("articleContent").replaceChildren(
    sanitizeArticleHTML(entry.content)
  );

const previousButton =
  document.getElementById("previousArticle");

const nextButton =
  document.getElementById("nextArticle");

previousButton.disabled =
  index === publishedEntries.length - 1;

nextButton.disabled = index === 0;

previousButton.onclick = () => {
  if (index < publishedEntries.length - 1) {
    openEntry(publishedEntries[index + 1].id);
  }
};

nextButton.onclick = () => {
  if (index > 0) {
    openEntry(publishedEntries[index - 1].id);
  }
};
}

function closeEntry(addHistory = true) {
  if (addHistory && location.hash.startsWith("#article/")) {
    history.replaceState(
      null,
      "",
      location.pathname + location.search
    );
  document.title = siteTitle;
  }

  document.getElementById("articleView").hidden = true;
  entriesContainer.hidden = false;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleRoute() {
  const hash = location.hash;

  if (hash.startsWith("#article/")) {
    let articleId;

    try {
      articleId = decodeURIComponent(
        hash.slice("#article/".length)
      );
    } catch {
      closeEntry(false);
      return;
    }

    openEntry(articleId, false);
  } else {
    closeEntry(false);
  }
}

window.addEventListener("popstate", handleRoute);
window.addEventListener("hashchange", handleRoute);

document.getElementById("backToJournal").addEventListener("click", () => {
  closeEntry();
});

const savedTheme = localStorage.getItem("sj-theme");

if (savedTheme === "dark" || savedTheme === "light") {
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
    renderCategoryFilters()
    renderEntries();
    handleRoute();
