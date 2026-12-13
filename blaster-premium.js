const search = document.querySelector("#card-search");
const cards = Array.from(document.querySelectorAll(".p-card"));
let selectedZone = "main";

function renderCards() {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  let total = 0;
  for (const card of cards) {
    const matches = card.dataset.zone === selectedZone && card.textContent.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) {
      shown += 1;
      total += Number(card.querySelector(".p-card-image span").textContent.slice(1));
    }
  }
  document.querySelector("#card-result").textContent = `${shown} รายการ · ${total} ใบ`;
  for (const button of document.querySelectorAll("[data-zone].p-tab, .p-tabs button")) {
    button.setAttribute("aria-pressed", String(button.dataset.zone === selectedZone));
  }
}

for (const button of document.querySelectorAll(".p-tabs button")) {
  button.addEventListener("click", () => {
    selectedZone = button.dataset.zone;
    renderCards();
  });
}
search.addEventListener("input", renderCards);
renderCards();
