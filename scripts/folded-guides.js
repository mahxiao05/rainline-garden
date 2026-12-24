/* Growing articles that now live on their plant's page (Dec 2026), so each plant has one full page instead of two thin ones.
 *
 * Key = plant id. `from` is the old article's slug: the build writes a 301 for it and points every link at the plant page.
 * `by` keeps the author's name on the parts they wrote. `sections` holds only what the plant page didn't already say:
 * [heading, HTML]. fig(n) places the old article's photos. Dates, spacing, feeding, harvest and pests stay in the plant
 * data files, so there's one copy of each fact. Checked again against the guides in scripts/sources.js when moved. */
module.exports = {
  garlic: {
    from: "planting-garlic-in-the-northwest", by: "jigmey-dorjee",
    sections: ({ link, fig }) => [
      ["How much garlic to plant", `<p>Each clove you plant grows into one whole head. So count backward from how much garlic you use. If you go through a head a week, that's about 50 heads a year, plus some extra to replant next fall. A pound of seed garlic usually plants somewhere around 40 to 80 cloves, depending on the variety. At 6 inches apart, a 4 by 8 foot bed holds roughly 100 to 120 plants.</p>`],
      ["Hardneck or softneck?", `<p>Hardneck garlic grows a stiff center stalk and sends up a curly flower stem called a scape in early summer. The cloves are bigger and easier to peel, and it handles cold winters well. Softneck garlic has no stiff stalk, stores longer and is the kind you can braid. Both grow well west of the Cascades. Hardnecks are the safer choice where winters are cold.</p>
<p>Porcelain hardnecks such as Music have big, easy-to-peel cloves. Rocambole types are known for rich flavor but don't store as long. Among softnecks, Inchelium Red, an heirloom found on the Colville Reservation in northeastern Washington, stores well. Silverskins keep the longest of all. Plant two or three side by side and you'll soon find the ones you like best in your soil.</p>
${fig(1)}`],
      ["If you missed fall", `<p>You can still plant in early spring, as soon as the soil can be worked, but the heads will be smaller. Some may come up as a single round bulb. Replant those in fall. <a href="${link("when-to-plant/shallots/")}">Shallots</a> go in on the same schedule.</p>`]
    ]
  },
  blueberries: {
    from: "growing-blueberries-in-the-northwest", by: "elaine-holloway",
    sections: ({ link }) => [
      ["Picking: wait a few more days", `<p>The most common harvest mistake is picking too soon. A berry turns fully blue several days before it's at its sweetest. Look for berries with no red or green left around the stem, and roll a cluster gently with your thumb: ripe berries drop into your hand and unripe ones hang on. Pick every few days, since a bush ripens its berries over several weeks rather than all at once. With early, mid and late varieties planted together, picking can run from early summer into September in the Willamette Valley.</p>`],
      ["Which buds are next year's fruit?", `<p>Fruit forms on last year's growth. In winter, the plump, rounded buds near the branch tips are next summer's flowers. The small, pointed buds lower down are leaf buds. Knowing the difference keeps you from cutting off the whole crop when you prune. Thin out short, twiggy growth in the center so light gets in.</p>`],
      ["Plenty of leaves, few berries", `<p>If a bush looks healthy but hardly fruits, it's usually too much shade, too much nitrogen, heavy pruning that removed last year's growth, or a young plant that just needs another year or two. If the plant tag says southern highbush, that's likely the reason: those bloom so early here that frost gets the flowers.</p>`],
      ["Growing blueberries in pots", `<p>If your soil is alkaline, heavy clay or full of tree roots, a large container works well. A full-size bush wants 15 to 20 gallons or a half barrel. The shorter half-high kinds do fine in 10 gallons or more. Use a potting mix made for acid-loving plants, or one that's mostly fine bark and peat with no lime in it. Pots dry out fast in summer, so water often. In a hard freeze, move the pot against the house or wrap it, since roots in a pot are much less protected than roots in the ground.</p>
<p>Not sure which bush to buy? See <a href="${link("articles/best-blueberries-for-the-northwest/")}">the best blueberries for the Northwest</a>.</p>`]
    ]
  },
  strawberries: {
    from: "growing-strawberries-in-the-northwest", by: "elaine-holloway",
    sections: ({ link }) => [
      ["Bare-root or potted?", `<p>Bare-root plants come in bundles in late winter and early spring. They're cheaper and settle in well if you plant them promptly. Spread the roots out in a fan so they don't bend upward in the hole, and check that the middle of the crown is level with the soil after you water. Potted plants are easier to handle and can go in later, but cost more. Set those at the depth they grew in the pot.</p>`],
      ["Picking for the best flavor", `<p>Pick berries when they're red all over, including the shoulders near the cap. Harvest in the cool of the morning, pinch the stem rather than pulling the berry, and leave the green cap on, which helps them keep. Don't wash them until you're about to eat them. June-bearers usually give you about four weeks of fruit, so pick every day or two at the peak.</p>`],
      ["Winter care", `<p>West of the Cascades, strawberries need little help in winter beyond good drainage. East of the Cascades and in the high desert, cover the plants with a few inches of loose straw once they've gone dormant after several hard frosts. It protects the crowns from deep cold and from freezing and thawing that can push them out of the ground. Pull the straw back in spring when new leaves start to grow, and keep some handy to throw over the plants if a late frost is forecast while they're blooming.</p>`],
      ["Strawberries in containers", `<p>Day-neutral varieties do best in pots, because they fruit all season and make few runners. Use a pot 10 to 18 inches deep that drains well. A 12-inch-wide pot holds up to four plants. Cut off every runner, since it has nowhere to root and only weakens the plant. Water often in summer and feed lightly while they're fruiting.</p>
<p>For names to look for at the nursery, see <a href="${link("articles/best-strawberries-for-the-northwest/")}">the best strawberries for the Northwest</a>.</p>`]
    ]
  },
  raspberries: {
    from: "growing-raspberries-in-the-northwest",
    sections: ({ fig }) => [
      ["Summer-bearing or fall-bearing?", `<p><strong>Summer-bearing</strong> raspberries fruit once, in late June and July, on last year's canes. They give the biggest single crop, so they're the ones for jam and freezing. Meeker and Tulameen are long-time Northwest favorites, and Cascade Delight resists root rot.</p>
<p><strong>Fall-bearing</strong> kinds, often sold as everbearing, fruit in late summer and fall on the tips of this year's canes. Heritage and Caroline are common picks. They're simpler to prune. In the coolest coastal and mountain gardens, fall rain and early frost can cut the harvest short.</p>
<p>Many gardeners plant some of each to stretch the season from early summer to the first frost.</p>
${fig(1)}`],
      ["A simple trellis", `<p>Canes flop when they're loaded with fruit. For summer-bearers, set a strong post at each end of the row. Run a wire near the top, about 5½ to 6 feet up, and a second one at about knee height that you can lift off, so it's easy to tuck new canes in. Shorter fall-bearing canes only need something to keep them from falling over. Put the trellis in when you plant, because it's much harder to add later.</p>`],
      ["Freezing them", `<p>Raspberries don't keep long. Spread extras in a single layer on a tray, freeze until hard, then tip them into bags. That way they stay separate instead of freezing into a block.</p>`],
      ["When an old patch slows down", `<p>Even a well-kept patch gets crowded and less productive after many years, or picks up root rot or a virus that makes canes weak and berries crumbly. Usually the best answer is a fresh start. Buy new, certified disease-free plants and put them in a new, well-drained spot. Digging up suckers from a tired patch tends to bring its problems along.</p>`]
    ]
  },
  potatoes: {
    from: "growing-potatoes-in-the-northwest", by: "jigmey-dorjee",
    sections: () => [
      ["Early, mid or late?", `<p>Seed potato catalogs sort varieties by how long they take. Early varieties are ready in roughly 70 to 90 days and are the ones to grow for new potatoes in summer, or where the season is short. Midseason and late varieties take longer, but give bigger yields and usually store better through winter.</p>
<p>Texture matters too. Yukon Gold and other yellow-fleshed potatoes are all-purpose. Russets are dry and fluffy, the classic baker and fry potato. Red-skinned and fingerling potatoes are waxy and hold their shape in potato salad.</p>`],
      ["When to dig", `<p>For new potatoes, start gently digging around the edges of the plants a couple of weeks after they flower. Take a few and leave the rest to grow. For storage potatoes, wait until the vines have yellowed and died back, then leave the potatoes in the ground about two more weeks so their skins toughen. Dig on a dry day, and handle them gently. Keep stored potatoes away from onions, and check them every few weeks for any that are going soft.</p>`],
      ["If the bed used to be lawn", `<p>Wireworms are thin, shiny, orange-brown larvae that drill narrow holes through potatoes. They're especially common where there was grass in the last couple of years. If you're turning lawn into a garden, plant something else there for a year or two first, and dig potatoes promptly once they're ready.</p>`],
      ["Potatoes in bags", `<p>No bed space? Fabric grow bags of 10 gallons or more work well. Put a few inches of potting mix in the bottom, set two or three seed pieces on top, and cover with a few more inches. As the plants grow, add more mix until the bag is nearly full. Water often, since bags dry out quickly. At harvest, tip the bag out onto a tarp. It's the easiest potato digging you'll ever do.</p>`]
    ]
  },
  peas: {
    from: "growing-peas-in-the-northwest", by: "jigmey-dorjee",
    sections: ({ link }) => [
      ["Shelling, snap or snow?", `<p><strong>Shelling peas</strong>, also called English or garden peas, are grown for the round peas inside. Pick them when the pods are plump and still bright green.</p>
<p><strong>Snap peas</strong> have thick, sweet pods you eat whole, peas and all. Pick them round and full but still crisp.</p>
<p><strong>Snow peas</strong> are picked flat, before the peas swell. Oregon Sugar Pod II is an Oregon-bred snow pea that's widely grown here.</p>
<p>Each kind comes in tall vines that need a 5 to 6 foot trellis, and in bush types that grow 2 to 3 feet. Bush types still do better with a short fence or twiggy branches to lean on. Oregon State's breeding program produced several of the varieties sold today, including Oregon Sugar Pod II and the snap pea Cascadia. If you're sowing in April or May on the west side, look for one that resists enation virus.</p>`],
      ["Why didn't my peas come up?", `<p>If you sowed a row and only a few plants appeared, the usual suspects are cold, wet soil that rotted the seed, birds or mice digging it up, or slugs eating the shoots the moment they broke the surface, which can look like nothing came up at all. Next time, wait for soil that crumbles rather than smears, cover the row until the seedlings are a few inches tall, and put out <a href="${link("articles/slugs/")}">slug bait</a> the day you sow.</p>`],
      ["A second crop in fall?", `<p>West of the Cascades, you can sow peas again in mid to late summer for a fall harvest. It's less reliable than spring: seeds can struggle in hot soil, and powdery mildew is more common. Choose a mildew-resistant variety, sow where there's some afternoon shade, and keep the row moist until the seedlings are up.</p>`],
      ["Pea shoots in winter", `<p>The tender tips of young pea plants are good to eat, and they're easy to grow even in winter. Sow pea seeds thickly in a tray of potting mix on a sunny windowsill or under a grow light, and cut the shoots when they're 4 to 6 inches tall.</p>`],
      ["Freezing peas", `<p>Shell them, blanch in boiling water for a minute or two, cool quickly in ice water, drain, and freeze in bags. Snap and snow peas can be frozen the same way after trimming the ends.</p>`]
    ]
  },
  onions: {
    from: "growing-onions-in-the-northwest",
    sections: ({ link }) => [
      ["Seeds, sets or starts?", `<p><strong>Seeds</strong> give you the most varieties and cost the least. They're also the slowest. <a href="${link("articles/starting-seeds-indoors/")}">Start them indoors</a> in January or February, about 10 weeks before you plan to set them out. Trim the seedlings to 3 or 4 inches whenever they get floppy.</p>
<p><strong>Sets</strong> are small dry bulbs grown the summer before. They're the easiest to plant. Pick ones smaller than a dime across, because bigger sets tend to send up a flower stalk instead of making a bulb. Sets often aren't labeled by day length, so you have less control over what you're getting.</p>
<p><strong>Starts</strong> are bundles of young plants sold in early spring, usually labeled by day length. They can make full-size bulbs without the wait of growing from seed.</p>`],
      ["Onion maggots", `<p>In much of the Northwest, the onion maggot is the main pest. A small fly lays eggs at the base of the plants in spring, and the white maggots tunnel into the bulbs and can kill young plants outright. Cover the bed with row cover right after planting and keep it sealed at the edges through late spring. Plant somewhere other than where any onion-family crop grew last year, and throw out damaged plants.</p>`],
      ["Walla Walla Sweets", `<p>Commercial growers raise the Northwest's own famous onion differently from most: it's sown in late summer, spends the winter in the field and is pulled in early summer. You can grow it that way too, or plant spring starts and harvest later in summer. Either way it's mild and juicy but doesn't keep long, so eat those first.</p>`]
    ]
  },
  dahlias: {
    from: "growing-dahlias-in-the-northwest", by: "elaine-holloway",
    sections: ({ link, fig }) => [
      ["Picking a type", `<p>Catalogs sort dahlias by flower form. <strong>Ball</strong> and <strong>pompon</strong> dahlias are tight, round globes, great for cutting. <strong>Decorative</strong> dahlias have broad, flat petals and range from small to the giant "dinnerplate" types. <strong>Cactus</strong> dahlias have narrow, rolled petals that give a spiky look. <strong>Single</strong>, <strong>collarette</strong> and <strong>anemone</strong> types have an open center, which <a href="${link("articles/native-pollinator-garden/")}">bees</a> can reach.</p>
<p>The giant dinnerplates need sturdy staking and tend to produce fewer flowers. Smaller ball, pompon and decorative types usually bloom more. If you want a lot of flowers for the house, start there.</p>
${fig(1)}`],
      ["Trapping earwigs", `<p>Earwigs chew ragged holes in petals at night and hide inside the flowers by day. Lay rolled-up newspaper or a short piece of hose near the plants and shake them out each morning.</p>`],
      ["Making cut flowers last", `<p>Cut in the cool of the morning and choose blooms that are almost fully open, since dahlias don't open much more once cut. Strip the lower leaves and put the stems straight into water. Many growers then stand the cut ends in a few inches of hot water for about an hour, which seems to help the stems take up water. Change the vase water every day or two.</p>`],
      ["Dividing and labeling tubers", `<p>You can divide large clumps to make more plants. Each piece needs part of the crown, the base of the old stem, with at least one eye, the small bump where the new shoot will grow. A tuber without an eye won't sprout, no matter how plump it is. Eyes are easier to see in spring, once they start to swell. Use a clean, sharp knife and let the cut surfaces dry for a day.</p>
<p>Label everything. Tie a tag to each plant while it's still blooming, because after frost they all look the same.</p>`]
    ]
  },

  /* No old article behind these: extra detail for plants whose pages were thin. */
  leeks: { sections: ({ link }) => [
    ["Leeks for winter: the west-side calendar", `<p>The dates above get you leeks by fall. For winter and early spring, west of the Cascades, you have a lot more room. Sow seed from the end of February through March, then move the seedlings to the garden any time from May to early August. Those plants are ready from November into April. Leeks take cold down to about 5°F, so most west-side winters won't hurt them.</p>
<p>That makes them a handy second crop. When you pull garlic or early potatoes in July, the empty bed is just right for leek seedlings.</p>`],
    ["Use them before they bolt", `<p>A leek doesn't go dormant or form a bulb. It keeps growing slowly all winter, then sends up a flower stalk in spring, and the middle turns woody. Dig the last of them by April. If you want the bed back sooner, dig them all and freeze sliced leeks for soup.</p>`],
    ["Which kind for which season", `<p>King Richard is quick, so eat it in fall. For leeks that stand through winter, look for Bandit, Tadorna, Blue Solaise or Giant Musselburgh. For other vegetables that hold through the cold, see <a href="${link("articles/fall-and-winter-vegetable-garden/")}">fall and winter vegetable gardening</a>.</p>`]
  ] },
  shallots: { sections: ({ link }) => [
    ["Shallots or onions?", `<p>If your onions never last until spring, try shallots. They store longer than onions, and they skip the part that trips most people up, since there's no seed to start in January. You plant a bulb in fall and dig a cluster the next summer. Overwintering bulbs take cold down to somewhere around 5 to 10°F.</p>`],
    ["When they're ready", `<p>In west-side gardens, fall-planted shallots are ready in June or July. Look for bulbs 1 to 2 inches across with a firm, richly colored skin. If it's wet when you dig them, dry them indoors or under a roof, out of the sun and with good airflow, until the skins are papery. Then trim the tops and roots.</p>`],
    ["Replanting your own", `<p>You can save some of your best shallots to plant again in fall. Look them over first and leave out any that are soft or moldy. White rot and other onion diseases travel on the bulbs, and once white rot is in a bed it can stay for decades. If you had disease this year, buy clean bulbs and use a different bed.</p>
<p>Shallots and <a href="${link("when-to-plant/garlic/")}">garlic</a> go in at the same time and want the same care, so it's easy to plant them side by side. Just don't follow one with the other the next year.</p>`]
  ] },
  "fava-beans": { sections: ({ link }) => [
    ["Fall or spring?", `<p><strong>West of the Cascades you get two chances.</strong> Seeds sown from late September into October, the earlier the better, sit through winter as short plants and give fresh beans in May and June. A spring sowing goes in as soon as the soil can be worked, and it's ready a few weeks later.</p>
<p>Fall plants handle cold down to about 15 to 20°F. A colder snap than that can kill them, so in a frosty spot, sow in spring or keep some seed back in case. East of the mountains and in the high desert, stick with spring.</p>`],
    ["Fresh or dry", `<p>For fresh eating, pick while the pods are green and the beans are full. If you'd rather have dry beans, leave the pods on the plant until they turn dark and brittle, usually in July or August for fall-sown plants. Then shell them and finish drying indoors.</p>`],
    ["Using favas to feed the soil", `<p>Favas also make a good cover crop. Cut the plants when they start to bloom, chop them and dig them in, then wait at least two weeks before planting vegetables there. You can't have it both ways, though: once you let the beans fill out, much of the nitrogen goes into the beans. More in <a href="${link("articles/winter-cover-crops/")}">winter cover crops</a>.</p>`]
  ] },
  artichokes: { sections: () => [
    ["Will they come back where you live?", `<p>In the western valleys and on the coast, yes, if the soil drains well and you mulch the crowns. Oregon State lists artichokes as unsuitable for the high country and for the Columbia and Snake River valleys as a lasting plant. You can still grow Imperial Star there as an annual: start seed indoors in late winter, about eight weeks before planting, and count on one season.</p>`],
    ["Give them more room than you think", `<p>A small plant in a 4-inch pot turns into something 3 to 5 feet across. Three or four plants are plenty for most families. Put them where you won't need to move them, at the back of a bed or along a fence, since they shade whatever is behind them.</p>`],
    ["Cut early, not late", `<p>Harvest while the bud is still completely closed. Once the scales start to spread, the heart gets tough and hairy. If you miss one, leave it. The purple flower is worth having, and bees love it.</p>`]
  ] },
  lavender: { sections: () => [
    ["Two times to prune, and what each one does", `<p>You'll read different advice on this, because both work. The trim <strong>right after the first bloom</strong> takes off the spent stems and keeps the plant round. The bigger shaping cut is safest in <strong>early March</strong>, once the hard freezes are past and before new growth takes off.</p>
<p>Avoid a hard cut in fall. It pushes out soft new growth just as the cold arrives. And don't cut before the flowers open in early summer, or you'll cut off the year's bloom.</p>`],
    ["Leave air between plants", `<p>It's tempting to pack lavender in tight for a hedge. In our damp winters, crowded plants stay wet and pick up fungal disease. Leave 2 to 3 feet between plants, and 3 feet or more between rows.</p>`]
  ] }
};
