/* University guides a page's facts were checked against (Dec 2026), listed at the bottom of the page.
 * Only add a guide here after really checking that page against it. Merged pages keep their lists in pair-pages.js. */
const AUTO = "https://extension.oregonstate.edu/sites/extd8/files/catalog/auto/", DOCS = "https://extension.oregonstate.edu/sites/extd8/files/documents/";
const S = {
  veg: ["Oregon State University Extension: Vegetable Gardening in Oregon (EC 871)", AUTO + "EC871.pdf"],
  central: ["Oregon State University Extension: Growing Vegetables in Central Oregon (EM 9128)", AUTO + "EM9128.pdf"],
  winter: ["Oregon State, Washington State and Idaho Extension: Winter Vegetable Production West of the Cascades (PNW 548)", DOCS + "pnw548.pdf"],
  wsuVeg: ["WSU Extension: Pacific Northwest Gardener's Handbook, vegetable gardening", "https://extension.wsu.edu/pnw-gardeners-handbook/chapter-7-vegetable-gardening/"],
  wsuFruit: ["WSU Extension: Pacific Northwest Gardener's Handbook, home orchards", "https://extension.wsu.edu/pnw-gardeners-handbook/chapter-8-home-orchards/"],
  straw: ["Oregon State University Extension: Growing Strawberries in Your Home Garden (EC 1307)", AUTO + "EC1307.pdf"],
  strawVar: ["Oregon State University Extension: Strawberry Cultivars for Western Oregon and Washington (EC 1618)", AUTO + "EC1618.pdf"],
  blue: ["Oregon State University Extension: Growing Blueberries in Your Home Garden (EC 1304)", AUTO + "EC1304.pdf"],
  blueVar: ["Oregon State, Idaho and Washington State Extension: Blueberry Cultivars for the Pacific Northwest (PNW 656)", DOCS + "pnw656.pdf"],
  rasp: ["Oregon State University Extension: Growing Raspberries in Your Home Garden (EC 1306)", AUTO + "EC1306.pdf"],
  tree: ["Oregon State University Extension: Growing Tree Fruits and Nuts at Home (EC 819)", AUTO + "EC819.pdf"],
  treeCentral: ["Oregon State University Extension: Selecting Fruit Tree Varieties for Central Oregon (EC 1622)", AUTO + "EC1622.pdf"],
  garlic: ["Oregon State University Extension: Fall is the best time to plant garlic in Oregon", "https://extension.oregonstate.edu/news/fall-best-time-plant-garlic-oregon"],
  berriesCentral: ["Oregon State University Extension: Growing Berries in Central Oregon (EC 1621)", AUTO + "EC1621.pdf"],
  own: ["Oregon State University Extension: Growing Your Own (EM 9027)", "https://extension.oregonstate.edu/pub/em-9027"],
  lavender: ["Oregon State University Extension: When is the best time to prune lavender?", "https://extension.oregonstate.edu/ask-extension/featured/when-best-time-prune-lavender"],
  dahlia: ["Oregon State University Extension: Fall in love with colorful, dazzling dahlias", "https://extension.oregonstate.edu/news/fall-love-colorful-dazzling-dahlias"],
  dahliaFs: ["Oregon State University Extension: Dahlia Culture (FS 95)", DOCS + "fs95.pdf"],
  dahliaWsu: ["WSU Extension, Yakima County: Fall dahlia care", "https://extension.wsu.edu/yakima/2026/09/22/fall-dahlia-care/"]
};
module.exports = {
  crops: {
    garlic: [S.garlic, S.central, S.winter],
    blueberries: [S.blue, S.blueVar],
    strawberries: [S.straw, S.strawVar],
    raspberries: [S.rasp],
    potatoes: [S.veg, S.central],
    peas: [S.veg, S.central, S.wsuVeg],
    onions: [S.veg, S.central, S.winter],
    dahlias: [S.dahlia, S.dahliaFs, S.dahliaWsu],
    leeks: [S.winter, S.veg],
    shallots: [S.winter],
    "fava-beans": [S.winter, S.own],
    artichokes: [S.veg],
    lavender: [S.lavender]
  },
  articles: {
    "best-strawberries-for-the-northwest": [S.strawVar, S.straw, S.berriesCentral],
    "best-blueberries-for-the-northwest": [S.blue, S.blueVar, S.berriesCentral],
    "best-fruit-trees-for-the-northwest": [S.tree, S.wsuFruit, S.treeCentral]
  },
  S
};
