// View templates for each section of the portal.
import { YEARS, POPULATION, ECONOMY, LIVELIHOOD, TRADE, REGIONS, INDICATORS } from "./data.js";

const fmt = (n) => n.toLocaleString("en-US");
export function kpi(label, value, sub) {
  return `<div class="kpi"><span class="kpi-label">${label}</span><strong>${value}</strong><small>${sub}</small></div>`;
}
export function legend(items) {
  const colors = ["#b4232a", "#14507a", "#c98a12", "#2e7d4f", "#6a4fa3", "#0f766e"];
  return `<div class="legend">${items.map((t, i) => `<span><i style="background:${colors[i]}"></i>${t}</span>`).join("")}</div>`;
}
function table(headers, rows) {
  return `<div class="table-wrap"><table><thead><tr>${headers.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

export function overviewView(yearIdx) {
  const y = YEARS[yearIdx];
  return `<section class="hero"><h2>China in numbers, ${y}</h2>
  <p>Population, output, prices, jobs and trade — the headline figures a visitor looks up first, each with its year and scope. Pick a year to update every card.</p>
  <label class="ctl">Reference year <select id="yearSelect">${YEARS.map((yy, i) => `<option value="${i}" ${i === yearIdx ? "selected" : ""}>${yy}</option>`).join("")}</select></label></section>
  <div class="kpis">
    ${kpi("Resident population", fmt(POPULATION.total[yearIdx] * 10000), `${y}, year end`)}
    ${kpi("GDP", ECONOMY.gdp[yearIdx].toFixed(2) + " tn yuan", `+${ECONOMY.gdpGrowth[yearIdx]}% real, ${y}`)}
    ${kpi("GDP per capita", fmt(ECONOMY.perCapitaGdp[yearIdx]) + " yuan", `${y}`)}
    ${kpi("Disposable income / person", fmt(LIVELIHOOD.incomePerCapita[yearIdx]) + " yuan", `${y}`)}
    ${kpi("CPI change", "+" + LIVELIHOOD.cpi[yearIdx] + "%", `${y}, year on year`)}
    ${kpi("Urban unemployment", LIVELIHOOD.unemployment[yearIdx] + "%", `${y}, surveyed avg`)}
  </div>
  <div class="grid2"><div class="card"><h3>GDP, trillion yuan</h3><canvas class="chart" id="ovGdp"></canvas>${legend(["GDP"])}</div>
  <div class="card"><h3>Population, ten thousand</h3><canvas class="chart" id="ovPop"></canvas>${legend(["Resident population"])}</div></div>
  <div class="card"><h3>Find an indicator</h3>
  <input id="searchBox" type="search" placeholder="Search: GDP, births, exports, unemployment..." aria-label="Search indicators">
  <div id="searchResults">${indicatorRows("")}</div></div>
  <p class="note">Scope: figures follow published statistical-communique magnitudes for mainland China, 2019-2024. This is an independent demo portal, not a government site.</p>`;
}
export function indicatorRows(q) {
  const rows = INDICATORS.filter((d) => (d.name + d.section).toLowerCase().includes(q.toLowerCase()));
  if (!rows.length) return `<p class="empty">No indicator matches "${q}". Try GDP, births or exports.</p>`;
  return table(["Indicator", "Unit", "Section", "Latest"], rows.map((d) => [d.name, d.unit, d.section, d.latest]));
}

export function populationView() {
  return `<h2>Population</h2><p class="lead">A population that peaked in 2021 and is ageing steadily: 60+ reached 22.0% in 2024, while births recovered slightly to 9.54 million.</p>
  <div class="kpis">${kpi("Total, 2024", "1,408,280,000", "year end")}${kpi("Births, 2024", "9,540,000", "up from 9,020,000")}${kpi("Urban share", "67.0%", "2024")}${kpi("Age 60+", "22.0%", "2024")}</div>
  <div class="grid2"><div class="card"><h3>Births and deaths, ten thousand</h3><canvas class="chart" id="popBD"></canvas>${legend(["Births", "Deaths"])}</div>
  <div class="card"><h3>Age structure, 2024</h3><canvas class="chart" id="popAge"></canvas>${legend(["Age 0-14 · 15.7%", "Age 15-59 · 60.9%", "Age 60+ · 22.0%", "Shares are rounded in the source release"])}</div></div>
  <div class="card"><h3>Year by year</h3>${table(["Year", "Population (10k)", "Births (10k)", "Deaths (10k)", "Urban %", "Age 60+ %"], YEARS.map((y, i) => [y, fmt(POPULATION.total[i]), POPULATION.births[i], POPULATION.deaths[i], POPULATION.urbanPct[i] + "%", POPULATION.age60plus[i] + "%"]))}</div>
  <p class="note">${POPULATION.note} Life expectancy about 77.3 years (2019 basis, latest widely published).</p>`;
}

export function economyView(metric) {
  return `<h2>Economy</h2><p class="lead">Output passed 134 trillion yuan in 2024 with services at 56.7% of GDP. Switch the chart metric — the chart and table follow your choice.</p>
  <label class="ctl">Chart metric <select id="metricSelect">
    <option value="gdp" ${metric === "gdp" ? "selected" : ""}>GDP (trillion yuan)</option>
    <option value="retail" ${metric === "retail" ? "selected" : ""}>Retail sales (trillion yuan)</option>
    <option value="trade" ${metric === "trade" ? "selected" : ""}>Exports (trillion yuan)</option>
  </select></label>
  <div class="grid2"><div class="card"><h3 id="ecoTitle">Selected series</h3><canvas class="chart" id="ecoChart"></canvas></div>
  <div class="card"><h3>GDP structure, 2024</h3><canvas class="chart" id="ecoMix"></canvas>${legend(["Primary 6.8%", "Secondary 36.5%", "Services 56.7%"])}</div></div>
  <div class="card"><h3>Economy table</h3>${table(["Year", "GDP (tn)", "Growth %", "Retail (tn)", "Exports (tn)", "Imports (tn)", "Industry growth %"], YEARS.map((y, i) => [y, ECONOMY.gdp[i].toFixed(2), ECONOMY.gdpGrowth[i], ECONOMY.retail[i].toFixed(2), TRADE.exports[i].toFixed(2), TRADE.imports[i].toFixed(2), ECONOMY.industryGrowth[i]]))}</div>
  <p class="note">${ECONOMY.note} ${TRADE.fdiGrowthNote}</p>`;
}

export function livelihoodView() {
  return `<h2>Livelihood: prices, jobs and income</h2><p class="lead">Prices were almost flat in 2023-2024 (CPI +0.2%), urban surveyed unemployment averaged about 5.1%, and disposable income reached 41,314 yuan per person in 2024 — 54,188 in towns, 23,119 in villages.</p>
  <div class="grid2"><div class="card"><h3>CPI and PPI, % change</h3><canvas class="chart" id="livePrices"></canvas>${legend(["CPI", "PPI"])}</div>
  <div class="card"><h3>Disposable income per person, yuan</h3><canvas class="chart" id="liveIncome"></canvas>${legend(["All residents", "Urban", "Rural"])}</div></div>
  <div class="card"><h3>Livelihood table</h3>${table(["Year", "CPI %", "PPI %", "Unemployment %", "Income (yuan)", "Spending (yuan)", "Employed (10k)"], YEARS.map((y, i) => [y, LIVELIHOOD.cpi[i], LIVELIHOOD.ppi[i], LIVELIHOOD.unemployment[i], fmt(LIVELIHOOD.incomePerCapita[i]), fmt(LIVELIHOOD.consumptionPerCapita[i]), fmt(LIVELIHOOD.employed[i])]))}</div>
  <p class="note">${LIVELIHOOD.note}</p>`;
}

export function regionsView(sortKey) {
  const sorted = [...REGIONS].sort((a, b) => b[sortKey] - a[sortKey]);
  return `<h2>Regions compared</h2><p class="lead">Twelve large provinces and municipalities, 2024 magnitudes. Sort the table and chart by the measure you care about — Guangdong leads on output and population, Zhejiang and the two big municipalities lead on income.</p>
  <label class="ctl">Sort by <select id="regionSort">
    <option value="gdp" ${sortKey === "gdp" ? "selected" : ""}>GDP</option>
    <option value="pop" ${sortKey === "pop" ? "selected" : ""}>Population</option>
    <option value="income" ${sortKey === "income" ? "selected" : ""}>Income per person</option>
    <option value="urban" ${sortKey === "urban" ? "selected" : ""}>Urban share</option>
  </select></label>
  <div class="card"><h3 id="regionTitle">Ranking</h3><canvas class="chart tall" id="regionChart"></canvas></div>
  <div class="card"><h3>Regional table, 2024</h3>${table(["Region", "Population (10k)", "GDP (tn yuan)", "Income (yuan)", "Urban %"], sorted.map((r) => [r.name, fmt(r.pop), r.gdp.toFixed(2), fmt(r.income), r.urban + "%"]))}</div>
  <p class="note">Regional figures are rounded communique magnitudes for 2024 and are shown for comparison, not as a full 31-province release.</p>`;
}
