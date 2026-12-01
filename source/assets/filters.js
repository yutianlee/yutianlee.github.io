const filters = document.querySelector("[data-filters]");
const buttons = [...filters.querySelectorAll("button[data-area]")];
const notes = [...document.querySelectorAll("[data-note-list] > li")];
const empty = document.querySelector("[data-empty]");
const status = document.querySelector("[data-filter-status]");

function updateNotes() {
  const fromUrl = new URLSearchParams(location.search).get("area");
  const selected = buttons.some(button => button.dataset.area === fromUrl) ? fromUrl : "all";

  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.area === selected));
  }
  let visible = 0;
  for (const note of notes) {
    const show = selected === "all" || note.dataset.area === selected;
    note.hidden = !show;
    if (show) visible += 1;
  }
  empty.hidden = visible !== 0;
  status.textContent = `${visible} ${visible === 1 ? "note" : "notes"} shown`;
}

filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-area]");
  if (!button || button.getAttribute("aria-pressed") === "true") return;
  const url = new URL(location.href);
  if (button.dataset.area === "all") url.searchParams.delete("area");
  else url.searchParams.set("area", button.dataset.area);
  history.pushState(null, "", url);
  updateNotes();
});

window.addEventListener("popstate", updateNotes);
updateNotes();
filters.hidden = false;
