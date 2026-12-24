/* Second batch of hand-written articles (same fields as articles.js). */
const win = (D, P, slug, id, kind) => {
  const p = P.plan(D, P.findPlace(D, slug));
  const r = p.crops.find(x => x.crop.id === id);
  const w = r.windows.find(x => x.kind === (kind || "spring")) || r.windows[0];
  return { range: P.fmtRange(w.start, w.end), indoor: r.indoor ? P.fmtRange(r.indoor.start, r.indoor.end) : null };
};

module.exports = [
  {
    slug: "starting-seeds-indoors",
    topic: "timing", icon: "seed-tray",
    author: "jigmey-dorjee",
    title: "Starting Vegetable Seeds Indoors: A Northwest Timeline",
    description: "Onions in late winter, peppers next, tomatoes last. A Northwest seed-starting timeline and the light setup that keeps seedlings stocky.",
    crops: ["tomatoes", "peppers", "eggplant", "broccoli", "cabbage", "lettuce", "kale"],
    published: "2026-10-14",
    quick: () => [
      ["When", "Count back from your planting-out date, not the last frost, and don't start too early."],
      ["Worth it", "Tomatoes, peppers, eggplant, onions and leeks. Sow root crops, peas and beans outside."],
      ["Light", "LED shop lights a few inches above the seedlings, 14 to 16 hours a day."]
    ],
    body: ({ D, P, link, fig }) => {
      const t = win(D, P, "portland-or", "tomatoes"), pe = win(D, P, "portland-or", "peppers"), b = win(D, P, "portland-or", "broccoli");
      const tb = win(D, P, "bend-or", "tomatoes"), ts = win(D, P, "seattle-wa", "tomatoes");
      return `
<p>Some crops need more time than a Northwest summer gives them. Tomatoes, peppers and eggplant are the big three: if you sow them outside, they won't ripen before fall. Starting seeds indoors gives them a head start of six to ten weeks, and it opens up hundreds of varieties you'll never find as nursery starts.</p>
<h2>When to start</h2>
<p>Count back from the date you'll plant outside, not from the last frost. Rainline Garden works this out for each town. For Portland:</p>
<ul>
<li><strong>Peppers:</strong> start indoors ${pe.indoor}, plant out ${pe.range}.</li>
<li><strong>Tomatoes:</strong> start indoors ${t.indoor}, plant out ${t.range}.</li>
<li><strong>Broccoli:</strong> start indoors ${b.indoor}, plant out ${b.range}.</li>
</ul>
<p>Other towns shift a lot. Tomatoes start indoors ${ts.indoor} in Seattle and ${tb.indoor} in Bend. Check your own dates on the <a href="${link("")}">planner</a>, or build a dated list with <a href="${link("my-garden/")}">My garden plan</a>.</p>
<p>Starting too early is the most common mistake. Seedlings that wait too long indoors get tall, weak and rootbound. It's hard to resist when you're itching to garden in February, but a tomato started in early April and planted out in May will usually outgrow one started in February that sat in a pot for three months.</p>
<h2>What's worth starting yourself (and what isn't)</h2>
<p>Not everything needs a head start. Tomatoes, peppers, eggplant, onions and leeks benefit the most, because they're slow. Broccoli, cabbage, cauliflower, kale and lettuce are easy to start indoors and give you a few weeks' jump on slugs. Squash, cucumbers and melons can be started indoors, but only about three to four weeks ahead; their roots resent being disturbed, so sow them in individual pots.</p>
<p>Some crops are better sown straight into the garden. Carrots, beets, radishes, parsnips and other root crops don't transplant well, and the roots fork or stunt if moved. Peas, beans and corn grow so fast from seed outdoors that starting them indoors rarely gains much.</p>
<p>If you only have room for one tray, fill it with tomatoes and peppers. Those are the varieties where nursery choice is most limited, and where starting your own lets you pick ones bred for short, cool seasons.</p>
<h2>What you need</h2>
<ul>
<li><strong>Seed-starting mix.</strong> It's lighter and cleaner than garden soil or regular potting soil, which helps prevent seedling diseases.</li>
<li><strong>Containers with drainage.</strong> Cell trays, small pots or recycled yogurt cups with holes punched in the bottom all work.</li>
<li><strong>Light.</strong> A sunny Northwest window in March isn't enough, and seedlings stretch toward it. Simple LED shop lights hung a few inches above the seedlings, on for about 14 to 16 hours a day, grow far sturdier plants. Raise the lights as the plants grow.</li>
<li><strong>Warmth for sprouting.</strong> Tomatoes and especially peppers sprout faster in warm soil. A seedling heat mat helps a lot in a cool house. Take trays off the mat once most seeds are up.</li>
</ul>
${fig(1)}
<h2>Sowing and growing on</h2>
<ol>
<li>Moisten the mix before filling containers. It should feel like a wrung-out sponge.</li>
<li>Sow two or three seeds per cell at the depth on the packet, usually two to three times the seed's width.</li>
<li>Cover with a clear lid or plastic wrap until seeds sprout, then remove it so air can move.</li>
<li>Thin to the strongest seedling by snipping the others with scissors.</li>
<li>Water from the bottom when the surface feels dry, and keep a small fan nearby on low. Moving air makes stems stronger and helps prevent damping off, a fungus that makes seedlings collapse at the soil line.</li>
<li>Move tomatoes and peppers to bigger pots when they have a couple of true leaves. Tomatoes can be buried up to their first leaves; they'll grow roots along the buried stem.</li>
</ol>
<h2>Feeding seedlings</h2>
<p>Seed-starting mix contains very little fertilizer, which is good for sprouting but means seedlings start to go hungry after a few weeks. Once they have their first true leaves (the second set of leaves, which look like the plant's real leaves), water them every week or so with a liquid fertilizer mixed at half the label strength. When you move them up to bigger pots, use a potting mix that contains some fertilizer.</p>
<h2>When seedlings don't look right</h2>
<p><strong>Tall, pale and floppy</strong> almost always means not enough light. Lower the lights so they're just a few inches above the leaves, or add a second light. Leggy tomatoes can be rescued by burying the stem deeper when you transplant them. Leggy peppers and brassicas can't, so it's better to prevent it.</p>
<p><strong>Collapsing at the soil line</strong> is damping off. Once a seedling falls over, it won't recover. Remove the affected ones, let the surface dry out a bit between waterings, keep the fan running, and next time start with fresh mix and clean containers.</p>
<p><strong>Yellowing lower leaves</strong> after a few weeks usually means they need food. <strong>Purple undersides</strong> on tomato leaves often mean the room or the roots are too cold. <strong>White, crispy patches</strong> after a day outdoors are sunscald from skipping hardening off; the plant usually grows past it.</p>
<p>Keep a simple note of when you sowed, when they came up, and when you planted out. By your second or third year, you'll have your own timeline that fits your house and your garden better than any chart.</p>
<h2>Harden them off</h2>
<p>Seedlings raised indoors have never felt sun, wind or a cool night. About a week before planting out, set them outside in a sheltered spot for an hour or two, then a little longer each day, until they're out all day and night. Skipping this step is how good seedlings get scorched or stunted in their first week in the garden. The <a href="${link("glossary/#hardening-off")}">glossary</a> has more.</p>`;
    }
  },
  {
    slug: "native-pollinator-garden",
    topic: "flowers", icon: "bee",
    author: "elaine-holloway",
    title: "Native Plants for a Northwest Pollinator Garden",
    description: "Red-flowering currant in March, asters in October: Northwest natives that keep bees and hummingbirds fed from late winter to fall.",
    crops: ["sunflowers", "dahlias"],
    published: "2026-10-14",
    quick: () => [
      ["Plant", "Natives that bloom from late winter to fall, like red-flowering currant, yarrow and Douglas aster."],
      ["When", "In fall, so winter rain settles them in. Water through the first summer."],
      ["Nests", "Leave some bare soil and standing stems, and keep insecticides off flowers."]
    ],
    body: ({ link }) => `
<p>A garden full of pollinators is a garden full of fruit. Bees, flies, butterflies and hummingbirds move pollen for squash, berries, apples and many other crops. The Northwest is home to hundreds of native bee species, and native plants are what they evolved with. Even a small border of natives next to the vegetable bed makes a difference.</p>
<h2>Who's actually visiting your garden</h2>
<p>When people picture a pollinator they usually think of honeybees, but in a Northwest garden much of the work is done by native bees you may never have noticed. Bumble bees are some of the most valuable. They can fly in cool, cloudy weather that keeps honeybees in the hive, which matters a lot in a drizzly west-side spring when fruit trees and blueberries are blooming. They also "buzz pollinate," shaking pollen loose by vibrating their flight muscles, which is especially good for blueberries and tomatoes.</p>
<p>The blue orchard mason bee, a small, shiny, dark blue native bee, flies for just a few weeks in early spring and is an excellent pollinator of apples, pears and cherries. Add sweat bees, mining bees, leafcutter bees, hover flies (the small striped flies that hover in place over flowers) and butterflies, and a single garden can host dozens of species over a season. Many are tiny, and most are solitary and gentle; they don't defend a hive the way honeybees and wasps do.</p>
<h2>Plan for bloom from late winter to fall</h2>
<p>Pollinators need food all season, not just in June, so pick plants that flower at different times. Here are reliable natives, roughly in bloom order:</p>
<ul>
<li><strong>Red-flowering currant</strong> (<em>Ribes sanguineum</em>). A shrub with hanging pink flowers in late winter and early spring. One of the first hummingbird foods of the year.</li>
<li><strong>Oregon grape</strong> (<em>Mahonia aquifolium</em>). Oregon's state flower. Bright yellow spring flowers that native bees love, followed by tart blue berries.</li>
<li><strong>Camas</strong> (<em>Camassia</em>). Spring bulbs with tall spikes of blue flowers. They grow well in spots that are wet in winter.</li>
<li><strong>Western columbine</strong> (<em>Aquilegia formosa</em>). Red and yellow spring flowers for hummingbirds, happy in part shade.</li>
<li><strong>Mock orange</strong> (<em>Philadelphus lewisii</em>). A shrub covered in fragrant white flowers in early summer.</li>
<li><strong>Oregon sunshine</strong> (<em>Eriophyllum lanatum</em>). A tough, drought-tolerant perennial with yellow daisy flowers through early summer.</li>
<li><strong>Yarrow</strong> (<em>Achillea millefolium</em>). Flat clusters of small flowers that suit many small bees and beneficial insects. Very drought tolerant once established.</li>
<li><strong>Goldenrod</strong> (<em>Solidago</em>) and <strong>Douglas aster</strong> (<em>Symphyotrichum subspicatum</em>). Late summer and fall flowers when little else is blooming.</li>
</ul>
<p>Garden sunflowers and single-flowered dahlias are also great additions near the vegetables. <a href="${link("when-to-plant/flowers/")}">See flower planting times</a>.</p>
<h2>Planting tips</h2>
<ul>
<li><strong>Plant in fall.</strong> Northwest fall and winter rain settles natives in without much watering, and they're ready to grow in spring.</li>
<li><strong>Group the same plant together.</strong> A patch of one kind of flower is easier for bees to find and work than single plants scattered around.</li>
<li><strong>Water the first summer.</strong> Even drought-tolerant natives need regular water in their first dry season. After that, most need little or none.</li>
<li><strong>Buy from native plant nurseries or native plant sales,</strong> which often carry local forms of these species.</li>
</ul>
<h2>Leave room for nests</h2>
<p>Flowers are only half of what pollinators need. Most native bees nest in the ground, in small patches of bare, undisturbed soil. Others, like the mason bees that pollinate fruit trees in spring, nest in hollow stems and holes in wood.</p>
<ul>
<li>Leave a sunny patch of bare soil unmulched.</li>
<li>In fall, leave some flower stalks standing instead of cutting everything down. Many insects overwinter in them.</li>
<li>Avoid insecticides on or near flowering plants. If you must treat a pest, spray in the evening when bees aren't flying, and never on open flowers.</li>
</ul>
<p>If you put up a mason bee house, keep it clean. Nesting tubes reused year after year build up mites, fungus and parasitic wasps that can wipe out the bees. Use paper tube liners or removable wooden trays that you replace or clean each year, hang the house facing east or south under an overhang so it gets morning sun and stays dry, and make sure there's bare, damp mud nearby: mason bees use it to seal each egg chamber.</p>
<h2>No room for a border?</h2>
<p>A pollinator garden doesn't need to be big. A few large pots of yarrow, Oregon sunshine or annual flowers on a balcony will feed bees all summer. In the vegetable garden, let a few herbs flower: oregano, thyme, chives and cilantro in bloom draw in small bees and hover flies, and the hover fly larvae eat aphids. Let a couple of kale or broccoli plants bolt in spring and the yellow flowers will be covered in bees.</p>
<p>The lawn can help too. Letting clover and other low flowers bloom, and mowing a little less often, adds a surprising amount of food in a season. A shallow dish of water with a few stones for bees to land on gets plenty of visitors in a dry August.</p>
<h2>A note on "bee-friendly" plants from the store</h2>
<p>Some nursery plants are labeled as good for pollinators but are double-flowered varieties bred for extra petals. Many double flowers have little or no pollen or nectar that bees can reach. When choosing ornamentals, look for single flowers with an open center where you can see the pollen, like single dahlias, cosmos and asters. And if you can, ask the nursery whether plants were treated with systemic insecticides, which can end up in the pollen and nectar.</p>`
  },
  {
    slug: "winter-cover-crops",
    topic: "soil", icon: "cover-crop",
    author: "elaine-holloway",
    title: "Winter Cover Crops for Northwest Vegetable Beds",
    description: "Crimson clover, fava beans or cereal rye sown in early fall hold bare soil through the winter rain and feed it by spring.",
    crops: ["fava-beans", "garlic"],
    published: "2026-10-14",
    quick: () => [
      ["What", "Crimson clover, Austrian winter peas, fava beans or cereal rye."],
      ["When", "Late summer to about early October west of the Cascades; earlier on the east side."],
      ["Spring", "Cut when legumes start to flower, then wait two to three weeks before planting."]
    ],
    body: ({ link }) => `
<p>West of the Cascades, a bare vegetable bed spends the winter getting pounded by rain. That rain compacts the surface, washes away fine soil and leaches nutrients down past where roots can reach. A cover crop sown in early fall protects that bed all winter, and in spring you turn it into food for the soil.</p>
<h2>What a cover crop does</h2>
<ul>
<li><strong>Protects the soil</strong> from heavy rain and erosion.</li>
<li><strong>Adds organic matter</strong> when you turn it under, which improves drainage in clay and water-holding in sandy soil.</li>
<li><strong>Holds onto nutrients</strong> that would otherwise wash away over winter.</li>
<li><strong>Adds nitrogen</strong>, if you grow a legume such as clover, peas or favas.</li>
<li><strong>Smothers winter weeds.</strong></li>
</ul>
<h2>Good choices for Northwest gardens</h2>
<ul>
<li><strong>Crimson clover.</strong> A legume with striking red flowers in spring. Easy for home gardens and fixes nitrogen.</li>
<li><strong>Austrian winter peas.</strong> A cold-hardy legume, often sown mixed with a grain for support.</li>
<li><strong>Fava beans.</strong> Large-seeded and easy to sow by hand. Grow them as a cover crop, or let some mature for a spring harvest. <a href="${link("when-to-plant/fava-beans/")}">See fava bean timing</a>.</li>
<li><strong>Cereal rye.</strong> Very hardy and great at holding soil and smothering weeds, but it grows tall and tough in spring. Cut it early.</li>
</ul>
<p>A mix of a legume and a grain, like peas with cereal rye, combines nitrogen with lots of organic matter.</p>
<h2>When to sow</h2>
<p>Sow as early in fall as you can clear a bed, ideally from late summer through about early October west of the Cascades. Legumes in particular need time to establish before the cold. Late sowings still help, but give less growth. In colder east-side areas, sow earlier, and choose very hardy options like cereal rye.</p>
<p>Scatter the seed over loosened soil, rake it in lightly, and water if the fall rains haven't started. Covering seed with a thin layer of soil also keeps birds from eating it.</p>
<h2>How much seed, and how to sow it</h2>
<p>Cover crop seed is sold by the pound at farm stores and many garden centers, and some seed companies sell small bags of mixes for home gardens. Seeding rates are printed on the bag, and it's worth following them, but as a rough guide small-seeded crops like crimson clover go on thinly, a few ounces per 100 square feet, while large seeds like favas and peas need several times that by weight. A 4 by 8 foot raised bed doesn't need much of anything.</p>
<p>Legume seed often comes with, or can be bought with, an "inoculant": a powder containing the soil bacteria that form nodules on legume roots and capture nitrogen from the air. In beds where peas, beans or clover have grown before, the bacteria are usually already there. In a new bed, inoculating is cheap insurance. Dampen the seed slightly, toss it with the powder and sow right away.</p>
<h2>How much nitrogen do you really get?</h2>
<p>Legumes don't make nitrogen from nothing. The bacteria in their root nodules pull it from the air, and the plant stores it in its leaves and stems. If you dig up a healthy fava or pea plant in spring, the little pink nodules on the roots are a good sign the bacteria are working. Most of the nitrogen is in the green growth, not the roots, so it only reaches next year's crops if you turn the tops back into the soil or compost them. Let the plants grow as long as you can before cutting them; a cover crop cut in February has much less to give than one cut in April.</p>
<h2>Turning it under in spring</h2>
<p>Cut or turn the cover crop under in spring, ideally when legumes start to flower and before any of it sets seed. Chop it with a spade or cut it at the base, then dig or fork it into the top few inches of soil. Give it two to three weeks to break down before planting. Fresh green material can tie up nitrogen and get in the way of small seeds for a short time, and rotting plant matter attracts seedcorn maggots, which tunnel into bean, corn and squash seeds.</p>
<p>If digging a whole bed sounds like too much work, there's a no-dig option. Cut the cover crop at ground level, leave the cut plants lying on the surface as mulch, and plant transplants through it. This works best with crops that don't regrow after cutting, like favas and peas cut in flower. Cereal rye regrows if cut too early, so cut it once it has headed out, or pull it.</p>
<p>Be ready to deal with it on time. Cereal rye left too long gets chest-high and woody, and crimson clover that goes to seed will come back as a weed. In a wet Northwest spring the soil can stay too soggy to dig for weeks, so many gardeners cut their cover crop in March or early April and let it lie, then dig it in once the soil dries.</p>
<p>No room for a cover crop? A thick layer of shredded leaves or straw over the bed also protects the soil through winter. Garlic, which goes in each fall, can share space with mulch too. See <a href="${link("when-to-plant/garlic/")}">how to plant garlic</a>.</p>`
  },
  {
    slug: "watering-vegetables-in-dry-summers",
    topic: "soil", icon: "watering",
    author: "elaine-holloway",
    title: "How Much to Water Vegetables in a Dry Northwest Summer",
    description: "Northwest summers are close to rainless from July to September. How much vegetables need each week, and drip, soaker hose or hand watering.",
    crops: ["tomatoes", "summer-squash", "beans", "lettuce", "cucumbers"],
    published: "2026-10-14",
    quick: () => [
      ["How much", "About an inch a week, rain included; more in heat, sandy soil and wind."],
      ["How", "Deep soaks once or twice a week, at the base of the plants, in the morning."],
      ["Save water", "2 to 3 inches of mulch once the soil has warmed."]
    ],
    body: ({ link }) => `
<p>If you've just moved to the Northwest, summer is a surprise. You spend November to May wondering if it will ever stop raining, and then sometime in early July it just does. July and August are usually among the driest months of the year, west of the Cascades and even more so east of them, and your vegetables are growing their fastest exactly when the rain disappears.</p>
<p>If you've gardened here a while, you probably know the other side of it too: the tomato that cracked after a heavy soak, the lettuce that bolted in a week of heat, the squash leaves flopping at 4 p.m. and perking up by morning. Most of those come down to how, and how evenly, the garden gets watered.</p>
<h2>How much</h2>
<p>A common rule of thumb is about an inch of water a week for an established vegetable garden, from rain and watering combined. Hot spells, sandy soil, windy sites and the dry east side all push that number up. Large, fruiting plants like squash and tomatoes drink more than small leafy crops.</p>
<p>Don't rely on the rule alone. Push a finger or a trowel two or three inches into the soil next to your plants. If it's dry at that depth, it's time to water.</p>
<h2>What does "an inch" look like?</h2>
<p>Most of us have no idea how much water our sprinkler or hose actually puts down, and it's easy to find out. Set a few empty tuna cans or other straight-sided containers around the bed, run your sprinkler as usual, and time how long it takes for them to fill to an inch. You may be surprised: many people find their usual 15-minute evening watering puts down only a fraction of that.</p>
<p>For soaker hoses and drip lines, the can trick doesn't work, so check the soil instead. Water as usual, wait an hour, then dig a small hole a few inches from a plant. If the soil is moist 6 inches down, you watered deeply enough. If it's dry below the top inch or two, run it longer next time. Once you know, write the time down, and you won't have to guess again.</p>
<p>As a rough guide, an inch of water over a 4 by 8 foot bed is about 20 gallons.</p>
<h2>Water deeply, less often</h2>
<p>A long soak once or twice a week is better than a quick sprinkle every day. Deep watering pushes moisture down where roots can follow it, so plants handle hot days better. Light daily watering keeps the roots near the surface, where they dry out first.</p>
<p>Seeds and newly planted seedlings are the exception. Keep the top inch moist until they're established, which can mean watering every day in warm weather.</p>
<h2>Water at the base, in the morning</h2>
<ul>
<li><strong>Soaker hoses and drip lines</strong> put water right at the roots, waste very little to evaporation and keep leaves dry. Keeping leaves dry helps prevent diseases like powdery mildew and tomato blight. Add a simple timer and the garden nearly waters itself.</li>
<li><strong>Morning is the best time.</strong> Less water evaporates than at midday, and any splashed leaves dry quickly.</li>
<li><strong>If you hand-water,</strong> aim at the soil, not the leaves, and go slowly so the water soaks in instead of running off.</li>
</ul>
<h2>Mulch keeps the water in</h2>
<p>Once the soil has warmed in late spring, spread 2 to 3 inches of straw, shredded leaves or compost around your plants. Mulch slows evaporation, keeps the soil cooler and more even, and smothers weeds that would compete for water. It's the single cheapest way to cut your watering.</p>
<h2>Crop by crop</h2>
<ul>
<li><strong>Tomatoes:</strong> keep watering even, since swings between dry and soaked can cause cracked fruit and blossom end rot. Ease off a little in late summer to encourage ripening.</li>
<li><strong>Squash and cucumbers:</strong> heavy drinkers once they're fruiting. Bitter cucumbers are often a sign of drought stress.</li>
<li><strong>Beans:</strong> water is most important when they're flowering and setting pods.</li>
<li><strong>Lettuce and leafy greens:</strong> shallow roots need frequent water, and drought stress makes them bolt and turn bitter.</li>
</ul>
<h2>Reading your plants</h2>
<p>Plants tell you a lot if you look at the right time of day. Big-leaved crops like squash, cucumbers and even tomatoes often droop in hot afternoon sun even when the soil is moist; the leaves are just losing water faster than the roots can take it up. If they've perked up by the next morning, they're fine. If they're still drooping at breakfast time, they need water.</p>
<p>Overwatering is less common in summer but it does happen, especially in heavy clay soil or pots without good drainage. Yellowing lower leaves, soil that stays soggy for days, and plants that wilt even though the soil is wet all point to roots that are short of air. Let the soil dry out a bit between waterings.</p>
<h2>Pots and containers</h2>
<p>Containers are the exception to "water less often." The small amount of soil in a pot dries out quickly, and in a July heat wave a tomato in a pot may need water every day, sometimes twice. Water until it runs out the bottom. Bigger pots dry out more slowly, so go for the largest you have room for, and group pots together so they shade each other. Our <a href="${link("articles/container-vegetable-gardening/")}">container gardening guide</a> has more.</p>
<h2>When a heat wave hits</h2>
<p>Northwest heat waves can push temperatures well past 100°F, even west of the Cascades. Before one arrives, give the whole garden a deep soak and top up the mulch. Water early in the morning during the hot spell, not in the heat of the afternoon. Shade cloth, an old sheet on stakes, or even a patio umbrella can protect lettuce, young transplants and anything newly planted from the worst of the afternoon sun. Expect tomatoes and peppers to drop some flowers when it's very hot; they'll set fruit again when it cools down.</p>
<p>Watering is one job in the <a href="${link("garden-calendar/")}">monthly garden calendar</a>, along with everything else to do each summer month.</p>`
  },
  {
    slug: "raised-beds-for-rainy-gardens",
    topic: "soil", icon: "raised-bed",
    author: "elaine-holloway",
    title: "Raised Beds for Rainy Northwest Gardens",
    description: "Raised beds drain after winter rain and warm up sooner in spring. Sizes, depth, what to fill them with, and lumber choices.",
    crops: ["tomatoes", "carrots", "lettuce", "garlic", "strawberries"],
    published: "2026-10-14",
    gardenPhoto: "janelle-raised-beds",
    quick: () => [
      ["Size", "No wider than 4 feet, 10 to 12 inches deep, with paths at least 2 feet wide."],
      ["Fill", "A topsoil and compost blend, not pure compost or bagged potting mix."],
      ["Build", "Untreated cedar or metal. Skip railroad ties and creosote-treated wood."]
    ],
    body: ({ link }) => `
<p>Ask Northwest gardeners for one piece of advice and many will say: build raised beds. If you've ever tried to dig a vegetable bed in April and pulled up a spadeful of cold, gray clay that stuck to your boots, you already know why. Our long, wet winters and springs leave ordinary garden soil soggy and cold for weeks. A raised bed drains faster and warms sooner, which can mean planting earlier and losing fewer seeds to rot.</p>
<p>They're also just easier on you. Less bending, fewer weeds, a clear edge between "garden" and "lawn," and soil that stays loose enough to plant with your hands.</p>
<h2>Why they work here</h2>
<ul>
<li><strong>Drainage.</strong> Excess water runs out of the bed instead of sitting around the roots. That matters for garlic, strawberries and anything that rots in wet soil.</li>
<li><strong>Warmer soil.</strong> Soil above ground level warms up faster in spring, which helps tomatoes, beans and squash. See <a href="${link("articles/soil-temperature/")}">why soil temperature matters</a>.</li>
<li><strong>Better soil from day one.</strong> Many Northwest yards have heavy clay or rocky fill. A raised bed lets you start with good soil.</li>
<li><strong>No walking on the soil.</strong> Soil you never step on stays loose, so roots and water move through it easily.</li>
</ul>
<h2>How big</h2>
<p>Make beds no wider than about 4 feet, so you can reach the middle from either side without stepping in. Length is up to you; 8 feet is common because lumber comes in that length. Leave paths at least 2 feet wide, wider if you'll use a wheelbarrow.</p>
<p>About 10 to 12 inches deep is enough for most vegetables, especially if you loosen the soil underneath before filling. Go deeper if you have very poor soil below or want to garden with less bending.</p>
<h2>What to build them from</h2>
<ul>
<li><strong>Untreated cedar</strong> is the Northwest favorite. It resists rot naturally and lasts many years.</li>
<li><strong>Metal beds</strong> last a long time and warm up quickly in spring.</li>
<li><strong>Avoid old railroad ties</strong> and any wood treated with creosote around food crops.</li>
</ul>
<p>Pressure-treated lumber is a common question. The old arsenic-based treatment (CCA) was phased out of wood sold for home use in the early 2000s, and today's treated lumber uses copper-based preservatives instead. Many university Extension services consider modern treated wood acceptable for vegetable beds, though some gardeners still prefer to avoid it or line the inside with heavy plastic. If you're reusing old lumber of unknown age, leave it out of the vegetable garden.</p>
<h2>Before you fill: what goes underneath</h2>
<p>Set the bed where you want it, then deal with what's under it. If it's sitting on lawn, lay flattened cardboard (tape and labels removed) over the grass inside the frame and soak it. It smothers the grass and breaks down within a season. Avoid landscape fabric under vegetable beds; it stops roots from going deeper and gets tangled in your spade later.</p>
<p>If moles or gophers are a problem in your area, staple galvanized hardware cloth (a stiff wire mesh, not chicken wire) across the bottom of the frame before filling. It's far easier to do now than after the bed is full.</p>
<p>If you can, loosen the native soil under the bed with a garden fork first, even in clay. Roots will go down into it over time, and it helps the bed drain.</p>
<h2>What to fill them with</h2>
<p>A blend of good topsoil and compost works well. Many garden suppliers in the region sell a ready-made "vegetable garden mix." Avoid filling beds with pure compost or with bagged potting mix alone: pure compost can be too rich and settles a lot, and potting mix is made for containers and gets expensive in volume.</p>
<p>Expect the soil level to drop a few inches in the first year as it settles. Top up with compost each spring or fall.</p>
<h2>How much soil will you need?</h2>
<p>More than most people expect. Multiply length by width by depth in feet to get cubic feet. A 4 by 8 foot bed filled 1 foot deep holds 32 cubic feet, a bit more than a cubic yard. Bagged soil usually comes in 1 or 1.5 cubic foot bags, so that's 20 to 30 bags for one bed. If you're filling more than one or two beds, it's usually much cheaper to order bulk soil by the cubic yard (27 cubic feet) from a local landscape supply and have it delivered or pick it up in a truck.</p>
<p>Ask the supplier what's in their vegetable mix and whether it's been screened. A good mix looks dark and crumbly and doesn't smell sour. If it's mostly fine bark or wood, it may tie up nitrogen for the first season, so add a balanced fertilizer when you plant.</p>
<h2>Common mistakes</h2>
<ul>
<li><strong>Too wide.</strong> If you have to step in the bed to reach the middle, you'll compact the soil you built it to protect.</li>
<li><strong>Too shady.</strong> Most vegetables need at least six hours of direct sun; tomatoes and squash want eight or more.</li>
<li><strong>Forgetting water.</strong> Raised beds drain well, which also means they dry out faster in summer. Lay a soaker hose or drip line before you plant. See <a href="${link("articles/watering-vegetables-in-dry-summers/")}">how much to water</a>.</li>
</ul>
<h2>Taller beds</h2>
<p>If kneeling or bending is hard on your back or knees, consider beds 24 to 30 inches tall, with a ledge wide enough to sit on. You won't need to fill the whole depth with expensive garden soil: many people fill the bottom third with cheaper fill soil, then top with a foot or more of good vegetable mix. Tall beds dry out even faster than low ones in summer, so plan for drip irrigation from the start.</p>
<p>New to all this? The <a href="${link("beginners-guide/")}">beginner's guide</a> walks through a first raised-bed garden step by step.</p>`
  },
  {
    slug: "container-vegetable-gardening",
    topic: "soil", icon: "container",
    author: "jigmey-dorjee",
    title: "Growing Vegetables in Containers on a Northwest Balcony or Patio",
    seoTitle: "Growing Vegetables in Pots on a Northwest Balcony or Patio",
    description: "A balcony is enough for herbs, greens and cherry tomatoes. Pot sizes, potting mix and the summer watering that pots need.",
    crops: ["tomatoes", "lettuce", "basil", "peppers", "strawberries", "kale"],
    published: "2026-10-14",
    quick: () => [
      ["Sun", "Six to eight hours for tomatoes, peppers and cucumbers; four to six for greens and herbs."],
      ["Pots", "At least 5 gallons per tomato, with drainage holes and bagged potting mix, not garden soil."],
      ["Water", "Often. In a heat wave a big tomato in a pot may need water every day."]
    ],
    body: ({ link }) => `
<p>You don't need a yard to grow food. If you live in an apartment in Seattle, a townhouse in Portland or a rental where you can't dig up the lawn, a sunny balcony, a patio or a strip of driveway can still produce a surprising amount of salad greens, herbs and tomatoes. There's something about stepping outside your door and cutting lettuce for dinner that never gets old.</p>
<p>Containers even have some advantages in the Northwest: they drain well in a wet spring, dark pots warm up faster than garden soil, and you can move them to follow the sun or dodge a cold night.</p>
<h2>Start with sun</h2>
<p>Sun matters more than anything else. Fruiting crops like tomatoes, peppers and cucumbers need at least six to eight hours of direct sun. Leafy greens and many herbs get by with four to six. A south- or west-facing balcony is ideal; a north-facing one is best for lettuce, parsley and mint.</p>
<p>Before you buy anything, spend a sunny day noting when sun actually reaches your space. Balconies are tricky: the floor above can shade the back half, railings cast shadows on low pots, and a building across the street can block the afternoon. Put sun-lovers right at the front edge or up on a stand, and keep the shadier spots for greens and herbs. In midsummer, a west-facing balcony with light walls can also get very hot in late afternoon, and that's when lettuce bolts and pots dry out fastest.</p>
<h2>Pot sizes that work</h2>
<ul>
<li><strong>Tomatoes:</strong> at least 5 gallons per plant, and bigger is better for tall varieties. Choose compact, bush or "patio" types, or cherry tomatoes.</li>
<li><strong>Peppers and eggplant:</strong> about 3 to 5 gallons each.</li>
<li><strong>Zucchini:</strong> a large pot of 10 gallons or more for one plant.</li>
<li><strong>Lettuce, spinach, arugula and other greens:</strong> a wide pot or window box at least 6 to 8 inches deep.</li>
<li><strong>Herbs:</strong> 1 to 2 gallons each. Give mint its own pot, because it spreads aggressively.</li>
<li><strong>Strawberries:</strong> hanging baskets, window boxes or strawberry pots, especially day-neutral varieties.</li>
</ul>
<p>Every container needs drainage holes. Fabric grow bags are inexpensive, light and drain well.</p>
<p>A few words on what pots are made of. Terracotta looks lovely but dries out fast, which is fine for rosemary and thyme but hard on tomatoes in August. Plastic and glazed pots hold water longer. Dark pots warm up in spring sun, which helps in May and can cook roots on a hot July afternoon, so shade the sides of dark pots in summer, or group them so they shade each other. If you're on a balcony, also think about weight: a big pot of wet soil is heavy, and some buildings have rules about it. Fabric bags and plastic are much lighter than ceramic.</p>
<h2>Use potting mix, not garden soil</h2>
<p>Garden soil packs down in a pot, drains poorly and can carry weeds and disease. Use a good-quality bagged potting mix. Refresh it each year by mixing in some compost, or replace it if plants struggled.</p>
<h2>Water and feed more often</h2>
<p>Containers dry out much faster than the ground, especially in July and August, and a big tomato in a pot may need water every day during a heat wave. Water until it runs out the bottom, then check again the next day. A saucer under the pot helps, but empty it after rain so roots don't sit in water.</p>
<p>Because frequent watering washes nutrients out of the pot, feed container vegetables regularly through the season with a balanced fertilizer, following the label.</p>
<h2>What a small space can actually grow</h2>
<p>It helps to be realistic. A balcony won't keep you in potatoes or winter squash, which need lots of room for a small harvest. Where containers shine is with crops you use a little of often and that are expensive or wilt quickly from the store: salad greens, herbs, cherry tomatoes, a few peppers. A couple of pots of basil and parsley will save you buying those little plastic clamshells all summer. One healthy cherry tomato in a big pot can give you a handful of tomatoes a day at the peak of summer.</p>
<p>Think vertically too. Pole beans, peas and cucumbers climb a trellis or the balcony railing and take very little floor space. Hanging baskets work for strawberries and trailing herbs.</p>
<h2>Through the seasons</h2>
<p>West of the Cascades, a container garden can run most of the year. Start lettuce, spinach and peas in pots in March, when the ground is still soggy. Move to tomatoes, peppers and basil after the soil warms in May. In late summer, sow kale, chard and more salad greens for fall, and they'll often keep going into winter in a sheltered spot against the house. In a hard freeze, push pots together against a wall or bring them into a garage for a few days, because roots in a pot get much colder than roots in the ground.</p>
<h2>Easy crops to start with</h2>
<ul>
<li>Leaf lettuce and other salad greens, which you can cut again and again</li>
<li>Herbs like basil, parsley, chives, thyme and mint</li>
<li>Cherry tomatoes</li>
<li>Bush beans</li>
<li>Kale and Swiss chard</li>
<li>Radishes</li>
</ul>
<p>Planting dates are the same in pots as in the ground. <a href="${link("")}">Enter your ZIP</a> to see when to plant each crop, or build a plan with <a href="${link("my-garden/")}">My garden plan</a>.</p>`
  }
];
