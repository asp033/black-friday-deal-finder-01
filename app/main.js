// main.js — state, filtering, sorting and hash routing for Friday Beacon.
// One job: wiring the page together. Rendering lives in views.js,
// deal data and price maths live in data.js.
import { CATEGORIES, CHECKED_AT, CHECKED_NOTE, DEALS, discountPct } from "./data.js";
import { dealCard, dealDetail, emptyState } from "./views.js";

const grid = document.getElementById("deal-grid");
const countEl = document.getElementById("result-count");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("min-discount");
const sortSelect = document.getElementById("sort");
const clearBtn = document.getElementById("clear-filters");

const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2, inflated: 3 };

function fillSelects() {
  for (const cat of CATEGORIES) {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categorySelect.appendChild(opt);
  }
  const stores = [...new Set(DEALS.map((d) => d.store))].sort();
  for (const store of stores) {
    const opt = document.createElement("option");
    opt.value = store;
    opt.textContent = store;
    storeSelect.appendChild(opt);
  }
}

function readState() {
  return {
    q: searchInput.value.trim().toLowerCase(),
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: Number(discountSelect.value),
    sort: sortSelect.value,
  };
}

function applyFilters(list, state) {
  let out = list.filter((d) => {
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (state.q) {
      const hay = `${d.name} ${d.store} ${d.category} ${d.evidence}`.toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  });
  const byDiscount = (a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale;
  const byPrice = (a, b) => a.sale - b.sale;
  const byVerdict = (a, b) =>
    VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a);
  const bySaving = (a, b) => (b.usual - b.sale) - (a.usual - a.sale);
  if (state.sort === "discount") out.sort(byDiscount);
  else if (state.sort === "price") out.sort(byPrice);
  else if (state.sort === "verdict") out.sort(byVerdict);
  else if (state.sort === "saving") out.sort(bySaving);
  return out;
}

function renderList() {
  const state = readState();
  const list = applyFilters(DEALS, state);
  grid.classList.remove("detail-mode");
  document.getElementById("meta-line").innerHTML =
    `<strong id="result-count">${list.length} of ${DEALS.length} deals</strong> · Sorted by biggest discount. Click a deal for the full check, or open it at its store.`;
  grid.innerHTML = list.length ? list.map(dealCard).join("") : emptyState();
  document.title = "Friday Beacon — Black Friday Deal Finder";
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    grid.classList.remove("detail-mode");
    grid.innerHTML = `<p class="empty">That deal is not in this finder. <a href="#/">See all deals</a>.</p>`;
    document.getElementById("meta-line").innerHTML =
      `<strong>Deal not found</strong> · <a href="#/">See all deals</a>.`;
    return;
  }
  grid.classList.add("detail-mode");
  document.getElementById("meta-line").innerHTML =
    `<strong id="result-count">${deal.store} · ${deal.category}</strong> · Deal detail — every price and check for this one deal.`;
  grid.innerHTML = dealDetail(deal);
  document.title = `${deal.name} — Friday Beacon`;
  window.scrollTo(0, 0);
}

function route() {
  const hash = window.location.hash;
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) renderDetail(match[1]);
  else renderList();
}

function clearFilters() {
  searchInput.value = "";
  categorySelect.value = "all";
  storeSelect.value = "all";
  discountSelect.value = "0";
  sortSelect.value = "discount";
  renderList();
}

for (const el of [searchInput, categorySelect, storeSelect, discountSelect, sortSelect]) {
  el.addEventListener("input", renderList);
  el.addEventListener("change", renderList);
}
clearBtn.addEventListener("click", clearFilters);
window.addEventListener("hashchange", route);

document.getElementById("checked-at").textContent = CHECKED_AT;
document.getElementById("checked-note").textContent = CHECKED_NOTE;
document.getElementById("deal-total").textContent = String(DEALS.length);
fillSelects();
route();
