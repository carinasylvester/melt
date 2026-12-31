import { it, expect } from "vitest";
import { add, price, total, match, contains, flavors } from "./model";
it("uses cents and charges fixed prices for premium mixed boxes", () => {
  expect([4, 6, 8].map((n) => price(Array(n).fill(1)))).toEqual([
    4400, 6200, 7800,
  ]);
  const bag = add(add(add([], [1]), [1]), [1, 1, 1, 1]);
  expect(total(bag)).toBe(7000);
  expect(total(add(bag, [1, 2, 3, 4, 5, 6], 1))).toBe(8800);
  expect(bag[1].ids).toHaveLength(4);
});
it("keeps quantities on edited boxes", () => {
  const ids = [1, 2, 3, 4];
  expect(add(add(add([], ids), ids), [2, 3, 4, 5], 0)).toEqual([
    { ids: [2, 3, 4, 5], qty: 2 },
  ]);
});
it("never fills gaps with excluded recipes", () => {
  expect(match([], ["Milk"]).map((r) => r.i)).toEqual([11]);
  expect(match(["Chocolate"], ["Milk", "Mango"])).toEqual([]);
  for (const word of [
    "Egg",
    "Wheat",
    "Soy",
    "Pistachio",
    "Chocolate",
    "Milk",
    "Coconut",
  ]) {
    expect(match([word], [word]).every((r) => !contains(r.i, word))).toBe(true);
  }
});
it("matches deterministically, including ties", () => {
  const a = match(["Fruity", "Smooth", "Adventurous"], []);
  expect(a).toHaveLength(3);
  expect(a[0].i).toBe(11);
  expect(a).toEqual(match(["Fruity", "Smooth", "Adventurous"], []));
  expect(flavors.every((f, i) => f.pair !== i && flavors[f.pair])).toBe(true);
});
