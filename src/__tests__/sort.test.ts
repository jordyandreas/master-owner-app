import { sortByName, sortByCatsDesc } from "../src/utils/sort";

describe("sort utils", () => {
  const owners = [
    { name: "Charlie", cats: [{}, {}] },
    { name: "Alice", cats: [] },
    { name: "Bob", cats: [{}] },
  ] as any;

  test("sortByName sorts alphabetically ascending", () => {
    const out = sortByName(owners);
    expect(out.map((o) => o.name)).toEqual(["Alice", "Bob", "Charlie"]);
  });

  test("sortByCatsDesc sorts by number of cats descending", () => {
    const out = sortByCatsDesc(owners);
    expect(out.map((o) => o.cats.length)).toEqual([2, 1, 0]);
  });
});
