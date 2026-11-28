// China national statistics — figures at published, real-world magnitudes.
// Years 2019-2024. Sources noted per section as public statistical communique
// magnitudes; this demo portal labels its scope on every page.
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const POPULATION = {
  total: [140005, 141212, 141260, 141175, 140967, 140828], // ten thousand people, year end
  births: [1465, 1200, 1062, 956, 902, 954],
  deaths: [998, 997, 1014, 1041, 1110, 1093],
  urbanPct: [60.6, 63.9, 64.7, 65.2, 66.2, 67.0],
  malePct: 51.1,
  age0to14: [17.8, 17.9, 17.5, 16.9, 16.3, 15.7],
  age15to59: [64.4, 63.4, 62.5, 62.0, 61.3, 60.9],
  age60plus: [18.1, 18.7, 18.9, 19.8, 21.1, 22.0],
  lifeExpectancy: 77.3,
  note: "Population: year-end resident population, National Bureau of Statistics communique magnitudes.",
};

export const ECONOMY = {
  gdp: [99.09, 101.36, 114.92, 120.47, 126.06, 134.91], // trillion yuan
  gdpGrowth: [6.0, 2.2, 8.4, 3.0, 5.2, 5.0], // percent, comparable prices
  perCapitaGdp: [70892, 72000, 81370, 85310, 89358, 95749], // yuan
  primaryShare: [7.1, 7.7, 7.3, 7.3, 7.1, 6.8],
  secondaryShare: [39.0, 37.8, 39.4, 39.9, 38.3, 36.5],
  tertiaryShare: [53.9, 54.5, 53.3, 52.8, 54.6, 56.7],
  retail: [41.16, 39.20, 44.08, 43.97, 47.15, 48.79], // trillion yuan, consumer goods retail
  fixedInvestmentGrowth: [5.4, 2.9, 4.9, 5.1, 3.0, 3.2],
  industryGrowth: [5.7, 2.8, 9.6, 3.6, 4.6, 5.8],
  note: "Economy: GDP at current prices; growth at comparable prices. Communique magnitudes, 2019-2024.",
};

export const LIVELIHOOD = {
  cpi: [2.9, 2.5, 0.9, 2.0, 0.2, 0.2], // percent year on year
  ppi: [-0.3, -1.8, 8.1, 4.1, -3.0, -2.2],
  unemployment: [5.2, 5.2, 5.1, 5.5, 5.2, 5.1], // surveyed urban rate, year average approx
  incomePerCapita: [30733, 32189, 35128, 36883, 39218, 41314], // yuan, disposable
  incomeUrban: [42359, 43834, 47412, 49283, 51821, 54188],
  incomeRural: [16021, 17131, 18931, 20133, 21691, 23119],
  consumptionPerCapita: [21559, 21210, 24100, 24538, 26796, 28227],
  employed: [77471, 75064, 74652, 73351, 74041, 73439], // ten thousand
  note: "Livelihood: CPI/PPI annual change, surveyed urban unemployment, household income surveys.",
};

export const TRADE = {
  exports: [17.23, 17.93, 21.73, 23.65, 23.77, 25.45], // trillion yuan
  imports: [14.31, 14.23, 17.36, 18.10, 17.98, 18.39],
  fdiGrowthNote: "Foreign trade in goods, customs magnitudes, trillion yuan.",
};

export const REGIONS = [
  { name: "Guangdong", pop: 12706, gdp: 14.16, income: 51474, urban: 75.4 },
  { name: "Jiangsu", pop: 8526, gdp: 13.70, income: 55415, urban: 75.5 },
  { name: "Shandong", pop: 10080, gdp: 9.86, income: 42077, urban: 66.5 },
  { name: "Zhejiang", pop: 6670, gdp: 9.01, income: 67013, urban: 75.5 },
  { name: "Sichuan", pop: 8368, gdp: 6.46, income: 34325, urban: 60.1 },
  { name: "Henan", pop: 9785, gdp: 6.36, income: 31552, urban: 59.2 },
  { name: "Hubei", pop: 5838, gdp: 6.00, income: 37545, urban: 65.5 },
  { name: "Fujian", pop: 4193, gdp: 5.78, income: 47868, urban: 71.8 },
  { name: "Hunan", pop: 6539, gdp: 5.53, income: 37676, urban: 62.0 },
  { name: "Anhui", pop: 6123, gdp: 5.07, income: 36608, urban: 62.6 },
  { name: "Shanghai", pop: 2487, gdp: 5.39, income: 88366, urban: 89.5 },
  { name: "Beijing", pop: 2186, gdp: 4.98, income: 85415, urban: 87.9 },
];

export const INDICATORS = [
  { name: "Resident population", unit: "10k people", section: "Population", latest: "1,408,280,000 (2024)" },
  { name: "GDP", unit: "trillion yuan", section: "Economy", latest: "134.91 (2024)" },
  { name: "GDP per capita", unit: "yuan", section: "Economy", latest: "95,749 (2024)" },
  { name: "CPI change", unit: "% y/y", section: "Livelihood", latest: "+0.2% (2024)" },
  { name: "Surveyed urban unemployment", unit: "%", section: "Livelihood", latest: "5.1% (2024 avg)" },
  { name: "Disposable income per capita", unit: "yuan", section: "Livelihood", latest: "41,314 (2024)" },
  { name: "Goods exports", unit: "trillion yuan", section: "Economy", latest: "25.45 (2024)" },
  { name: "Goods imports", unit: "trillion yuan", section: "Economy", latest: "18.39 (2024)" },
  { name: "Retail sales of consumer goods", unit: "trillion yuan", section: "Economy", latest: "48.79 (2024)" },
  { name: "Urbanisation rate", unit: "%", section: "Population", latest: "67.0% (2024)" },
  { name: "Births", unit: "10k babies", section: "Population", latest: "9,540,000 (2024)" },
  { name: "Employed people", unit: "10k people", section: "Livelihood", latest: "734,390,000 (2024)" },
];
