/* Plants that share one page because their planting dates and most of their care are the same.
 *
 * The key is the plant whose URL the page keeps; `with` is the plant folded into it. Both plants stay in data.js, the
 * planner, the quiz and search. The build points every link for the second plant here and writes a 301 in _redirects.
 *
 * Where these facts come from (Dec 2026): OSU Extension EM 9182 (spacing, soil, planting cuts, feeding, pruning,
 * harvest, pollination) and EC 1621 (part shade, Central Oregon varieties); University of Idaho Extension 739 (heat,
 * slopes, Idaho trial notes, mildew ratings) and the Idaho
 * Master Gardener handbook, chapter 23 (yields, planting depth, self-fruitful varieties, frost pockets, rust distance).
 * Where the guides give different spacing, the page gives the range. They disagree on whether Captivator gets mildew, so
 * the page makes no claim about it. The rest was already on the two separate pages.
 *
 * Optional fields: warn (a boxed warning near the top), prune (the two-bush drawing), rust, seed (show both plants' seed
 * saving notes), endGap (days the second plant's window closes earlier), sources ([label, url], shown at the bottom). */
const CAT = "https://extension.oregonstate.edu/catalog/", AUTO = "https://extension.oregonstate.edu/sites/extd8/files/catalog/auto/";
const WSU_VEG = ["WSU Extension: Pacific Northwest Gardener's Handbook, vegetable gardening", "https://extension.wsu.edu/pnw-gardeners-handbook/chapter-7-vegetable-gardening/"];
const OSU_VEG = ["Oregon State University Extension: Vegetable Gardening in Oregon (EC 871)", AUTO + "EC871.pdf"];
module.exports = {
  currants: {
    with: "gooseberries",
    name: "currants and gooseberries",
    title: "Currants & Gooseberries",
    intro: "Currants and gooseberries are close cousins. They go in the ground on the same dates, put up with some shade and shrug off a cold winter. Where they differ is thorns, flavor, how you prune them and whether you need a second bush.",
    compareHead: ["Red and white currants", "Black currants", "Gooseberries"],
    compare: [
      ["Good for", "Jelly, or fresh if you like them tart", "Jam, juice, syrup", "Pie when green, fresh when soft"],
      ["Thorns", "None", "None", "Yes, on most kinds"],
      ["Space apart", "3 to 5 feet", "4 to 5 feet", "3 to 5 feet"],
      ["Planting depth", "Same as the pot", "2 inches deeper than the pot", "Same as the pot"],
      ["Need two?", "No, one is enough", "Usually. Consort is an exception", "No, one is enough"],
      ["Fruit grows on", "Mostly 2- and 3-year-old stems", "Mostly 1-year-old stems", "Mostly 2- and 3-year-old stems"],
      ["One grown bush gives", "8 to 10 pounds", "10 to 12 pounds", "5 to 6 pounds"],
      ["Ripens over", "About 2 weeks", "About 2 weeks", "4 to 6 weeks"],
      ["How to pick", "Whole clusters", "One by one", "One by one, with gloves"]
    ],
    pick: [
      ["You have one small spot", "Red currant. No thorns, and one bush fruits by itself."],
      ["Your summers run hot and dry", "Gooseberry. It takes heat better than currants do, which matters in southern Idaho."],
      ["You want fruit for weeks, not days", "Gooseberry. Pick the first ones green for pie and leave the rest to sweeten."],
      ["You make jam or syrup", "Black currant. Buy two different varieties, and make sure both resist blister rust."]
    ],
    steps: [
      "<strong>Choose the spot.</strong> Sun or part shade both work. Look for soil that drains but doesn't dry out. They bloom early, so skip low spots where frost settles. In a hot area, a north-facing slope out of the wind is best.",
      "<strong>Plant on your town's dates,</strong> 3 to 5 feet apart. Set red currants, white currants and gooseberries at the depth they grew in the pot. Set black currants 2 inches deeper, which gets more stems to come up from the base.",
      "<strong>Cut back small plants.</strong> If a bush is under a foot tall, trim every branch to 4 to 6 inches. On a bigger one, take off weak growth and the first year's flowers so it puts its energy into growing.",
      "<strong>Feed lightly.</strong> Two weeks after planting, give each bush half an ounce of nitrogen. That's about 5 ounces of a 10-10-10 fertilizer. Do it again the next spring as the buds swell.",
      "<strong>Wait a year.</strong> Expect a light crop the summer after planting and full crops by the third or fourth year."
    ],
    prune: {
      lede: "Prune in late winter, while the bush is still dormant. Which stems you keep depends on the kind, because they don't fruit on the same wood.",
      a: ["Red currants, white currants and gooseberries", "Keep 9 to 12 stems, split evenly between one, two and three years old. Cut anything older off at the base. Take out stems that lie near the ground and keep the middle open."],
      b: ["Black currants", "Keep 10 to 12 stems, about half of them one year old and half two years old. Cut out anything older. Most of the berries come on the one-year-old stems, meaning the ones that grew last summer."]
    },
    regions: {
      coast: "Both grow at the coast, and red currants do fruit there. Mildew is the thing to plan for, so buy resistant gooseberries.",
      west: "The cool, damp spring suits them. It suits powdery mildew too, so keep the middle of the bush open. Start looking for currantworm under the lower leaves in April.",
      east: "North Idaho is cool enough for both. Farther south, give them afternoon shade and steady water, and lean toward gooseberries, which handle heat better than currants.",
      high: "Two of the surest fruits for short seasons. Most kinds are hardy to about 40 below zero, so winter is rarely what kills them."
    },
    varieties: [
      ["Red and white currants", [
        ["Rovada", "Long strings of big red berries that are easy to pick. It flowers late, which helps it miss spring frost.", "Central Oregon pick"],
        ["Red Lake", "An old standard for jelly, with long clusters and heavy crops. It can get some mildew.", "Central Oregon pick"],
        ["Blanka", "A white currant, a little milder than the reds. Good for eating off the bush.", ""]]],
      ["Black currants", [
        ["Titania", "Big crops, and it resists white pine blister rust.", "Central Oregon pick"],
        ["Consort", "Also rust-resistant. It sets fruit without a second bush, and it grew strongly with no serious disease in trials at Sandpoint.", "Tested in north Idaho"]]],
      ["Gooseberries", [
        ["Invicta", "Lots of big green berries for cooking. Thorny, but it stands up to mildew.", "Central Oregon pick"],
        ["Hinnonmaki Red", "Dark red and sweet when ripe, on a compact bush that resists mildew.", "Central Oregon pick"],
        ["Pixwell", "Berries hang below the branches, and it has fewer thorns than most. It gets only a little mildew.", "Rated well for Idaho"],
        ["Captivator", "Nearly thornless and very hardy, with sweet red fruit.", "Central Oregon pick"]]]
    ],
    pests: [
      ["Imported currantworm", "Green larvae that can strip a bush in about a week, starting under the lower leaves.", "Look under the lower leaves from April. Pick them off, or spray with spinosad."],
      ["Powdery mildew", "White, felty coating on leaves and fruit. Gooseberries get it worst.", "Buy resistant varieties, prune for air and go easy on nitrogen."],
      ["Currant aphids", "Red, blistered leaves on currants.", "Mostly looks bad. Hose them off early."],
      ["Birds", "Ripe currants disappear.", "Net the bushes as the berries color."]
    ],
    rust: "Black currants can carry white pine blister rust, a disease that kills western white pine and other pines with needles in bunches of five. Red currants and gooseberries carry it less. If those pines grow near you, buy a rust-resistant black currant such as Titania, Consort or Crusader. Keep other black currants at least 1,000 feet away from the pines. Idaho once banned these plants because of the rust, but they're legal there now.",
    harvest: [
      ["When to pick", "Ripe currants hold on the bush for about a week. Gooseberries are ready for pie when they're full-sized and firm, and ready to eat fresh when they soften."],
      ["How many to plant", "2 to 4 bushes for a family of four. A grown gooseberry gives about 5 to 6 pounds, a red currant 8 to 10 and a black currant 10 to 12."],
      ["Storing them", "Currants keep about a week in the fridge and gooseberries about two. For jelly, freeze currants on the stem. The berries knock off easily once frozen."]
    ],
    faq: [
      ["Can I plant currants and gooseberries together?", "Yes. They want the same soil, water and planting dates. Leave 3 to 5 feet between bushes, depending on the kind."],
      ["Do they grow in shade?", "They fruit in part or light shade, which most fruit won't do."],
      ["Do I need two bushes?", "Not for red or white currants or gooseberries, though a second variety can mean bigger berries. For black currants, plant two varieties. Some can't pollinate themselves. Consort can."],
      ["Is red-flowering currant the same plant?", "No. It's a native relative grown for its flowers. The berries are edible but bland."]
    ],
    gear: [["Currant bushes", "currant bush live plant"], ["Gooseberry bushes", "gooseberry bush live plant"], ["Thick garden gloves", "thorn proof garden gloves"], ["Pruning shears", "pruning shears garden"], ["Bird netting", "garden bird netting"]],
    sources: [
      ["Oregon State University Extension: Growing Berries on the Oregon Coast (EM 9182)", "https://extension.oregonstate.edu/sites/extd8/files/documents/em9182.pdf"],
      ["Oregon State University Extension: Growing Berries in Central Oregon (EC 1621)", AUTO + "EC1621.pdf"],
      ["University of Idaho Extension: Master Gardener handbook, berries and small fruits", "https://objects.lib.uidaho.edu/uiext/uiext33180.pdf"]
    ]
  },
  tomatillos: {
    with: "ground-cherries",
    name: "tomatillos and ground cherries",
    title: "Tomatillos & Ground Cherries",
    desc: "Which one to grow, and when each is safe to pick.",
    intro: "Tomatillos and ground cherries both grow inside a papery husk, and they go in the ground on the same dates. In the kitchen they're nothing alike. Tomatillos are tart and get cooked into salsa verde. Ground cherries are small, golden and sweet enough to eat by the handful.",
    warn: ["Don't pick them the same way", "Tomatillos are picked green, once they fill the husk. Ground cherries are not safe green. Wait until they drop on their own and the fruit inside is golden yellow. Unripe ground cherries and the leaves are poisonous, so keep small children from picking them early."],
    whichHead: "Tomatillo or ground cherry?",
    compareHead: ["Tomatillos", "Ground cherries"],
    compare: [
      ["Taste", "Tart, a bit like green tomato", "Sweet, like pineapple and tomato"],
      ["Good for", "Salsa verde, roasting, freezing", "Eating fresh, pie, jam"],
      ["How many you need", "At least two plants", "One plant is enough"],
      ["Space apart", "3 feet", "2 to 3 feet"],
      ["Plant size", "2 to 4 feet tall and just as wide", "Low and sprawling, about 1½ to 3 feet tall"],
      ["Support", "Stake or cage", "None needed"],
      ["First fruit", "About 75 days after planting out", "About 70 to 100 days after planting out"],
      ["Ready when", "Full size and tight in the husk, still green", "Fallen to the ground, golden, in a dry tan husk"]
    ],
    pick: [
      ["You make salsa", "Tomatillos. Plant two or more, close enough for bees to visit both."],
      ["You only have room for one plant", "Ground cherry. It pollinates itself. A single tomatillo gives you empty husks."],
      ["Your summers are cool", "Either one. Both tend to fruit here when tomatoes are still sulking, and Cossack Pineapple ground cherry is one of the quickest."],
      ["You're gardening with kids", "Ground cherries are fun to gather off the ground, but only once kids know that green ones are off limits."]
    ],
    growHead: "Planting them",
    steps: [
      "<strong>Start seeds indoors</strong> six to eight weeks before you plant out, or buy young plants. The seed sprouts best in soil that's 70 to 85 degrees.",
      "<strong>Plant out on your town's dates,</strong> once nights stay above about 50 degrees. Bury the stem up to the first leaves, as you would a tomato.",
      "<strong>Cover them for the first few weeks.</strong> Row cover or a plastic cloche brings on the first fruit sooner and keeps flea beetles off. Take it off when they flower so bees can get in.",
      "<strong>Water evenly.</strong> Tomatillos use about 1½ inches a week. Neither plant likes soggy ground, so a raised bed helps on the wet side.",
      "<strong>Go easy on fertilizer.</strong> Some compost is enough. Too much nitrogen gives you leaves instead of fruit."
    ],
    regions: {
      west: "Both do well here. They set fruit in weather that stalls tomatoes, and they keep going until the fall rains or first frost.",
      coast: "Ground cherries are one of the warm-season crops most likely to ripen at the coast. Tomatillos may too, in a sunny spot out of the wind, though you'll get fewer.",
      east: "Both love the heat, and two tomatillos can give you more than you can use. Expect seedlings the next spring.",
      high: "Start them indoors and wait until frost is over to plant. Ground cherries usually still give a crop in the short season."
    },
    varieties: [
      ["Tomatillos", [
        ["Toma Verde", "The one you'll see most. Medium green fruit, early enough for a cool summer.", "Short seasons"],
        ["Grande Rio Verde", "Bigger fruit, so there's less husking for a batch of salsa.", ""],
        ["Purple", "Smaller and a little sweeter. Nice raw in salsa.", ""],
        ["De Milpa", "Small and sharp-tasting. Keeps well in the husk.", ""]]],
      ["Ground cherries", [
        ["Aunt Molly's", "The classic. Sweet and citrusy, about 70 days.", ""],
        ["Goldie", "Small, golden and sweet, about 75 days.", ""],
        ["Cossack Pineapple", "Tastes strongly of pineapple and ripens early, about 65 days.", "Short seasons"]]]
    ],
    pests: [
      ["Empty husks", "A tomatillo flowers all summer but the husks stay flat.", "Plant a second tomatillo. The flowers need pollen from a different plant."],
      ["Flea beetles", "Tiny round holes in young leaves.", "Row cover until the plants are growing strongly."],
      ["Seedlings everywhere", "Fruit you missed sprouts in the bed next spring.", "Rake up dropped fruit in fall, or move a few seedlings where you want them."]
    ],
    harvest: [
      ["Picking tomatillos", "Pick when the fruit fills the husk or starts to split it. Green ones are sharpest a little before they turn yellow. Purple ones get sweeter with time. Take off the husk and rinse off the sticky coating."],
      ["Picking ground cherries", "Let them fall. Gather from the ground every few days and eat only the golden ones. A light straw mulch under the plants keeps the fruit clean."],
      ["How many to plant", "For a family of four, 2 to 4 tomatillos or 3 to 4 ground cherries."],
      ["Storing them", "Tomatillos keep two weeks or more in the husk in the fridge, or freeze them whole. Ground cherries keep for weeks in dry husks at room temperature."]
    ],
    seed: true,
    faq: [
      ["Are green ground cherries safe to eat?", "No. Eat only fully golden fruit that has dropped. The leaves and unripe fruit are poisonous."],
      ["Why are my tomatillo husks empty?", "The flowers weren't pollinated, almost always because there's only one plant. Grow at least two near each other."],
      ["Will tomatillos and ground cherries cross-pollinate?", "Don't count on it. Give a tomatillo another tomatillo. A ground cherry doesn't need a partner."],
      ["Why are tomatillos sticky?", "It's a natural coating on the skin. Rinse it off under warm water."],
      ["Can I plant them where tomatoes grew?", "Better not to. Tomatoes, peppers, eggplant and potatoes are in the same family and share diseases, so leave three years between them in one bed."]
    ],
    gear: [["Tomatillo seeds", "tomatillo seeds toma verde"], ["Ground cherry seeds", "ground cherry seeds"], ["Tomato cages", "heavy duty tomato cage"], ["Floating row cover", "floating row cover garden"]],
    sources: [
      ["Oregon State University Extension: Grow Your Own Tomatoes and Tomatillos (EC 1333)", AUTO + "EC1333.pdf"],
      WSU_VEG,
      ["Penn State Extension: Ground cherries", "https://extension.psu.edu/programs/master-gardener/counties/susquehanna/news/off-the-beaten-path-ground-cherries"],
      ["Ohio State University weed guide: Groundcherries (which parts are poisonous)", "https://weedguide.cfaes.osu.edu/singlerecord.asp?id=50"]
    ]
  },
  salmonberry: {
    with: "thimbleberry",
    name: "salmonberry and thimbleberry",
    title: "Salmonberry & Thimbleberry",
    desc: "Which one suits your yard, and when each ripens.",
    intro: "These two wild raspberry relatives go in the ground on the same dates, and both will turn into a thicket if you let them. Salmonberry wants wet ground and has prickles. Thimbleberry has none, and it grows on both sides of the Cascades.",
    whichHead: "Which one fits your yard?",
    compareHead: ["Salmonberry", "Thimbleberry"],
    compare: [
      ["Where it grows wild", "Wet woods and streams west of the Cascades", "Forest edges on both sides of the Cascades"],
      ["Soil", "Moist all year", "Ordinary soil with some moisture"],
      ["Prickles", "Yes", "None"],
      ["Height", "Often 6 to 10 feet", "About 3 to 8 feet"],
      ["Space apart", "4 to 6 feet", "3 to 4 feet"],
      ["Flowers", "Magenta, February to April", "White, late spring"],
      ["Ripe", "May and June", "July and August"],
      ["Berries", "Gold to deep red, juicy and mild", "Red, soft, tart-sweet and seedy"],
      ["First berries", "Second or third year", "Second summer"]
    ],
    pick: [
      ["You have a soggy corner", "Salmonberry. It grows along streams in the wild and does well in a wet low spot."],
      ["You're east of the Cascades", "Thimbleberry. Salmonberry struggles there without steady water and shade."],
      ["It's near a path or where kids play", "Thimbleberry, since it has no prickles."],
      ["You want hummingbirds", "Salmonberry. It's one of the first shrubs to flower, when there isn't much else for them."],
      ["You have room for both", "Plant both and you'll have berries from late spring into August."]
    ],
    growHead: "Planting and keeping them in bounds",
    steps: [
      "<strong>Pick a wild corner.</strong> Both spread underground and make thickets, so neither belongs in a small bed. They grow in shade but fruit more with a few hours of sun.",
      "<strong>Plant on your town's dates,</strong> at the depth they grew in the pot. Leave 4 to 6 feet between salmonberries and 3 to 4 feet between thimbleberries.",
      "<strong>Water while they settle in.</strong> Give thimbleberry its first summer and salmonberry its first two.",
      "<strong>Thin the canes in late winter.</strong> Like raspberries, both fruit on canes that grew the year before. Cut the canes that fruited and any dead ones to the ground.",
      "<strong>Pull strays.</strong> Mow or pull the shoots that come up where you don't want them."
    ],
    regions: {
      west: "Both are native here. Put salmonberry in the low, wet spots and thimbleberry along the edge of trees.",
      coast: "Salmonberry grows wild all along the coast and spreads fast.",
      east: "Choose thimbleberry. It grows wild along forest edges and streams on this side too. Give it some shade and summer water."
    },
    varieties: [
      ["What to ask for at a native plant nursery", [
        ["Salmonberry (Rubus spectabilis)", "The wild species, and the one to buy for fruit.", "West side"],
        ["Olympic Double", "A salmonberry with double magenta flowers. People grow it for the show, not the berries.", "West side"],
        ["Thimbleberry (Rubus parviflorus)", "Sold as the wild species. Big soft leaves like a maple's.", "Both sides"]]]
    ],
    pests: [
      ["Spreading", "Shoots come up away from the patch.", "Pull or mow them. Don't plant either one next to a tidy bed."],
      ["Few berries", "Plenty of leaves, not much fruit.", "Give the patch more sun. Birds also take salmonberries, often before they're fully ripe."],
      ["Crowded old canes", "Dead gray canes fill the middle.", "Cut them to the ground in late winter."]
    ],
    harvest: [
      ["Picking salmonberries", "Ready in May and June when they're fully colored and pull off easily. Flavor varies a lot from plant to plant."],
      ["Picking thimbleberries", "Ready in July and August when they're deep red and slip off the core. They crumble, so use a shallow bowl."],
      ["How many to plant", "Three or more of either. A patch gives a few cups at a time."],
      ["Storing them", "Neither keeps. Eat them that day, or make thimbleberry jam."]
    ],
    faq: [
      ["Are salmonberries and thimbleberries edible?", "Yes, both. Salmonberries are mild and juicy. Thimbleberries are tarter and good in jam."],
      ["Do thimbleberries have thorns?", "No. Salmonberry canes do have prickles."],
      ["Will salmonberry grow in dry soil?", "Not well. It needs moist soil all year."],
      ["Do they spread?", "Both do, by underground stems and roots. That's useful on a wet bank and a nuisance in a flower bed."]
    ],
    gear: [["Native salmonberry plants", "salmonberry plant rubus spectabilis"], ["Native thimbleberry plants", "thimbleberry plant rubus parviflorus"], ["Leather garden gloves", "leather garden gloves"]],
    sources: [
      ["Oregon State University Extension: Growing Raspberries in Your Home Garden (EC 1306), wild species", AUTO + "EC1306.pdf"],
      ["Oregon State University Extension: Shrubs and Trees for Bees (EM 9391)", CAT + "pub/em9391"],
      ["Oregon State University landscape plants: Rubus parviflorus", "https://landscapeplants.oregonstate.edu/plants/rubus-parviflorus"]
    ]
  },
  kale: {
    with: "collards",
    name: "kale and collards",
    title: "Kale & Collards",
    desc: "How to keep picking all winter, and which to grow.",
    intro: "Kale and collards are the same species with different leaves. They're planted on the same dates, picked the same way, and they're two of the toughest greens you can grow through a Northwest winter. Collards take summer heat better. Kale comes in more shapes and colors.",
    whichHead: "Kale or collards?",
    compareHead: ["Kale", "Collards"],
    compare: [
      ["Leaves", "Curly, bumpy or frilly", "Big, flat and smooth"],
      ["Good for", "Salads, soup, chips", "Slow cooking, wraps"],
      ["Space apart", "18 to 24 inches", "18 to 24 inches"],
      ["Winter cold", "To about 0°F", "To about 0°F"],
      ["Summer heat", "Gets tough and strong-tasting", "Handles it better"],
      ["First leaves", "50 to 60 days after planting out", "55 to 75 days after planting out"]
    ],
    pick: [
      ["You want salads", "Kale. Red Russian and lacinato are the tender ones."],
      ["You have hot summers", "Collards, with steady water and some afternoon shade."],
      ["You want greens in January", "Either one, west of the Cascades. Plant in summer, not fall."],
      ["You only have pots", "Dwarf Blue Curled Vates kale or Champion collards stay small."]
    ],
    growHead: "Growing them",
    steps: [
      "<strong>Set out young plants on your town's dates,</strong> 18 to 24 inches apart, at the depth they grew in the pot. Start seeds indoors on the dates in the table, or buy starts.",
      "<strong>Cover them the same day.</strong> Insect netting or row cover, sealed at the edges, keeps out cabbage butterflies and root maggot flies.",
      "<strong>Feed once more.</strong> Mix in compost at planting, then add a little nitrogen fertilizer about a month later. Both like soil with a pH of 6.0 to 7.5.",
      "<strong>Water steadily.</strong> Dry spells make the leaves tough and bitter.",
      "<strong>Plant again in summer for winter picking.</strong> West of the Cascades, plants need to be a good size before the days get short."
    ],
    extra: ["winter", "Picking all winter", [
      "Oregon State's winter vegetable guide rates kale and collards among the hardiest crops you can grow west of the Cascades, good to about 0°F. Plants that went out in summer usually feed you from September into April.",
      "They'll taste better for it. In the cold, the plants turn some of their starch into sugar, which works like antifreeze in the leaves. East of the Cascades a hard winter can still finish them off. A low tunnel buys extra weeks.",
      "In spring they'll send up flower shoots. Snap those off and cook them before they open. Once the plant is in full flower, pull it out."]],
    regions: {
      west: "Close to a year-round crop. Set plants out in summer and they'll carry you to spring. Gray aphids are worst in late summer.",
      coast: "The cool, damp weather suits both. You can pick almost all year.",
      east: "Grow kale in spring and fall, because summer heat toughens it. Collards ride out the heat better. A cover stretches the season into winter.",
      high: "Cool nights keep both good all summer, and they shrug off hard frost. A deep cold snap usually ends the season."
    },
    varieties: [
      ["Kale", [
        ["Lacinato", "Long, dark, bumpy leaves. Also called dinosaur or Tuscan kale. Tender and good in soup.", ""],
        ["Red Russian", "Flat, frilly gray-green leaves with purple stems. Fast and very cold-hardy.", "West side and coast"],
        ["Winterbor", "Tall and curly, and one of the hardiest.", ""],
        ["Dwarf Blue Curled Vates", "Short, curly plants that fit small beds.", ""],
        ["Redbor", "Deep purple curls that darken in the cold.", ""]]],
      ["Collards", [
        ["Champion", "Compact, slow to flower and very hardy.", "Oregon State pick"],
        ["Vates", "Low and sturdy. Stands up to winter wind and rain.", "Oregon State pick"],
        ["Flash", "Fast, with smooth leaves. Good for spring planting.", "Oregon State pick"],
        ["Georgia Southern", "The tall Southern classic. Takes heat and frost.", ""]]]
    ],
    pests: [
      ["Cabbage worms", "Green caterpillars and ragged holes, with white butterflies around the bed.", "Netting from planting day. Pick off what you find, or use Bt, a spray that only affects caterpillars."],
      ["Gray aphids", "Waxy gray clusters under the leaves and in the growing tip.", "Spray off with water every few days and throw out the worst leaves."],
      ["Cabbage root maggots", "Young plants wilt and stall in spring.", "Row cover sealed at the edges, or a collar around each stem."],
      ["Clubroot", "Plants wilt in the sun and the roots are swollen and knotted.", "Lime the bed to pH 7.2 and keep the whole cabbage family out of it for several years."],
      ["Slugs", "Holes in the lower leaves in wet weather.", "Slug bait, and clear away old low leaves."]
    ],
    harvest: [
      ["How to pick", "Take the lowest leaves first, two or three from each plant. Leave the top five or six so it keeps growing."],
      ["How many to plant", "4 to 6 plants of either for a family of four, plus a few more in summer for winter."],
      ["Storing them", "A week or two in a bag in the fridge. Blanch and freeze extras."]
    ],
    faq: [
      ["What's the difference between collards and kale?", "The leaves, mostly. Collards are broad and smooth. Most kale is curly or crinkled. They're the same species and grow the same way."],
      ["Does frost make them sweeter?", "Yes. In the cold the plant turns starch into sugar, so leaves picked after a few frosts taste milder."],
      ["Why is my kale flowering?", "It lived through a winter, and that tells it to flower. Eat the shoots before they open, then start new plants."],
      ["How do I get rid of aphids?", "Knock them off with a strong spray of water every few days, and leave the ladybugs alone."],
      ["Can I grow them where broccoli was?", "Give that bed three or four years off first. The whole cabbage family shares the same root diseases and pests."]
    ],
    gear: [["Kale seed variety pack", "kale seeds variety pack"], ["Collard green seeds", "collard greens seeds"], ["Insect netting", "garden insect netting"]],
    sources: [
      ["Oregon State, Washington State and Idaho Extension: Winter Vegetable Production West of the Cascades (PNW 548)", "https://extension.oregonstate.edu/sites/extd8/files/documents/pnw548.pdf"],
      OSU_VEG, WSU_VEG
    ]
  },
  beans: {
    with: "pole-beans",
    name: "bush and pole beans",
    title: "Bush & Pole Beans",
    desc: "Bush or pole, and why seeds rot in cold soil.",
    endGap: 7,
    dateNote: "Bush and pole beans start on the same day. Stop sowing pole beans a week earlier than bush beans, because they take longer to get going.",
    intro: "Bush beans stay knee-high and give you most of their crop in two or three weeks. Pole beans climb 6 to 8 feet and keep going for as long as you keep picking. Both rot in cold ground, so in the Northwest the soil matters more than the calendar.",
    whichHead: "Bush or pole?",
    compareHead: ["Bush beans", "Pole beans"],
    compare: [
      ["First beans", "About 55 days", "About 65 days"],
      ["How long you pick", "Two to three weeks from each sowing", "Many weeks, if you keep picking"],
      ["Height", "Knee-high", "6 to 8 feet"],
      ["Support", "None", "Trellis, teepee or fence"],
      ["Seeds apart", "3 inches", "4 to 6 inches along the trellis"],
      ["How much", "½ to ¾ pound per foot of row", "About 1 pound per foot of trellis"],
      ["For a family of four", "20 to 30 feet, sown twice", "10 to 15 feet of trellis"]
    ],
    pick: [
      ["You have little ground space", "Pole beans. Oregon State puts them at two to three times the crop of bush beans in the same space."],
      ["You garden at the coast or in the mountains", "Bush beans. They finish sooner, and a short, cool summer often isn't long enough for pole beans."],
      ["You want to freeze or can a batch", "Bush beans, since they come in all at once."],
      ["You want dinner beans until fall", "Pole beans, or a new row of bush beans every two to three weeks."]
    ],
    growHead: "Sowing them",
    steps: [
      "<strong>Check the soil first.</strong> Wait for 60 degrees at planting depth. Beans sprout best closer to 80.",
      "<strong>Put up the trellis before you sow pole beans.</strong> Doing it later tramples the seedlings. String or netting works, because the vines need something slim they can twine around.",
      "<strong>Sow dry seed 1 inch deep on your town's dates.</strong> Don't soak it. Space bush beans 3 inches apart and pole beans 4 to 6.",
      "<strong>Skip the fertilizer.</strong> Beans get nitrogen from bacteria on their roots, and extra gives you leaves. In a new bed, coat the seed with bean inoculant.",
      "<strong>Water evenly once they flower.</strong> Dry soil or days above about 90 degrees make the flowers drop."
    ],
    extra: ["cold-soil", "Why bean seeds rot here", [
      "Dry bean seed takes up water fast. In cold, wet soil that damages the seed, and then it just sits there while fungi move in. It's the most common way beans fail in the Northwest, and it's why the packet date can be right for frost and still be too early.",
      "In much of western Oregon and Washington the soil doesn't get to 60 degrees until mid or late May. If spring is running cold, sowing a week late beats sowing twice. Provider is the bush bean to try if you can't wait. It sprouts in cooler soil than most."]],
    regions: {
      west: "Wait for warm soil in mid to late May, even if frost is long gone. Slugs and cutworms go for the seedlings, so bait before they come up.",
      coast: "Grow bush beans in your warmest, most sheltered spot. If you want a climber, runner beans set pods in cool summers better than other pole beans.",
      east: "Both grow fast in the heat, but flowers drop in very hot, dry spells. Water deeply and mulch. Build the trellis to stand up to wind.",
      high: "Beans are a gamble here. Sow a quick bush bean after the last frost and keep row cover ready for cold nights."
    },
    varieties: [
      ["Bush beans", [
        ["Provider", "Sprouts in cooler soil than most. About 50 days.", "Oregon State pick"],
        ["Contender", "One of the earliest. Good for short seasons and late sowings.", "Short seasons"],
        ["Blue Lake 274", "Meaty round pods for eating fresh, canning or freezing.", ""],
        ["Royal Burgundy", "Purple pods that are easy to find and turn green when cooked.", ""],
        ["Cherokee Wax", "Yellow, stringless and early.", ""],
        ["Dragon's Tongue", "Flat yellow pods with purple streaks. Eat them fresh or shell them.", ""]]],
      ["Pole beans", [
        ["Blue Lake", "Round and stringless, and an old Oregon standard. Seed is often sold as FM-1K.", "Oregon State pick"],
        ["Kentucky Wonder", "A heavy cropper. Pick young, or leave some to dry.", "Oregon State pick"],
        ["Fortex", "Very long, thin pods that stay tender.", ""],
        ["Rattlesnake", "Purple-streaked pods. Takes heat well.", ""],
        ["Scarlet Runner", "A runner bean. Red flowers bring hummingbirds, and it copes with cool summers.", "Coast and west side"]]]
    ],
    pests: [
      ["Seed rot", "Nothing comes up.", "Wait for 60-degree soil and sow again with dry seed."],
      ["Slugs and seedcorn maggots", "Seedlings chewed off, or tunneled before they come up.", "Sow into warm soil so they grow past it quickly. Put out slug bait."],
      ["White mold", "White fuzz and slimy pods in crowded, damp rows.", "Give rows more air and water at the base in the morning."],
      ["Spider mites", "Leaves go speckled and yellow in hot, dry weather, mostly east of the Cascades.", "Keep plants watered."]
    ],
    harvest: [
      ["When to pick", "Pencil-thick, before you can see the seeds bulge. Every few days is best, because a plant with big pods stops making new ones."],
      ["Picking tip", "Stay out of wet plants. Bean diseases travel on your hands and sleeves."],
      ["Storing them", "About a week in a bag in the fridge. Blanch and freeze, or pressure can, the rest."]
    ],
    seed: true,
    faq: [
      ["Should I soak bean seeds before planting?", "No. Seeds that take up water too fast can crack or rot. Sow dry seed in moist soil that's at least 60 degrees."],
      ["Why are my bean flowers falling off?", "Usually heat above about 90 degrees or dry soil. Keep watering and new flowers will set once it cools off."],
      ["Why are my beans tough and stringy?", "They stayed on too long. Pick every few days, before the seeds swell."],
      ["Do pole beans need a trellis?", "Yes, one that's 6 to 8 feet tall. Corn or a fence works too, as long as it's sturdy."]
    ],
    gear: [["Provider bush bean seeds", "provider bush bean seeds"], ["Pole bean seeds", "pole bean seeds blue lake"], ["Bean trellis netting", "bean trellis netting"], ["Soil thermometer", "soil thermometer garden"]],
    sources: [
      OSU_VEG,
      ["Oregon State University Extension: An Educator's Guide to Vegetable Gardening (EM 9032)", AUTO + "EM9032.pdf"],
      WSU_VEG
    ]
  },
  pears: {
    with: "asian-pears",
    name: "European and Asian pear trees",
    title: "Pear & Asian Pear Trees",
    desc: "How to pick each kind, and which trees pollinate each other.",
    intro: "European pears, like Bartlett and Comice, turn soft and buttery. Asian pears stay crisp like an apple. The trees go in the ground on the same dates and want the same care, but you pick the fruit in opposite ways.",
    whichHead: "Which kind of pear?",
    compareHead: ["European pears", "Asian pears"],
    compare: [
      ["Texture", "Soft and buttery when ripe", "Crisp and juicy"],
      ["When to pick", "Full size but still hard", "Ripe on the tree, when it tastes sweet"],
      ["After picking", "Ripen indoors, some after a month in the fridge", "Eat right away"],
      ["Need a second tree?", "Yes, almost always", "Yes, for a good crop"],
      ["Thinning", "Only if the crop is heavy", "Every year, to one or two per cluster"],
      ["Harvest", "August into September", "August and September"],
      ["First fruit", "3 to 7 years", "3 to 7 years"]
    ],
    pick: [
      ["Your soil is heavy or wet", "Any pear. They put up with clay and wet ground better than most other fruit trees."],
      ["You're west of the Cascades and won't spray", "Ask for a scab-resistant European pear. WSU suggests Orcas and Rescue for western Washington."],
      ["You're in Central Oregon", "Oregon State ranks hardy Asian pears just behind apples for reliability there, ahead of European pears."],
      ["You don't want to fuss with ripening", "Asian pear. Pick it and eat it."]
    ],
    growHead: "Planting and care",
    steps: [
      "<strong>Plan for two trees.</strong> They need to be different varieties that flower at the same time. A neighbor's pear can count.",
      "<strong>Plant on your town's dates in full sun.</strong> Leave 12 to 15 feet between dwarf or semi-dwarf trees and 18 to 20 for full-size ones. Keep the graft, the bump low on the trunk, 2 to 3 inches above the soil.",
      "<strong>Water deeply for the first two summers.</strong> After that, a deep soak every two or three weeks in dry weather is usually enough.",
      "<strong>Thin the young fruit.</strong> For Asian pears, leave one or two fruits in each cluster, and do it within about six weeks of full bloom. It feels harsh, but you get bigger pears and a crop again next year.",
      "<strong>Prune in late winter.</strong> Take out crossing and dead branches and keep the middle open. Pears need less cutting than apples."
    ],
    extra: ["partners", "Which trees pollinate each other", [
      "Bartlett, Comice, Bosc and Anjou are common partners for each other. Bartlett and Seckel are the pair to avoid, since they don't pollinate one another.",
      "For Asian pears, Oregon State suggests at least two or three varieties, such as Shinseiki, Kosui, Hosui, Chojuro and 20th Century. Asian pears flower early. They overlap with some European pears, but a second Asian pear is the safer bet."]],
    regions: {
      west: "Both kinds do well. Scab is the main disease on European pears here. Fire blight is uncommon in the Willamette Valley.",
      east: "Hood River, Wenatchee and Yakima are pear country. Fire blight is the big risk, and it spreads fastest when it's warm and wet during bloom.",
      high: "Choose hardy, early kinds and skip low spots, because pears flower early and frost can take the crop. Avoid trees on quince roots, which aren't hardy enough."
    },
    varieties: [
      ["European pears", [
        ["Bartlett", "The classic for eating and canning. Ripens in a week or so on the counter, no chilling needed. August.", ""],
        ["Comice", "Often called the best-tasting pear. Needs a month in the fridge first. September.", ""],
        ["Bosc", "Brown and firm. Holds its shape when baked. September.", ""],
        ["Anjou", "Mild, and it keeps the longest, about four months cold. September.", ""],
        ["Seckel", "Tiny and very sweet. Late August into September.", ""]]],
      ["Asian pears", [
        ["Shinseiki", "Yellow, crisp and mild. August.", ""],
        ["Kosui", "Small and bronze. Oregon State calls it the best-tasting one for Central Oregon. August.", "Central Oregon pick"],
        ["Hosui", "Golden-brown and very juicy. September.", ""],
        ["Chojuro", "Brown skin and a butterscotch flavor. September.", ""],
        ["20th Century", "Yellow and tart-sweet. Also sold as Nijisseiki. September.", ""]]]
    ],
    pests: [
      ["Fire blight", "Shoot tips turn black and curl over like a cane.", "On a dry day, cut 8 to 12 inches below the damage. Clean the pruners between cuts."],
      ["Pear scab", "Dark spots on leaves, and rough or cracked fruit.", "Rake up fallen leaves. Choose a resistant variety if you're on the wet side."],
      ["Blossom blast", "Flowers and young shoots blacken in cool, wet springs. Asian pears get it often.", "Spray fixed copper before the buds open, and prune out dead twigs in summer."],
      ["Codling moth", "A worm tunneled to the core.", "Hang pheromone traps before bloom to time control, and pick up dropped fruit."],
      ["Pear slug", "Slimy dark grubs that strip the leaf down to its veins.", "Hose them off."]
    ],
    harvest: [
      ["Picking European pears", "Lift the pear until the stem bends. If it snaps off, it's ready, even though it's hard. Left on the tree, it goes mushy in the middle."],
      ["Ripening them", "Bartlett ripens at room temperature. Comice needs about a month in the fridge first, and Anjou about two. Then leave them out 3 to 10 days, until the neck gives when you press it."],
      ["Picking Asian pears", "Wait for the color to change, then taste one. When it's sweet, pick the rest."],
      ["Storing them", "Near freezing, Bartlett keeps 4 to 6 weeks, Bosc 7 to 10 weeks, Comice about 12 and Anjou about 18. In a normal fridge, expect roughly half that. Asian pears keep one to three months, depending on the variety."]
    ],
    faq: [
      ["Do I need two pear trees?", "Nearly always. Plant two varieties that flower together, but not Bartlett with Seckel. A neighbor's tree can do the job."],
      ["Can an Asian pear pollinate a European pear?", "Sometimes. Asian pears flower earlier, so it only works if the two overlap. Two of the same kind is safer."],
      ["Why are my pears brown and mushy in the middle?", "They ripened on the tree. Pick European pears hard and ripen them indoors."],
      ["Why are my Asian pears so small?", "The tree set too many. Thin each cluster to one or two when they're small."]
    ],
    gear: [["Bare-root pear tree", "pear tree live plant"], ["Asian pear tree", "asian pear tree live plant"], ["Fruit tree pruner", "bypass pruner fruit tree"], ["Fruit picker pole", "fruit picker pole"]],
    sources: [
      ["Oregon State University Extension: Growing Tree Fruits and Nuts at Home (EC 819)", AUTO + "EC819.pdf"],
      ["Oregon State University Extension: Picking and Storing Apples and Pears (FS 147)", AUTO + "FS147.pdf"],
      ["Oregon State University Extension: Selecting Fruit Tree Varieties for Central Oregon (EC 1622)", AUTO + "EC1622.pdf"],
      ["WSU Extension: Pacific Northwest Gardener's Handbook, home orchards", "https://extension.wsu.edu/pnw-gardeners-handbook/chapter-8-home-orchards/"]
    ]
  }
};
