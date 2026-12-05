import { describe, expect, it } from "vitest";
import { findBanned } from "../brand/voice";
import { compose, sampleMangoSkirt, type ProductInput } from "./caption";

const productCaptions = (input: ProductInput, variant = 0) => {
  const set = compose(input, variant);
  return [set.shelf, set.ask, set.proof];
};

describe("Fortella captions", () => {
  it("puts the MMK band, end date, a question, and an inbox line in each product caption", () => {
    for (const caption of productCaptions(sampleMangoSkirt)) {
      expect(caption).toContain(sampleMangoSkirt.priceLow);
      expect(caption).toContain(sampleMangoSkirt.priceHigh);
      expect(caption).toContain(sampleMangoSkirt.endDate);
      expect(caption).toContain("?");
      expect(caption.toLowerCase()).toContain("inbox");
    }
  });

  it("sells the product point and the brand point in the Page voice", () => {
    for (const caption of productCaptions(sampleMangoSkirt)) {
      expect(caption).toContain("elegant ရော cute ရော");
      expect(caption).toContain("အတန်ဆုံးဘဲနော်");
      expect(caption).toContain("M a N G o");
      expect(caption).toContain("U Can Order Now");
      expect(caption).toContain("လေး");
    }
    expect(compose(sampleMangoSkirt).shelf).toContain("Part 2");
  });

  it("never uses the rude or generated lines", () => {
    const set = compose(sampleMangoSkirt);
    const all = [set.shelf, set.ask, set.proof, set.pinned].join("\n");
    expect(findBanned(all)).toEqual([]);
    expect(all).not.toContain("Price — CB");
    expect(all).not.toContain("Price - CB");
  });

  it("keeps the preorder facts and the Page hashtags", () => {
    const set = compose(sampleMangoSkirt);
    for (const caption of [set.shelf, set.ask, set.proof]) {
      expect(caption).toContain("half Prepaid (50%)");
      expect(caption).toContain("3 to 4 weeks");
      expect(caption).toContain("Receipt");
      const tags = caption.split("\n").at(-1)?.split(/\s+/) ?? [];
      expect(tags.length).toBeGreaterThanOrEqual(3);
      expect(tags.length).toBeLessThanOrEqual(6);
      expect(tags).toContain("#fortellaluxe");
      expect(tags).toContain("#BkkDirect");
      expect(tags).toContain("#japandirect");
    }
  });

  it("changes the opening when the wording variant changes", () => {
    const first = compose(sampleMangoSkirt, 0);
    const second = compose(sampleMangoSkirt, 1);
    expect(first.shelf).not.toBe(second.shelf);
    expect(first.ask).not.toBe(second.ask);
    expect(first.proof).not.toBe(second.proof);
  });

  it("talks about the last round only on a restock", () => {
    expect(compose(sampleMangoSkirt, 0).proof).toContain("မြန်");
    const fresh = compose({ ...sampleMangoSkirt, drop: "new" }, 0);
    expect(fresh.proof).not.toContain("ကုန်တာမြန်");
    expect(fresh.proof.toLowerCase()).toContain("receipt");
  });

  it("names Japan when the source is Japan", () => {
    const set = compose({ ...sampleMangoSkirt, source: "japan" });
    expect(set.shelf).toContain("#japandirect");
    expect(set.shelf).toContain("Japan official brand");
    expect(set.shelf).toContain("🇯🇵");
  });

  it("writes a pinned how-to-order post with the long facts", () => {
    const pinned = compose(sampleMangoSkirt).pinned;
    expect(pinned).toContain("50%");
    expect(pinned).toContain("3 to 4 weeks");
    expect(pinned).toContain("Receipt");
    expect(pinned).toContain("I gave you my word for Authenticity and Trust");
    expect(pinned).toContain("ရှင့်");
    expect(findBanned(pinned)).toEqual([]);
  });

  it("suggests six week slots, three of them product posts", () => {
    const week = compose(sampleMangoSkirt).week;
    expect(week).toHaveLength(6);
    expect(week.filter((slot) => slot.title === "Product post")).toHaveLength(3);
    expect(week.map((slot) => slot.title)).toEqual([
      "Product post",
      "Product post",
      "Product post",
      "Sizing or which color",
      "Receipt or customer wear",
      "Sourcing note",
    ]);
  });
});
