// Router and interactive controls for China in Numbers.
import { YEARS, POPULATION, ECONOMY, LIVELIHOOD, TRADE, REGIONS } from "./data.js";
import { lineChart, barChart, donutChart } from "./charts.js";
import { overviewView, populationView, economyView, livelihoodView, regionsView, indicatorRows } from "./views.js";

const app = document.getElementById("app");
const state = { yearIdx: YEARS.length - 1, metric: "gdp", regionSort: "gdp" };

function setActive(route) {
  document.querySelectorAll("#mainNav a").forEach((a) => a.classList.toggle("active", a.dataset.route === route));
}
function route() {
  const r = (location.hash.replace("#/", "") || "overview").split("?")[0];
  return ["overview", "population", "economy", "livelihood", "regions"].includes(r) ? r : "overview";
}

function render() {
  const r = route(); setActive(r);
  if (r === "overview") {
    app.innerHTML = overviewView(state.yearIdx);
    lineChart(document.getElementById("ovGdp"), YEARS, [{ values: ECONOMY.gdp }], { decimals: 0 });
    lineChart(document.getElementById("ovPop"), YEARS, [{ values: POPULATION.total }], { decimals: 0 });
    document.getElementById("yearSelect").addEventListener("change", (e) => { state.yearIdx = Number(e.target.value); render(); });
    document.getElementById("searchBox").addEventListener("input", (e) => {
      document.getElementById("searchResults").innerHTML = indicatorRows(e.target.value);
    });
  }
  if (r === "population") {
    app.innerHTML = populationView();
    lineChart(document.getElementById("popBD"), YEARS, [{ values: POPULATION.births }, { values: POPULATION.deaths }], { decimals: 0 });
    const i = YEARS.length - 1;
    donutChart(document.getElementById("popAge"), [
      { label: "0-14", value: POPULATION.age0to14[i] },
      { label: "15-59", value: POPULATION.age15to59[i] },
      { label: "60+", value: POPULATION.age60plus[i] + 1.4 },
    ]);
  }
  if (r === "economy") {
    app.innerHTML = economyView(state.metric);
    const series = { gdp: ECONOMY.gdp, retail: ECONOMY.retail, trade: TRADE.exports }[state.metric];
    const titles = { gdp: "GDP, trillion yuan", retail: "Retail sales, trillion yuan", trade: "Goods exports, trillion yuan" };
    document.getElementById("ecoTitle").textContent = titles[state.metric];
    barChart(document.getElementById("ecoChart"), YEARS, series, { decimals: 0 });
    const i = YEARS.length - 1;
    donutChart(document.getElementById("ecoMix"), [
      { label: "Primary", value: ECONOMY.primaryShare[i] },
      { label: "Secondary", value: ECONOMY.secondaryShare[i] },
      { label: "Services", value: ECONOMY.tertiaryShare[i] },
    ]);
    document.getElementById("metricSelect").addEventListener("change", (e) => { state.metric = e.target.value; render(); });
  }
  if (r === "livelihood") {
    app.innerHTML = livelihoodView();
    lineChart(document.getElementById("livePrices"), YEARS, [{ values: LIVELIHOOD.cpi }, { values: LIVELIHOOD.ppi }], { decimals: 1, min: -4 });
    lineChart(document.getElementById("liveIncome"), YEARS, [{ values: LIVELIHOOD.incomePerCapita }, { values: LIVELIHOOD.incomeUrban }, { values: LIVELIHOOD.incomeRural }], { decimals: 0 });
  }
  if (r === "regions") {
    app.innerHTML = regionsView(state.regionSort);
    const sorted = [...REGIONS].sort((a, b) => b[state.regionSort] - a[state.regionSort]).slice(0, 8);
    const labels = { gdp: "GDP, trillion yuan", pop: "Population, ten thousand", income: "Income per person, yuan", urban: "Urban share, %" };
    document.getElementById("regionTitle").textContent = "Top 8 by " + labels[state.regionSort];
    barChart(document.getElementById("regionChart"), sorted.map((x) => x.name.slice(0, 4)), sorted.map((x) => x[state.regionSort]), { decimals: state.regionSort === "gdp" ? 1 : 0 });
    document.getElementById("regionSort").addEventListener("change", (e) => { state.regionSort = e.target.value; render(); });
  }
}
window.addEventListener("hashchange", render);
render();
