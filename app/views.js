// views.js — turns deal data into HTML for the list and detail views.
// One job: rendering. Filtering, sorting and routing live in main.js.
import { CHECKED_AT, VERDICTS, discountPct, money, savedAmount } from "./data.js";

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="badge badge-${deal.verdict}" title="${esc(v.hint)}">${esc(v.label)}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
    </div>
    <h3 class="card-name"><a href="#/deal/${esc(deal.id)}">${esc(deal.name)}</a></h3>
    <div class="prices">
      <span class="sale">${money(deal, deal.sale)}</span>
      <span class="usual"><s>${money(deal, deal.usual)}</s></span>
      <span class="pct">−${pct}%</span>
    </div>
    <div class="card-meta">
      ${verdictBadge(deal)}
      <span class="save">Save ${money(deal, savedAmount(deal))}</span>
    </div>
    <p class="evidence">${esc(deal.evidence)}</p>
    <div class="card-foot">
      <span class="checked">Checked ${esc(CHECKED_AT)}</span>
      <a class="store-link" href="${esc(deal.link)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
    </div>
  </article>`;
}

export function dealDetail(deal) {
  const pct = discountPct(deal);
  const v = VERDICTS[deal.verdict];
  return `<article class="detail">
    <p class="back"><a href="#/">← Back to all deals</a></p>
    <div class="detail-head">
      <span class="store">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
      ${verdictBadge(deal)}
    </div>
    <h2>${esc(deal.name)}</h2>
    <div class="detail-prices">
      <div class="price-block"><span class="lbl">Sale price</span><span class="sale big">${money(deal, deal.sale)}</span></div>
      <div class="price-block"><span class="lbl">Usual price</span><span class="usual big"><s>${money(deal, deal.usual)}</s></span></div>
      <div class="price-block"><span class="lbl">Discount</span><span class="pct big">−${pct}%</span></div>
      <div class="price-block"><span class="lbl">You save</span><span class="save big">${money(deal, savedAmount(deal))}</span></div>
    </div>
    <section class="detail-section">
      <h3>Is it really a deal?</h3>
      <p><strong>${esc(v.label)} — ${esc(v.hint)}.</strong> ${esc(deal.evidence)}</p>
    </section>
    <section class="detail-section">
      <h3>When and where it was checked</h3>
      <p>Price checked <strong>${esc(CHECKED_AT)}</strong>. Source: <strong>${esc(deal.source)}</strong>. The discount is worked out from the two prices above, so it always adds up.</p>
      ${deal.note ? `<p class="note">${esc(deal.note)}</p>` : ""}
      ${deal.alsoAt ? `<p class="note">${esc(deal.alsoAt)}</p>` : ""}
    </section>
    <p class="detail-cta"><a class="store-link big" href="${esc(deal.link)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a></p>
    <p class="fine">Store links open the store's own search for this exact product. Prices move during the sale — confirm the price at checkout before you buy.</p>
  </article>`;
}

export function emptyState() {
  return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
}
