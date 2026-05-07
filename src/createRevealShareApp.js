import Reveal from "reveal.js";
import Notes from "reveal.js/plugin/notes/notes.esm.js";
import Highlight from "reveal.js/plugin/highlight/highlight.esm.js";
import "reveal.js/dist/reveal.css";
import "reveal.js/plugin/highlight/monokai.css";
import "./theme.css";
import { defineDeck } from "./defineDeck.js";

const defaultRevealOptions = {
  hash: true,
  controls: false,
  progress: false,
  center: false,
  width: 1400,
  height: 900,
  margin: 0,
  transition: "slide",
  backgroundTransition: "fade",
  plugins: [Notes, Highlight],
};

const pad = (value) => String(value).padStart(2, "0");
const isLink = (value) => value && typeof value === "object" && "href" in value;

function $(selector, documentRef) {
  const element = documentRef.querySelector(selector);
  if (!element) {
    throw new Error(`Missing required deck shell element: ${selector}`);
  }
  return element;
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderList(items = []) {
  return `<div class="chips">${items.map((item) => renderInline(item, "chip")).join("")}</div>`;
}

function renderInline(value, className = "") {
  if (isLink(value)) {
    const attrs = value.external === false ? "" : ' target="_blank" rel="noreferrer"';
    return `<a class="${className}" href="${escapeHtml(value.href)}"${attrs}>${escapeHtml(value.label || value.href)}</a>`;
  }
  return `<span class="${className}">${escapeHtml(value)}</span>`;
}

function renderText(value) {
  if (Array.isArray(value)) {
    return value.map((item) => (isLink(item) ? renderInline(item, "text-link") : escapeHtml(item))).join("");
  }
  if (isLink(value)) {
    return renderInline(value, "text-link");
  }
  return escapeHtml(value);
}

const slideRenderers = {
  hero(slide) {
    return `
      <div class="slide-inner hero-slide">
        <p class="kicker">${escapeHtml(slide.kicker)}</p>
        <h2 class="title">${escapeHtml(slide.title)}</h2>
        <p class="lead hero-lead">${renderText(slide.lead)}</p>
        <div class="hero-meta">
          ${(slide.meta || []).map((item) => renderInline(item)).join("")}
        </div>
      </div>
    `;
  },
  section(slide) {
    return `
      <div class="slide-inner section-slide">
        <p class="kicker">${escapeHtml(slide.kicker)}</p>
        <h2 class="title">${escapeHtml(slide.title)}</h2>
        <p class="lead">${renderText(slide.lead)}</p>
      </div>
    `;
  },
  cards(slide) {
    return `
      <div class="slide-inner">
        <p class="kicker">${escapeHtml(slide.kicker)}</p>
        <h2 class="slide-title">${escapeHtml(slide.title)}</h2>
        <p class="lead">${renderText(slide.lead)}</p>
        <div class="three-col">
          ${(slide.cards || [])
            .map(
              (card) => `
                <article class="card accent-${escapeHtml(card.accent || "blue")}">
                  <h3>${escapeHtml(card.title)}</h3>
                  <p>${renderText(card.body)}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>
    `;
  },
  steps(slide) {
    return `
      <div class="slide-inner">
        <p class="kicker">${escapeHtml(slide.kicker)}</p>
        <h2 class="slide-title">${escapeHtml(slide.title)}</h2>
        <p class="lead">${renderText(slide.lead)}</p>
        <div class="step-stack">
          ${(slide.steps || [])
            .map((step, index) => {
              const className = index === 0 ? "step-panel base" : "step-panel fragment fade-in-then-out";
              return `
                <article class="${className}">
                  <span class="label">${escapeHtml(step.label || `Step ${pad(index + 1)}`)}</span>
                  <h3>${escapeHtml(step.title)}</h3>
                  <p>${renderText(step.body)}</p>
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  },
  timeline(slide) {
    return `
      <div class="slide-inner">
        <p class="kicker">${escapeHtml(slide.kicker)}</p>
        <h2 class="slide-title">${escapeHtml(slide.title)}</h2>
        <p class="lead">${renderText(slide.lead)}</p>
        <div class="panel timeline">
          ${(slide.items || [])
            .map(
              (item) => `
                <div class="timeline-row">
                  <span class="time">${escapeHtml(item.time)}</span>
                  <div>
                    <strong>${escapeHtml(item.title)}</strong>
                    <p>${renderText(item.body)}</p>
                  </div>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>
    `;
  },
  table(slide) {
    return `
      <div class="slide-inner">
        <p class="kicker">${escapeHtml(slide.kicker)}</p>
        <h2 class="slide-title">${escapeHtml(slide.title)}</h2>
        <p class="lead">${renderText(slide.lead)}</p>
        <table class="material-table">
          <thead>
            <tr>${(slide.columns || []).map((column) => `<th>${escapeHtml(column)}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${(slide.rows || [])
              .map((row) => `<tr>${row.map((cell) => `<td>${renderText(cell)}</td>`).join("")}</tr>`)
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  },
  diagram(slide) {
    return `
      <div class="slide-inner">
        <p class="kicker">${escapeHtml(slide.kicker)}</p>
        <h2 class="slide-title">${escapeHtml(slide.title)}</h2>
        <p class="lead">${renderText(slide.lead)}</p>
        <div class="two-col">
          <div class="diagram">
            ${(slide.nodes || [])
              .map(
                (node) => `
                  <div class="node">
                    <strong>${escapeHtml(node.title)}</strong>
                    <span>${renderText(node.body)}</span>
                  </div>
                `,
              )
              .join("")}
          </div>
          <div class="note">
            <span class="label">speaker hint</span>
            <p>这一页适合讲“为什么按这个顺序做”。把细节放进演讲者备注，把屏幕留给路径和关键词。</p>
          </div>
        </div>
      </div>
    `;
  },
  quote(slide) {
    return `
      <div class="slide-inner">
        <p class="kicker">${escapeHtml(slide.section)}</p>
        <blockquote class="quote">
          <p>${escapeHtml(slide.title)}</p>
          <footer>${escapeHtml(slide.footer)}</footer>
        </blockquote>
      </div>
    `;
  },
  closing(slide) {
    return `
      <div class="slide-inner closing-slide">
        <p class="kicker">${escapeHtml(slide.kicker)}</p>
        <h2 class="title">${escapeHtml(slide.title)}</h2>
        <p class="lead">${renderText(slide.lead)}</p>
        ${renderList(slide.chips)}
      </div>
    `;
  },
};

function renderSlide(slide, index) {
  const renderer = slideRenderers[slide.type] || slideRenderers.section;
  return `
    <section data-section="${escapeHtml(slide.section || "")}" data-title="${escapeHtml(slide.title || "")}">
      ${renderer(slide, index)}
      ${slide.notes ? `<aside class="notes">${escapeHtml(slide.notes)}</aside>` : ""}
    </section>
  `;
}

function renderNav(slides, documentRef) {
  $("#navList", documentRef).innerHTML = slides
    .map(
      (slide, index) => `
        <button class="nav-item" type="button" data-index="${index}">
          <span class="nav-no">${pad(index + 1)}</span>
          <span>
            <span class="nav-title">${escapeHtml(slide.section || slide.title)}</span>
            <span class="nav-subtitle">${escapeHtml(slide.title)}</span>
          </span>
        </button>
      `,
    )
    .join("");
}

function scrollActiveNavIntoView(activeItem, documentRef) {
  const navList = $("#navList", documentRef);
  if (!activeItem) {
    return;
  }

  const navRect = navList.getBoundingClientRect();
  const itemRect = activeItem.getBoundingClientRect();
  const topOverflow = itemRect.top - navRect.top;
  const bottomOverflow = itemRect.bottom - navRect.bottom;

  if (topOverflow < 0) {
    navList.scrollBy({ top: topOverflow - 8, behavior: "smooth" });
  } else if (bottomOverflow > 0) {
    navList.scrollBy({ top: bottomOverflow + 8, behavior: "smooth" });
  }
}

export async function createRevealShareApp({ deck, documentRef = document, revealOptions = {} } = {}) {
  if (!deck || !Array.isArray(deck.slides)) {
    throw new Error("A valid deck with a slides array is required.");
  }

  const resolvedDeck = defineDeck(deck);
  $("#deckEyebrow", documentRef).textContent = resolvedDeck.meta?.eyebrow || "";
  $("#deckTitle", documentRef).textContent = resolvedDeck.meta?.title || "";
  $("#deckSubtitle", documentRef).textContent = resolvedDeck.meta?.subtitle || "";
  $("#deckOwner", documentRef).textContent = resolvedDeck.meta?.owner || "";
  $("#deckDate", documentRef).textContent = resolvedDeck.meta?.date || "";
  $("#slides", documentRef).innerHTML = resolvedDeck.slides.map(renderSlide).join("");
  renderNav(resolvedDeck.slides, documentRef);

  const reveal = new Reveal({
    ...defaultRevealOptions,
    ...revealOptions,
    plugins: revealOptions.plugins || defaultRevealOptions.plugins,
  });

  function updateChrome(event) {
    const currentSlide =
      documentRef.querySelector(".reveal .slides > section.present") || reveal.getCurrentSlide();
    const sectionIndex = [...documentRef.querySelectorAll(".reveal .slides > section")].indexOf(currentSlide);
    const index = event?.indexh ?? (sectionIndex >= 0 ? sectionIndex : reveal.getIndices().h);
    const total = resolvedDeck.slides.length;
    $("#currentNo", documentRef).textContent = pad(index + 1);
    $("#totalNo", documentRef).textContent = pad(total);
    $("#progressBar", documentRef).style.width = `${((index + 1) / total) * 100}%`;
    documentRef.querySelectorAll(".nav-item").forEach((item, itemIndex) => {
      item.classList.toggle("active", itemIndex === index);
    });
    scrollActiveNavIntoView(documentRef.querySelector(".nav-item.active"), documentRef);
  }

  await reveal.initialize();
  updateChrome();
  window.setTimeout(updateChrome, 80);

  reveal.on("slidechanged", updateChrome);
  documentRef.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      reveal.slide(Number(button.dataset.index));
    });
  });

  return reveal;
}
