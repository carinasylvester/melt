export const groups = [
  "Fruity",
  "Chocolate",
  "Nutty",
  "Classic",
  "Coffee",
  "Dairy-free",
];
const base = "Milk, cream, cane sugar";
function flavor(
  name: string,
  color: string,
  ink: string,
  desc: string,
  extra: string,
  tags: string,
  allergens: string,
  pair: number,
  price = 1200,
) {
  const sorbet = tags.includes("Dairy-free");
  const ingredients = (sorbet ? "Water, cane sugar" : base) + ", " + extra;
  return {
    name,
    color,
    ink,
    desc,
    ingredients,
    tags: tags.split(" "),
    allergens: sorbet ? "" : "Milk" + (allergens ? ", " + allergens : ""),
    pair,
    price,
    sorbet,
  };
}
export const flavors = [
  flavor(
    "Strawberry Fever",
    "#ffabc2",
    "#971530",
    "Strawberry ice cream tangled with fresh strawberry ribbons and buttery shortbread.",
    "strawberries, shortbread (wheat flour, butter, sugar), lemon juice",
    "Fruity Chunky Familiar",
    "wheat",
    2,
  ),
  flavor(
    "Pistachio Problem",
    "#c4df8d",
    "#214e30",
    "Double-roasted pistachio ice cream with a salty pistachio praline crunch.",
    "roasted pistachios, pistachio praline, sea salt",
    "Nutty Chunky Adventurous",
    "pistachios",
    6,
    1300,
  ),
  flavor(
    "Midnight Snack",
    "#52292b",
    "#ffdcae",
    "Dark chocolate ice cream packed with brownie corners and a river of fudge.",
    "dark chocolate (cocoa, sugar, soy lecithin), cocoa, brownie (wheat, egg, butter, chocolate), fudge",
    "Chocolate Chunky Familiar",
    "wheat, egg, soy",
    10,
    1300,
  ),
  flavor(
    "Salty Business",
    "#ffa45f",
    "#672618",
    "Salted caramel ice cream with slow-cooked caramel ribbons and sea salt.",
    "caramel (sugar, butter, cream), sea salt",
    "Classic Smooth Familiar",
    "",
    8,
  ),
  flavor(
    "Birthday Behavior",
    "#9ed9f7",
    "#30366b",
    "Vanilla cake ice cream with frosting folds and too many rainbow sprinkles.",
    "vanilla, cake (wheat, egg, butter, sugar), buttercream, rainbow sprinkles (sugar, corn starch, vegetable colors)",
    "Classic Chunky Familiar",
    "wheat, egg",
    0,
  ),
  flavor(
    "Main Squeeze",
    "#ffe175",
    "#624108",
    "Sunny lemon ice cream, tart lemon curd and crumbled shortbread.",
    "lemon, lemon curd (egg, butter, lemon, sugar), shortbread (wheat, butter, sugar)",
    "Fruity Chunky Familiar",
    "egg, wheat",
    9,
  ),
  flavor(
    "Cherry On Top",
    "#ac2344",
    "#fff5df",
    "Dark cherry ice cream scattered with bittersweet chocolate fragments.",
    "cherries, dark chocolate (cocoa, sugar, soy lecithin)",
    "Fruity Chocolate Chunky Adventurous",
    "soy",
    1,
    1300,
  ),
  flavor(
    "Cookie Commotion",
    "#d1c8f7",
    "#402e50",
    "Vanilla ice cream loaded with crunchy chocolate sandwich cookies.",
    "vanilla, chocolate cookies (wheat, cocoa, sugar, coconut oil, soy lecithin)",
    "Chocolate Classic Chunky Familiar",
    "wheat, soy, coconut",
    8,
  ),
  flavor(
    "Espresso Yourself",
    "#d99a78",
    "#462420",
    "Cold-steeped espresso ice cream with chocolate-covered coffee beans.",
    "coffee, espresso beans, dark chocolate (cocoa, sugar, soy lecithin)",
    "Coffee Chocolate Chunky Adventurous",
    "soy",
    3,
    1300,
  ),
  flavor(
    "Blueberry Drama",
    "#b8a4ed",
    "#412066",
    "Blueberry cheesecake ice cream with a golden graham crumble.",
    "blueberries, cream cheese, graham crackers (wheat, honey, butter), vanilla",
    "Fruity Chunky Adventurous",
    "wheat",
    5,
    1300,
  ),
  flavor(
    "Mint Condition",
    "#9fdfbd",
    "#144535",
    "Fresh mint ice cream laced with delicate dark chocolate stracciatella.",
    "mint, dark chocolate (cocoa, sugar, soy lecithin)",
    "Chocolate Classic Chunky Familiar",
    "soy",
    2,
  ),
  flavor(
    "Mango Unchained",
    "#ff9956",
    "#642400",
    "Bright mango and passionfruit sorbet with a mouth-puckering lime finish.",
    "mango, passionfruit, lime",
    "Fruity Dairy-free Smooth Adventurous",
    "",
    5,
  ),
];
export const shops = [
  {
    name: "Silver Lake",
    address: "121 Swirl Lane",
    hours: [11, 22],
    seats: "18 seats + sunny patio",
    stock: [0, 1, 2, 3, 4, 7, 9, 11],
  },
  {
    name: "Highland Park",
    address: "56 Praline Place",
    hours: [12, 21],
    seats: "Walk-up window + 6 stools",
    stock: [1, 2, 4, 5, 6, 8, 10, 11],
  },
  {
    name: "Venice",
    address: "308 Sundae Walk",
    hours: [10, 22],
    seats: "12 outdoor seats",
    stock: [0, 2, 3, 5, 7, 8, 10, 11],
  },
];
export const boxPrices: Record<number, number> = { 4: 4400, 6: 6200, 8: 7800 };
export type Line = { ids: number[]; qty: number };
export const price = (ids: number[]) =>
  ids.length === 1 ? flavors[ids[0]].price : boxPrices[ids.length];
export const total = (bag: Line[]) =>
  bag.reduce((sum, line) => sum + line.qty * price(line.ids), 0);
export function add(bag: Line[], ids: number[], edit = -1) {
  if (edit >= 0) return bag.map((l, i) => (i === edit ? { ...l, ids } : l));
  const found = bag.findIndex((l) => l.ids.join() === ids.join());
  return found < 0
    ? [...bag, { ids, qty: 1 }]
    : bag.map((l, i) => (i === found ? { ...l, qty: l.qty + 1 } : l));
}
export const contains = (i: number, word: string) =>
  (flavors[i].ingredients + " " + flavors[i].allergens)
    .toLowerCase()
    .includes(word.toLowerCase());
export function match(prefs: string[], avoid: string[]) {
  return flavors
    .map((f, i) => ({
      i,
      hits: prefs.filter((p) => f.tags.includes(p) || contains(i, p)),
    }))
    .filter(({ i }) => !avoid.some((w) => contains(i, w)))
    .sort((a, b) => b.hits.length - a.hits.length)
    .slice(0, 3);
}
