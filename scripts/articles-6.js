/* Articles bylined to Rainline Garden itself (author: "site"), late November 2026 batch: three winter articles.
 * Same fields as scripts/articles.js. Checked against the other article files so they don't repeat them:
 * the planning piece links to crop rotation, seed starting and the seasons guide instead of retelling them,
 * and the freeze piece is about short cold snaps, not the fall cleanup in "putting the garden to bed".
 */
module.exports = [
  {
    slug: "protecting-plants-in-a-hard-freeze",
    topic: "problems", icon: "frost",
    author: "site",
    title: "Protecting Your Garden from a Hard Freeze in the Northwest",
    seoTitle: "Protecting Plants in a Hard Freeze (Northwest Guide) | Rainline Garden",
    description: "When an arctic cold snap is on the way: what to water, what to cover, which pots to move, and what to leave alone until spring.",
    crops: ["kale", "lettuce", "chard", "garlic", "leeks", "rosemary", "figs"],
    published: "2026-11-26",
    quick: () => [
      ["Before", "Water dry soil and pots a day or two ahead, then cover tender plants right down to the ground."],
      ["Pots", "Roots in pots freeze first. Push them against the house, group them, or move them into a garage."],
      ["After", "Don't cut back damaged plants until new growth shows in spring."]
    ],
    body: ({ frost, link }) => {
      const pdx = frost("portland-or"), sea = frost("seattle-wa"), spo = frost("spokane-wa");
      return `
<p>West of the Cascades, frost comes late. Portland's typical first fall frost isn't until ${pdx.first} and Seattle's is around ${sea.first}, and most winter nights after that hover near freezing, so kale, leeks and garlic keep plugging along. Every few winters, though, cold air from Canada pours south through the Fraser River valley and out of the Columbia Gorge, and nights drop into the teens or lower for several days. That's the kind of cold that kills plants that would shrug off an ordinary frost. The east wind and freezing rain that often come with it make things worse, as anyone who lived through Portland's January 2024 ice storm will remember.</p>
<p>East of the mountains, in places like Spokane (first frost around ${spo.first}), deep cold is a normal part of winter and the garden is mostly asleep by then. The advice below is mainly for west-side gardens with plants still growing, but the parts about pots, mulch and waiting before you prune apply everywhere.</p>
<p>You usually get a few days of warning from the forecast. Here's what's worth doing with them.</p>
<h2>A day or two before: water</h2>
<p>If the ground or your pots are dry, water them well. It sounds backward, but moist soil holds more heat than dry soil and gives it back slowly overnight. Plants also keep losing water through their leaves in cold, windy weather, and once the ground freezes they can't pull any more up. Evergreens, broadleaf shrubs and anything in a container suffer most from going into a freeze thirsty.</p>
<p>Do this before the cold arrives. Watering while it's below freezing just makes ice.</p>
<h2>The day before: cover what's tender</h2>
<p>A cover doesn't make heat. It traps the warmth coming up out of the soil overnight. That's why it needs to reach the ground and be held down at the edges. A sheet draped over the top of a plant and flapping in the wind does very little.</p>
<ul>
<li><strong>Frost cloth (row cover).</strong> The white fabric sold at garden centers. Lightweight cover gives a few degrees; heavier frost blanket gives more but blocks light, so pull it off once the cold breaks.</li>
<li><strong>Old sheets, blankets or burlap.</strong> These work fine. Keep plastic from resting on leaves, because the cold goes straight through it. If plastic is all you have, put a sheet or a frame under it.</li>
<li><strong>Weigh the edges down</strong> with bricks, boards or a few shovels of soil, especially if the forecast says east wind.</li>
<li><strong>Double up for a deep freeze.</strong> Two layers of fabric, or fabric plus an upside-down cardboard box over small plants, holds noticeably more heat.</li>
</ul>
<p>For a plant you really want to save, a string of old-style incandescent holiday lights under the cover adds a little warmth. Use outdoor-rated lights and keep the bulbs from touching dry leaves or fabric. LED lights give off almost no heat, so they won't help.</p>
<h2>What actually needs covering</h2>
<p>You don't need to wrap the whole garden. <a href="${link("when-to-plant/kale/")}">Kale</a>, collards, leeks, garlic and overwintering onions handle the teens, and even when the leaves look terrible afterward, the plants usually grow back. Spend your covers on the tender stuff:</p>
<ul>
<li><strong>In the vegetable bed:</strong> <a href="${link("when-to-plant/lettuce/")}">lettuce</a>, chard, young broccoli and cauliflower, and anything you planted in the last few weeks. Overwintering peas and fava beans vary. Small plants often come through better than big, soft ones.</li>
<li><strong>Herbs and borderline shrubs:</strong> <a href="${link("when-to-plant/rosemary/")}">rosemary</a>, some lavenders, young <a href="${link("when-to-plant/figs/")}">figs</a>, and potted citrus or palms. Anything sold as hardy only to zone 8 or 9 belongs on this list. Check <a href="${link("hardiness-zones/")}">your town's hardiness zone</a> if you're not sure how close to the edge you are.</li>
</ul>
<h2>Pots: move them or wrap them</h2>
<p>Roots are far less cold-hardy than the tops of the same plant. In the ground, the soil around them buffers the cold. In a pot, the roots are exposed on every side, so a plant that would be fine in the ground can die in a container at the same temperature.</p>
<p>Move pots into a garage, shed or unheated porch for the cold spell, or push them tight against the south side of the house. If they're too heavy, group them together, pack leaves or straw around them, and wrap the whole cluster in burlap or bubble wrap. Lifting pots off concrete onto boards or pot feet also helps, since concrete pulls heat away fast.</p>
<h2>Mulch the roots and crowns</h2>
<p>A few inches of straw, shredded leaves or evergreen boughs over garlic, strawberries, perennial herbs and the crowns of perennials keeps the soil from freezing as deep. If you already mulched in fall (see <a href="${link("articles/putting-the-garden-to-bed/")}">putting the garden to bed</a>), you've done most of this. Just top up anything that's thin.</p>
<h2>During the freeze: hands off</h2>
<p>It's tempting to knock ice off branches, but frozen wood is brittle and snaps more easily than it bends back. Let ice melt on its own. Heavy, wet snow is different: if it's bending a shrub to the ground, brush it off gently with a broom, pushing upward from below.</p>
<p>Stay off frozen lawns and beds as much as you can, and don't prune anything until the cold has passed.</p>
<h2>After the cold: wait before you judge</h2>
<p>A day after a hard freeze, damaged leaves often go dark and mushy, and the garden can look like a total loss. Most of it isn't. Many plants that look dead in January push out new shoots from lower down in April. Leave the dead-looking growth in place for now (it also shields the buds underneath), and cut back to live growth once you can see where it is in spring.</p>
<p>A few things are worth doing right away. Take the covers off on the first mild day so plants get light again. Pull off slimy leaves on kale, lettuce and cabbage so rot doesn't spread. Check that pots didn't crack, and water them if they dried out.</p>
<p>Then jot down what made it and what didn't. After a couple of winters, that list tells you which plants suit your yard and which ones will always need babysitting.</p>
<p>For the bigger picture of how cold your winters get, look up <a href="${link("frost-dates/")}">your town's frost dates</a>.</p>`;
    }
  },
  {
    slug: "planning-next-years-vegetable-garden",
    topic: "timing", icon: "seed-tray",
    author: "site",
    title: "Planning Next Year's Vegetable Garden in the Northwest",
    seoTitle: "Planning Next Year's Vegetable Garden (Winter To-Do List) | Rainline Garden",
    description: "Winter is the best time to plan a Northwest vegetable garden. What to do in November, December, January and February so spring goes smoothly.",
    crops: ["tomatoes", "peppers", "onions", "lettuce", "melons"],
    published: "2026-11-26",
    quick: () => [
      ["Now", "Write down what worked and what didn't this year while you still remember."],
      ["December", "Sketch your beds, mark the sunny spots and move crop families around."],
      ["January", "Order seed early, checking days to maturity against your frost-free season."]
    ],
    body: ({ frost, link }) => {
      const sea = frost("seattle-wa"), spo = frost("spokane-wa"), idf = frost("idaho-falls-id"), med = frost("medford-or");
      return `
<p>A lot of what goes wrong in a vegetable garden in July was really decided in January. The tomato that never ripened, the bed that turned out to be shady once the maple leafed out, the seed you wanted that sold out by March: those are planning problems, not growing problems. Northwest winters give you a long, dark, wet stretch from November to February when there isn't much to do outside, which makes it the right time to sort them out.</p>
<p>None of this takes long. An hour or two spread over the winter is plenty.</p>
<h2>Start with this year, while you remember it</h2>
<p>Before you open a seed catalog, write down how this season went. A page in a notebook or a note on your phone is fine. A few questions get you most of the way:</p>
<ul>
<li>What did you eat a lot of, and what ended up given away or in the compost?</li>
<li>What didn't produce, and do you have a guess why? Late start, too much shade, slugs, a cold June?</li>
<li>Which beds stayed soggy longest in spring, and which ones dried out first in August?</li>
<li>What did you run out of too soon, like garlic by February or salad greens by July?</li>
</ul>
<p>These answers will shape next year more than any catalog. If a third of the zucchini went to the compost, plant one next year instead of three. If the peppers were still green in October, you might need a faster variety, a warmer spot, or an earlier start indoors.</p>
<h2>November: put things away and sort your seed</h2>
<p>Drain hoses and bring them in before a hard freeze, and empty anything that holds water. Then go through your leftover seed packets. Seed doesn't keep forever, and some kinds fade fast. Onion, leek and parsnip seed is usually only good for a year or two. Tomato, squash and cucumber seed often lasts four or five years if it's kept cool and dry.</p>
<p>If you're not sure about an old packet, test it. Roll ten seeds up in a damp paper towel, put it in a plastic bag, and leave it somewhere warm, like the top of the fridge. Check after a week or so. If seven or more sprout, the seed is fine. If only two or three do, either sow it thickly or buy fresh.</p>
<h2>December: draw the garden</h2>
<p>Sketch your beds roughly to scale and mark where the sun falls in summer, not in winter. Northwest yards often get less summer sun than people think once the trees leaf out and the neighbor's house shades the back fence by mid-afternoon. Put the fruiting crops (tomatoes, peppers, squash, beans) in the sunniest spots. Leafy greens and root crops can make do with a bit of shade.</p>
<p>Then shuffle things around so the same crop family isn't in the same bed two years running. Tomatoes and potatoes are related, and so are cabbage, kale and broccoli. Our <a href="${link("articles/crop-rotation-for-small-gardens/")}">crop rotation guide</a> has a simple system that works even with two or three beds. If you'd rather not draw by hand, the free <a href="${link("my-garden/")}">garden planner</a> lays out your beds and fills in your town's planting dates.</p>
<h2>January: order seed early</h2>
<p>Seed companies, especially the small regional ones, sell out of popular varieties by late winter. Ordering in January gets you first pick.</p>
<p>As you choose, look at the "days to maturity" on each variety and compare it with your frost-free season, the stretch between the last spring frost and the first fall frost. From NOAA records, that's about ${sea.season} days in Seattle (${sea.last} to ${sea.first}), ${med.season} in Medford, ${spo.season} in Spokane (${spo.last} to ${spo.first}) and ${idf.season} in Idaho Falls (${idf.last} to ${idf.first}). A 90-day melon is an easy bet in Medford's long, hot summer and much tighter in Idaho Falls. On the west side, the length of the season usually isn't the problem; cool summer nights are, which is why fast, cool-tolerant varieties win there. Look up <a href="${link("frost-dates/")}">your town's frost dates</a> before you fall for a catalog photo.</p>
<p>A few habits that save money and disappointment:</p>
<ul>
<li><strong>Buy what you'll actually eat.</strong> Catalogs are very good at making you want purple carrots.</li>
<li><strong>Try one or two new things, not ten.</strong> Keep most of the garden to varieties you know do well for you.</li>
<li><strong>Look for varieties bred or trialed in the Northwest.</strong> Regional seed companies often say so in the description, and those varieties tend to cope better with cool springs and nights.</li>
</ul>
<p>If you're stuck on tomatoes, our <a href="${link("articles/best-tomatoes-for-the-northwest/")}">best tomatoes for the Northwest</a> list is a good place to start.</p>
<h2>February: get ready to start seeds</h2>
<p>Wash old seed trays and pots in soapy water. Check that your grow lights still work. Buy fresh seed-starting mix, not garden soil, which is too heavy for small seedlings and can carry disease.</p>
<p>Then make a simple calendar that counts back from your last frost, so you know which week to start each crop indoors. Onions and leeks come first, often in late January or February, then peppers, then tomatoes. Our <a href="${link("articles/starting-seeds-indoors/")}">seed-starting guide</a> explains how far ahead to start each one.</p>
<p>On the west side, late winter is also when to sharpen pruners for <a href="${link("articles/winter-pruning-apple-and-pear-trees/")}">pruning apple and pear trees</a>, and to plant <a href="${link("articles/planting-bare-root-fruit-trees/")}">bare-root trees and berries</a> whenever the ground isn't frozen or waterlogged.</p>
<h2>A short winter checklist</h2>
<ul>
<li>Write down what worked and what didn't this year</li>
<li>Test old seed with the paper-towel method</li>
<li>Sketch your beds and mark summer sun and shade</li>
<li>Move each crop family to a new bed</li>
<li>Check days to maturity against your frost-free season</li>
<li>Order seed in January</li>
<li>Have trays, mix and lights ready by February</li>
</ul>
<p>For a look at what each season asks of a Northwest garden, see <a href="${link("articles/gardening-through-the-seasons/")}">how the seasons change what you grow</a>.</p>`;
    }
  }
];
