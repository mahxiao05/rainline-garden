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
 * the page makes no claim about it. The rest was already on the two separate pages. */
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
    gear: [["Currant bushes", "currant bush live plant"], ["Gooseberry bushes", "gooseberry bush live plant"], ["Thick garden gloves", "thorn proof garden gloves"], ["Pruning shears", "pruning shears garden"], ["Bird netting", "garden bird netting"]]
  }
};
