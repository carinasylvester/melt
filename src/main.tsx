import { Neighborhood } from "./Neighborhood";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
  Menu,
  X,
  Plus,
  Minus,
  Check,
  Trash2,
  ArrowDown,
  ChevronDown,
} from "lucide-react";
import { Logo, Seal, Pint, theme } from "./Brand";
import {
  groups,
  flavors as F,
  shops,
  boxPrices,
  add,
  total,
  price,
  match,
  contains,
  type Line,
} from "./model";
import "./style.css";
const money = (n: number) => "$" + (n / 100).toFixed(n % 100 ? 2 : 0);
const links = [
  ["Flavors", "flavors"],
  ["Build a Box", "box"],
  ["Scoop Shops", "shops"],
  ["Our Story", "story"],
];
const ingredients = [
  "Strawberr",
  "Pistachio",
  "Chocolate",
  "Caramel",
  "Vanilla",
  "Lemon",
  "Cherr",
  "Cookie",
  "Coffee",
  "Blueberr",
  "Mint",
  "Mango",
];
const words = [
  "Strawberries",
  "Pistachios",
  "Chocolate",
  "Caramel",
  "Vanilla",
  "Lemon",
  "Cherries",
  "Cookies",
  "Coffee",
  "Blueberries",
  "Mint",
  "Mango",
];
function photo(
  i: number,
  type = "scoop",
  sizes = "(max-width:700px) 78vw, 33vw",
) {
  if (type === "scoop")
    return (
      <img
        loading="lazy"
        alt=""
        src={"./scoop" + i + "-700.webp"}
        srcSet={["360", "700", "1254"]
          .map((w) => "./scoop" + i + "-" + w + ".webp " + w + "w")
          .join(", ")}
        sizes={sizes}
      />
    );
  return <img loading="lazy" alt="" src={"./" + type + i + ".webp"} />;
}
function Header({ count, bag }: { count: number; bag: () => void }) {
  const [menu, set] = useState(false);
  return (
    <header onKeyDown={(e) => e.key === "Escape" && set(false)}>
      <a href="#top" onClick={() => set(false)}>
        <Logo />
      </a>
      <nav className={menu ? "show" : ""}>
        {links.map(([l, id]) => (
          <a key={id} href={"#" + id} onClick={() => set(false)}>
            {l}
          </a>
        ))}
      </nav>
      <button
        className="bag"
        onClick={() => {
          set(false);
          bag();
        }}
      >
        <ShoppingBag size={20} /> Bag ({count})
      </button>
      <button
        className="mobile"
        aria-label="Menu"
        aria-expanded={menu}
        onClick={() => set(!menu)}
      >
        {menu ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div className="giant">
        <Logo />
      </div>
      <img
        className="cone"
        alt="Strawberry, pistachio and caramel ice cream melting down a waffle cone"
        src="./hero.webp"
      />
      <div className="intro">
        <h1>
          Good things <br />
          melt.
        </h1>
        <p>
          Small batches. Big feelings.
          <br />
          Ridiculously good ice cream.
        </p>
        <div className="row">
          <a className="btn" href="#flavors">
            Find your flavor <ArrowRight />
          </a>
          <a className="btn outline" href="#box">
            Build a box
          </a>
        </div>
      </div>
      <Seal />
      <a className="scroll" href="#flavors">
        Scroll to explore <ArrowDown size={19} />
      </a>
    </section>
  );
}
type ShopProps = { detail: (i: number) => void; buy: (i: number) => void };
function Spotlight({ detail, buy }: ShopProps) {
  const [i, set] = useState(0),
    f = F[i],
    start = useRef(0);
  const step = (d: number) => set((i + d + 12) % 12);
  return (
    <section
      className="spot pad"
      id="flavors"
      style={theme(i)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        let d = start.current - e.changedTouches[0].clientX;
        if (Math.abs(d) > 65) step(Math.sign(d));
      }}
    >
      <div className="between">
        <h2>What’s your flavor?</h2>
        <div className="row">
          <button aria-label="Previous flavor" onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <b>{String(i + 1).padStart(2, "0")} / 12</b>
          <button aria-label="Next flavor" onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div key={i} className="feature enter">
        <div className="still">
          {photo(i)}
          {photo(i, "food")}
          <Pint i={i} />
        </div>
        <div aria-live="polite">
          <h3>{f.name}</h3>
          <p>{f.desc}</p>
          <div className="row">
            <button className="fill" onClick={() => buy(i)}>
              Add pint · {money(f.price)} <Plus />
            </button>
            <button className="under" onClick={() => detail(i)}>
              Flavor details
            </button>
          </div>
        </div>
      </div>
      <a href="#collection">
        See all flavors <ArrowDown />
      </a>
    </section>
  );
}
function Collection({ detail, buy }: ShopProps) {
  const [group, set] = useState("All"),
    [ing, pick] = useState(-1),
    [show, toggle] = useState(false);
  const list = F.map((_, i) => i).filter(
    (i) =>
      (group === "All" || F[i].tags.includes(group)) &&
      (ing < 0 || contains(i, ingredients[ing])),
  );
  return (
    <section id="collection" className="pad center">
      <h2>The whole scoop.</h2>
      <div className="row filters">
        {["All", ...groups].map((g) => (
          <button
            key={g}
            aria-pressed={g === group}
            onClick={() => {
              set(g);
              if (g === "All") pick(-1);
            }}
          >
            {g}
          </button>
        ))}
        <button aria-expanded={show} onClick={() => toggle(!show)}>
          {words[ing] || "Ingredient"} <ChevronDown size={16} />
        </button>
      </div>
      {show && (
        <div className="row filters">
          {["Any ingredient", ...words].map((w, j) => (
            <button
              key={w}
              aria-pressed={ing === j - 1}
              onClick={() => {
                pick(j - 1);
                toggle(false);
              }}
            >
              {w}
            </button>
          ))}
        </div>
      )}
      {!list.length && (
        <p>
          No match in this batch.{" "}
          <button
            onClick={() => {
              set("All");
              pick(-1);
            }}
          >
            Clear filters
          </button>
        </p>
      )}
      <div className="grid">
        {list.map((i) => (
          <article key={i} style={theme(i)}>
            <button className="product" onClick={() => detail(i)}>
              <h3>{F[i].name}</h3>
              <span className="duo">
                {photo(
                  i,
                  "scoop",
                  "(max-width:700px) 60vw, (max-width:1100px) 30vw, 19vw",
                )}
                <Pint i={i} />
              </span>
            </button>
            <div className="between">
              <span>{F[i].sorbet ? "Sorbet" : "Ice cream"} · 1 pint</span>
              <button aria-label={"Add " + F[i].name} onClick={() => buy(i)}>
                {money(F[i].price)} <Plus size={19} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
type Slots = number[];
const empty = (n = 4): Slots => Array(n).fill(-1);
function Builder({
  slots,
  set,
  detail,
  save,
  edit,
  cancel,
}: {
  slots: Slots;
  set: (s: Slots) => void;
  detail: ShopProps["detail"];
  save: () => void;
  edit: boolean;
  cancel: () => void;
}) {
  const [active, select] = useState(-1),
    [size, resize] = useState(0);
  const n = slots.length,
    left = slots.filter((i) => i === -1).length;
  function put(i: number, j = active >= 0 ? active : slots.indexOf(-1)) {
    set(slots.map((v, k) => (k === j ? i : v)));
    select(-1);
    resize(0);
  }
  function swap(a: number, b: number) {
    if (a < 0 || a >= n) return;
    set(slots.map((v, k) => (k === a ? slots[b] : k === b ? slots[a] : v)));
    select(-1);
  }
  function change(s: number) {
    set(
      slots
        .filter((v) => v >= 0)
        .concat(empty(s))
        .slice(0, s),
    );
    select(-1);
    resize(0);
  }
  return (
    <section id="box" className="pad center">
      <h2>
        Your freezer
        <br />
        deserves better.
      </h2>
      <div className="builder">
        <div>
          <div className="row sizes">
            {[4, 6, 8].map((s) => (
              <button
                key={s}
                aria-pressed={n === s}
                onClick={() => (s < n - left ? resize(s) : change(s))}
              >
                {s} pints · {money(boxPrices[s])}
              </button>
            ))}
          </div>
          {size > 0 && (
            <div>
              Keep the first {size} pints and remove the rest?{" "}
              <button onClick={() => change(size)}>Resize</button>{" "}
              <button onClick={() => resize(0)}>Cancel</button>
            </div>
          )}
          <div className={"case n" + n}>
            <div className="flap">
              <Logo /> MADE IN L.A.
            </div>
            {slots.map((i, j) => (
              <button
                key={j}
                className="slot"
                aria-pressed={active === j}
                aria-label={"Slot " + (j + 1) + " " + (F[i]?.name || "empty")}
                draggable={i >= 0}
                onDragStart={(e) =>
                  e.dataTransfer.setData("application/x-slot", String(j))
                }
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  const v = e.dataTransfer.getData("application/x-slot");
                  if (v) swap(+v, j);
                }}
                onClick={() =>
                  active === j
                    ? select(-1)
                    : active >= 0 && slots[active] >= 0
                      ? swap(active, j)
                      : select(j)
                }
              >
                {i >= 0 ? <Pint key={i} i={i} lid /> : <Plus />}
              </button>
            ))}
          </div>
          <div className="status" aria-live="polite">
            {active >= 0 ? (
              <>
                {slots[active] >= 0 ? (
                  <>
                    <button onClick={() => put(-1)}>Remove pint</button> Choose
                    a replacement or tap another slot to swap.
                  </>
                ) : (
                  "Pick a flavor for slot " + (active + 1)
                )}{" "}
                <button onClick={() => select(-1)}>Cancel</button>
              </>
            ) : left ? (
              left + " of " + n + " spaces left"
            ) : (
              <strong className="enter">
                <Check /> Box complete!
              </strong>
            )}
          </div>
          <button
            className="fill"
            disabled={!!left}
            onClick={() => {
              save();
              select(-1);
              resize(0);
            }}
          >
            {edit ? "Save changes" : "Add box to bag"} · {money(boxPrices[n])}
          </button>{" "}
          {edit && <button onClick={cancel}>Cancel edit</button>}
        </div>
        <div>
          <h3>Pick your pints</h3>
          <p>Tap a pint in the box to replace, swap or remove it.</p>
          <div className="choices" aria-label="Available pints">
            {F.map((f, i) => (
              <div key={i} className="between">
                <button className="plain" onClick={() => detail(i)}>
                  {photo(i, "scoop", "54px")}
                  {f.name}
                </button>
                <button
                  aria-label={"Pick " + f.name}
                  disabled={!left && active < 0}
                  onClick={() => put(i)}
                >
                  <Plus />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
const questions = [
  ["What’s the mood?", "Fruity", "Indulgent"],
  ["How do you roll?", "Smooth", "Chunky"],
  ["Your usual?", "Familiar", "Adventurous"],
];
function Quiz({ pick, room }: { pick: (i: number) => void; room: number }) {
  const [answers, answer] = useState<string[]>([]),
    [avoid, exclude] = useState<string[]>([]),
    [love, like] = useState<string[]>([]),
    [done, finish] = useState(false);
  let q = questions[answers.length];
  function choice(w: string) {
    return (
      <button
        key={w}
        aria-pressed={avoid.includes(w)}
        onClick={() => {
          like(love.filter((a) => a !== w));
          exclude(
            avoid.includes(w) ? avoid.filter((a) => a !== w) : [...avoid, w],
          );
        }}
      >
        {w === "Milk" ? "Dairy-free" : words[ingredients.indexOf(w)] || w}
      </button>
    );
  }
  let results = match([...answers, ...love], avoid);
  return (
    <section id="quiz" className="pad center">
      <h2>Can’t commit?</h2>
      {q ? (
        <>
          <p>
            {answers.length + 1} / 4 · {q[0]}
          </p>
          <div className="row">
            {q.slice(1).map((w, i) => (
              <button
                key={w}
                onClick={() =>
                  answer([...answers, w === "Indulgent" ? "Chocolate" : w])
                }
              >
                {photo([0, 2, 3, 7, 4, 1][answers.length * 2 + i], "food")}
                {w}
              </button>
            ))}
          </div>
        </>
      ) : !done ? (
        <>
          <p>4 / 4 · What do you love?</p>
          <div className="row">
            {ingredients.map((w, i) => (
              <button
                key={w}
                aria-pressed={love.includes(w)}
                disabled={avoid.includes(w)}
                onClick={() =>
                  like(
                    love.includes(w)
                      ? love.filter((a) => a !== w)
                      : [...love, w],
                  )
                }
              >
                {photo(i, "food")}
                {words[i]}
              </button>
            ))}
          </div>
          <p>What should we leave out?</p>
          <div className="row">
            {["Milk", "Wheat", "Egg", "Soy", "Coconut", ...ingredients].map(
              choice,
            )}
          </div>
          <p>
            Based on listed ingredients only. Shared equipment may introduce
            allergens.
          </p>
          <button className="fill" onClick={() => finish(true)}>
            Find my matches
          </button>
        </>
      ) : (
        <>
          <p>
            {results.length
              ? "Your matches · " + room + " box spaces left"
              : "No recipes match those exclusions."}
          </p>
          <div className="row">
            {results.map(({ i, hits }) => (
              <div className="result" key={i}>
                {photo(i)}
                <h3>{F[i].name}</h3>
                <p>
                  {hits.length
                    ? "Matches " +
                      hits
                        .map((h) => words[ingredients.indexOf(h)] || h)
                        .join(" + ")
                    : F[i].desc}
                </p>
                <button disabled={!room} onClick={() => pick(i)}>
                  Add to box <Plus />
                </button>
              </div>
            ))}
          </div>
          <a href="#box">
            View box <ArrowRight />
          </a>
        </>
      )}
      {answers.length > 0 && (
        <div>
          <button
            className="under"
            onClick={() =>
              done ? finish(false) : answer(answers.slice(0, -1))
            }
          >
            Back
          </button>{" "}
          {done && (
            <button
              className="under"
              onClick={() => {
                answer([]);
                finish(false);
                exclude([]);
                like([]);
              }}
            >
              Start over
            </button>
          )}
        </div>
      )}
    </section>
  );
}
function Shops() {
  const [i, set] = useState(0),
    [now, tick] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => tick(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);
  const hour = +new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hourCycle: "h23",
    hour: "numeric",
  }).format(now);
  const s = shops[i],
    [a, b] = s.hours;
  return (
    <section id="shops" className="pad center">
      <h2>Scoop shops</h2>
      <p>Three fictional stops in Los Angeles, CA</p>
      <div className="row">
        {shops.map((s, j) => (
          <button key={j} aria-pressed={i === j} onClick={() => set(j)}>
            {s.name}
          </button>
        ))}
      </div>
      <div className="pair" key={i}>
        <img
          className="scene enter"
          alt={s.name + " storefront"}
          src={"./shop" + i + ".webp"}
        />
        <div>
          <h3>{s.name}</h3>
          <p>
            {s.address} · Los Angeles
            <br />
            {a <= hour && hour < b ? "Open now" : "Closed now"} · Daily {a}
            {a === 12 ? "pm" : "am"} – {b - 12}pm PT
            <br />
            {s.seats}
          </p>
          <b>In the dipping cabinet</b>
          <p>{s.stock.map((v) => F[v].name).join(" · ")}</p>
          <Neighborhood i={i} />
        </div>
      </div>
    </section>
  );
}
function Story() {
  return (
    <>
      <section className="good pad center" id="ingredients">
        <div>
          {[0, 1, 2].map((i) => (
            <span key={i}>{photo(i, "food")}</span>
          ))}
        </div>
        <h2>
          Real ingredients.
          <br />
          Ridiculous amounts.
        </h2>
        <p>
          We roast the nuts, fold in the fruit and cook our caramel until the
          kitchen smells like toasted sugar. Then we churn one small batch at a
          time and pack each pint by hand.
        </p>
        <div>
          {photo(3, "food")}
          {photo(5, "food")}
          {photo(3, "pint")}
        </div>
      </section>
      <Shops />
      <section id="story" className="pad center">
        <h2>It started with a freezer.</h2>
        <p>
          In 2019, roommates Jo and Nico dragged a secondhand freezer up three
          flights of stairs in Silver Lake. Their first batch was meant for six
          friends. Twenty showed up.
        </p>
        <div className="photos">
          {[3, 4, 5].map((i, j) => (
            <img
              key={i}
              src={"./shop" + i + ".webp"}
              loading="lazy"
              alt={
                [
                  "Scooping strawberry",
                  "Jo and Nico behind the counter",
                  "A summer cone at the beach",
                ][j]
              }
            />
          ))}
        </div>
        <p>
          The freezer’s still here. So is the rule we made that night. If you
          have to go looking for the good bits, put more in.
        </p>
      </section>
      <footer>
        <div className="footGrid">
          <div className="farewell">
            <a href="#top" aria-label="MELT home">
              <Logo />
            </a>
            <p>See you in the freezer.</p>
            <span>Los Angeles, California</span>
          </div>
          <div className="row">
            {[
              ...links,
              ["Ingredients", "ingredients"],
              ["Flavor quiz", "quiz"],
            ].map(([t, l]) => (
              <a key={l} href={"#" + l}>
                {t}
              </a>
            ))}
          </div>

          <div>
            <h3>FAQ</h3>
            {[
              [
                "Where do you deliver?",
                "The demo offers LA delivery for $6 or free pickup at any of our three imaginary shops.",
              ],
              [
                "What about allergens?",
                "Open a flavor for ingredients and declared allergens. Recipes are fictional and equipment is shared.",
              ],
              [
                "Will I be charged?",
                "No. The bag stays on your device and checkout is simulated.",
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <div className="stack">
            <Pint i={0} />
            <Pint i={1} />
            <Pint i={4} />
          </div>
        </div>
        <div className="footnote">
          Fictional portfolio project. No real stores, orders or payments.
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
const key = "melt-bag-v1";
function read(): Line[] {
  try {
    const a = JSON.parse(localStorage.getItem(key) || "[]");
    return a.filter(
      (l: Line) =>
        Number.isInteger(l.qty) &&
        l.qty > 0 &&
        [1, 4, 6, 8].includes(l.ids.length) &&
        l.ids.every((i) => !!F[i]),
    );
  } catch {
    return [];
  }
}
function App() {
  const [bag, setBag] = useState(read),
    [panel, show] = useState(""),
    [i, focus] = useState(0),
    [slots, set] = useState(empty()),
    [edit, editing] = useState(-1),
    [delivery, ship] = useState(true),
    [shop, pick] = useState(0),
    [paid, receipt] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(bag));
    } catch {}
  }, [bag]);
  useEffect(() => {
    if (panel) {
      dialog.current?.showModal();
      dialog.current!.scrollTop = 0;
      dialog.current?.querySelector("button")?.focus();
    } else dialog.current?.close();
  }, [panel, i]);
  function detail(v: number) {
    focus(v);
    show("Flavor");
  }
  function buy(v: number) {
    setBag(add(bag, [v]));
    show("Bag");
  }
  function reset() {
    editing(-1);
    set(empty(slots.length));
  }
  function change(j: number, d: number) {
    setBag(
      bag
        .map((l, k) => (k === j ? { ...l, qty: l.qty + d } : l))
        .filter((l) => l.qty > 0),
    );
    if (bag[j].qty + d <= 0) {
      if (j === edit) reset();
      else if (j < edit) editing(edit - 1);
    }
  }
  const f = F[i],
    sum = total(bag),
    final = sum + (delivery ? 600 : 0);
  return (
    <div id="top">
      <Header
        count={bag.reduce((s, l) => s + l.qty, 0)}
        bag={() => show("Bag")}
      />
      <main>
        <Hero />
        <Spotlight {...{ buy, detail }} />
        <Collection {...{ buy, detail }} />
        <Builder
          key={edit}
          {...{ slots, set, detail }}
          edit={edit >= 0}
          cancel={reset}
          save={() => {
            setBag(add(bag, slots, edit));
            reset();
            show("Bag");
          }}
        />
        <Quiz
          room={slots.filter((v) => v < 0).length}
          pick={(v) =>
            set(slots.map((k, j) => (j === slots.indexOf(-1) ? v : k)))
          }
        />
        <section className="summer">
          <img
            loading="lazy"
            src="./summer.webp"
            alt="A spoonful of mango sorbet with passionfruit and fresh mango"
          />
          <div>
            <b>THE SUMMER SCOOP</b>
            <h2>Mango Unchained</h2>
            <p>One scoop is a suggestion.</p>
            <button className="fill" onClick={() => detail(11)}>
              Meet the sorbet <ArrowRight />
            </button>
          </div>
        </section>
        <Story />
      </main>
      <dialog
        ref={dialog}
        aria-label={panel || "Shopping"}
        onCancel={() => show("")}
        onClick={(e) => {
          if (
            e.target === dialog.current &&
            e.clientX < dialog.current.getBoundingClientRect().left
          )
            show("");
        }}
      >
        <button className="close" aria-label="Close" onClick={() => show("")}>
          <X />
        </button>
        {panel === "Flavor" ? (
          <>
            <div className="preview" style={theme(i)}>
              {photo(i)}
              <Pint i={i} open={i === 0} />
            </div>
            <h3>{f.name}</h3>
            <p>{f.desc}</p>
            <button className="fill" onClick={() => buy(i)}>
              Add pint · {money(f.price)} <Plus />
            </button>
            <h4>
              {f.sorbet ? "Dairy-free sorbet" : "Dairy ice cream"} · 1 pint
            </h4>
            <b>Ingredients</b>
            <p>{f.ingredients}.</p>
            <b>Declared allergens</b>
            <p>
              {f.allergens || "None listed"}. Made on shared equipment.
              Cross-contact is possible.
            </p>
            <button onClick={() => detail(f.pair)}>
              Pair with {F[f.pair].name} <ArrowRight />
            </button>
          </>
        ) : panel === "Bag" ? (
          <>
            <h3>Your bag</h3>
            {!bag.length ? (
              <>
                <p>Nothing melting in here yet.</p>
                <a href="#collection" className="btn" onClick={() => show("")}>
                  Browse flavors
                </a>
              </>
            ) : (
              <>
                {bag.map(({ ids, qty }, j) => (
                  <div className="line" key={j}>
                    <Pint i={ids[0]} lid />
                    <div>
                      <b>
                        {ids.length === 1
                          ? F[ids[0]].name
                          : ids.length + "-pint box"}
                      </b>
                      {ids.length > 1 && (
                        <>
                          <p>{ids.map((v) => F[v].name).join(", ")}</p>
                          <button
                            className="under"
                            onClick={() => {
                              editing(j);
                              set([...ids]);
                              show("");
                              document.getElementById("box")?.scrollIntoView();
                            }}
                          >
                            Edit box
                          </button>
                        </>
                      )}
                      <div className="row">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => change(j, -1)}
                        >
                          <Minus />
                        </button>
                        {qty}
                        <button
                          aria-label="Increase quantity"
                          onClick={() => change(j, 1)}
                        >
                          <Plus />
                        </button>
                        <button
                          aria-label="Remove item"
                          onClick={() => change(j, -qty)}
                        >
                          <Trash2 />
                        </button>
                      </div>
                    </div>
                    <b>{money(price(ids) * qty)}</b>
                  </div>
                ))}
                <div className="between">
                  <h4>Subtotal</h4>
                  <b>{money(sum)}</b>
                </div>
                <button className="fill" onClick={() => show("Checkout")}>
                  Checkout <ArrowRight />
                </button>
              </>
            )}
          </>
        ) : panel === "Checkout" ? (
          <>
            <h3>Checkout</h3>
            <p>Demo only. No payment or personal information needed.</p>
            <div className="row">
              <button aria-pressed={delivery} onClick={() => ship(true)}>
                LA delivery
              </button>
              <button aria-pressed={!delivery} onClick={() => ship(false)}>
                Pickup
              </button>
            </div>
            {delivery ? (
              <p>Los Angeles · Tomorrow, 4–7 pm PT</p>
            ) : (
              shops.map((s, j) => (
                <button
                  className="pickup"
                  key={j}
                  aria-pressed={j === shop}
                  onClick={() => pick(j)}
                >
                  {s.name} · {s.address}
                </button>
              ))
            )}
            {bag.map((l, j) => (
              <p className="between" key={j}>
                {l.qty} ×{" "}
                {l.ids.length === 1
                  ? F[l.ids[0]].name
                  : l.ids.length + "-pint box"}
                <b>{money(l.qty * price(l.ids))}</b>
              </p>
            ))}
            <p className="between">
              Subtotal <b>{money(sum)}</b>
            </p>
            <p className="between">
              {delivery ? "Delivery" : "Pickup"}
              <b>{delivery ? "$6" : "Free"}</b>
            </p>
            <h4 className="between">
              Total <span>{money(final)}</span>
            </h4>
            <button
              className="fill"
              onClick={() => {
                receipt(final);
                setBag([]);
                if (edit >= 0) reset();
                show("Done");
              }}
            >
              Place demo order
            </button>{" "}
            <button className="under" onClick={() => show("Bag")}>
              Back to bag
            </button>
          </>
        ) : panel === "Done" ? (
          <>
            <h3>Sweet success!</h3>
            {photo(0)}
            <p>
              Demo order confirmed · {money(paid)} ·{" "}
              {delivery ? "LA delivery" : "Pickup at " + shops[shop].name}
            </p>
            <p>No charge or real order was made.</p>
            <button onClick={() => show("")}>Keep exploring</button>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
