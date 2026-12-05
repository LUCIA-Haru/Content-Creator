import { KEEP } from "../brand/voice";

export type Source = "bangkok" | "japan" | "thai_warehouse";
export type DropKind = "new" | "restock";

export type ProductInput = {
  brand: string;
  item: string;
  audience: string;
  detail: string;
  productPoints: string;
  brandPoints: string;
  saleLabel: string;
  priceLow: string;
  priceHigh: string;
  endDate: string;
  sizesLeft: string;
  part: string;
  source: Source;
  drop: DropKind;
};

export type WeekSlot = {
  title: string;
  note: string;
};

export type CaptionSet = {
  shelf: string;
  ask: string;
  proof: string;
  pinned: string;
  photoHint: string;
  week: WeekSlot[];
};

export const PHOTO_HINT =
  "Photos: 4 to 6. Hero first, then one close-up, then one tag or receipt.";

export const sampleMangoSkirt: ProductInput = {
  brand: "Mango",
  item: "skirt",
  audience: "skirt ရှည်ချင်သူ",
  detail: "elegant ရော cute ရော",
  productPoints: "Skirt design လေးတွေက elegant ရော cute ရော ပါတာ",
  brandPoints: "Mango ရဲ့ Sale ကတော့ အတန်ဆုံးဘဲနော်",
  saleLabel: "Up to 95% OFF",
  priceLow: "၂ သိန်းဝန်းကျင်",
  priceHigh: "၁ သိန်းကျော်",
  endDate: "7 ရက်နေ့",
  sizesLeft: "S နဲ့ M",
  part: "Part 2",
  source: "bangkok",
  drop: "restock",
};

export function compose(input: ProductInput, variant = 0): CaptionSet {
  const turn = Math.abs(variant);
  return {
    shelf: shelfTalk(input, turn),
    ask: askThem(input, turn),
    proof: restockProof(input, turn),
    pinned: pinnedHowToOrder(),
    photoHint: PHOTO_HINT,
    week: weekBoard(input),
  };
}

export function weekBoard(input: ProductInput): WeekSlot[] {
  const name = plainName(input);
  return [
    {
      title: "Product post",
      note: `Shelf talk for ${name}. Sale first, then the product point and the brand point.`,
    },
    {
      title: "Product post",
      note: `A second ${name} post with different photos. Same sale, different opening.`,
    },
    {
      title: "Product post",
      note: `One more piece from this sale, with its own product point.`,
    },
    {
      title: "Sizing or which color",
      note: `Ask them caption. One soft question about size or color for ${name}.`,
    },
    {
      title: "Receipt or customer wear",
      note:
        input.drop === "restock"
          ? `Restock caption: the last round of ${name} went fast, plus the receipt.`
          : `Proof caption: tag or receipt next to ${name}.`,
    },
    {
      title: "Sourcing note",
      note: sourcingNote(input.source),
    },
  ];
}

export function pinnedHowToOrder(): string {
  return [
    "Fortella Luxe မှာ မှာယူပုံလေး ပြောပြပေးမယ်နော် 😚",
    "",
    "ကြိုက်တဲ့ပုံလေးကို inbox မှာ လာမေးလို့ရပါတယ်ရှင့်။",
    `${KEEP.currencyNote} 🤧 ${KEEP.confirmPrice} ခ🫶🏻`,
    "",
    `Preorder Process: ${KEEP.prepaid}`,
    "💯 Sourced from Official Brands 🇹🇭🇯🇵",
    `${KEEP.cargo} ✈️`,
    `📌 ${KEEP.receipt}`,
    `⚠️ Note: ${KEEP.paymentConfirm}`,
    "",
    `${KEEP.authenticity} ✨`,
    "",
    "#fortellaluxe #preorder #authentic",
  ].join("\n");
}

function shelfTalk(input: ProductInput, variant: number): string {
  return joinCaption([
    headline(input),
    "",
    opening(input, variant),
    audienceLine(input),
    productSell(input),
    brandSell(input),
    priceCheer(input),
    sourceLine(input.source),
    endLine(input),
    sizeInvite(input, variant),
    "",
    orderClose(),
    "",
    hashtagLine(input),
  ]);
}

function askThem(input: ProductInput, variant: number): string {
  return joinCaption([
    askQuestion(input, variant),
    headline(input),
    audienceLine(input),
    productSell(input),
    brandSell(input),
    priceCheer(input),
    endLine(input),
    "ကြိုက်တဲ့အရောင်လေးကို comment ပေးခဲ့ပါနော် ♥️",
    "",
    orderClose(),
    "",
    hashtagLine(input),
  ]);
}

function restockProof(input: ProductInput, variant: number): string {
  return joinCaption([
    headline(input),
    "",
    proofOpener(input, variant),
    productSell(input),
    brandSell(input),
    priceCheer(input),
    sourceLine(input.source),
    endLine(input),
    sizeInvite(input, variant + 1),
    "",
    orderClose(),
    "",
    hashtagLine(input),
  ]);
}

function headline(input: ProductInput): string {
  const sale = input.saleLabel.trim();
  const part = input.part.trim();
  return [pageBrand(input.brand), titleItem(input.item), sale && `Sale ${sale}`, sourceFlag(input.source), part]
    .filter(Boolean)
    .join(" ");
}

function opening(input: ProductInput, variant: number): string {
  const brand = input.brand.trim() || "ဒီ brand";
  if (input.drop === "restock") {
    return pick(
      [
        `Last ${brand} Sale လေးပြီးတာမြန်သွားလို့ မမှီလိုက်ရင် ခုပြန်ရှိပြီနော် 😚`,
        `အရင် Sale လေးပြီးတာမြန်သွားလို့ ခုပြန်တင်ပေးလိုက်ပြီနော် 😚`,
      ],
      variant,
    );
  }
  return pick(
    [
      `${brand} ${titleItem(input.item)} အသစ်လေး ရောက်လာပါပြီနော် 😚`,
      `ဒီနေ့ အသစ်တင်တာလေးပါနော်။ Tag လေးပါ တွဲပြပေးမယ် ✨`,
    ],
    variant,
  );
}

function proofOpener(input: ProductInput, variant: number): string {
  const brand = input.brand.trim() || "ဒီ brand";
  if (input.drop === "restock") {
    return pick(
      [
        `အရင်အသုတ် ${brand} လေး ကုန်တာမြန်သွားလို့ ခုပြန်ရှိပြီနော် 😚`,
        `Last round လေး မမှီလိုက်ရင် စိတ်မပူပါနဲ့နော်။ ခုပြန်ရှိပြီ 😚`,
      ],
      variant,
    );
  }
  return pick(
    [
      `${brand} ${titleItem(input.item)} အသစ်လေး ရောက်လာပါပြီနော်။ Receipt လေး ပြပေးမှာပါ ✨`,
      `ဒီနေ့စတင်တင်တာလေးပါနော်။ Tag နဲ့ Receipt ကို တွဲပြပေးမယ် 😚`,
    ],
    variant,
  );
}

function audienceLine(input: ProductInput): string {
  const who = input.audience.trim();
  if (!who) return "";
  return `${who} အတွက်လေးပါနော်`;
}

function productSell(input: ProductInput): string {
  const point = input.productPoints.trim() || input.detail.trim();
  if (!point) return "";
  if (/Sale ချထား/.test(point)) return withHeart(point);
  if (/ပါတာ|ပါတယ်/.test(point)) return withHeart(`${point}လေးတွေကို Sale ချထားတာပါတယ်`);
  return withHeart(`${point} လေးတွေကို Sale ချထားတာပါတယ်`);
}

function brandSell(input: ProductInput): string {
  const point = input.brandPoints.trim();
  if (!point) return "";
  if (/[🤭♥️✨🥳😊]$/u.test(point)) return point;
  return `${point} 🤭`;
}

function priceCheer(input: ProductInput): string {
  const low = input.priceLow.trim();
  const high = input.priceHigh.trim();
  const sale = input.saleLabel.trim();
  const band = low && high ? `${low} ကနေ ${high}` : low || high;
  if (!band) return "စျေးလေးကို inbox မှာ ခုပေါက်နှုန်းအတိုင်း ပြောပြပေးမယ်နော် 🤭";
  const because = sale ? `${sale} ဆိုတော့ ` : "";
  return `${because}ခုငွေစျေးနဲ့ကို မှ ${band} က စရမှာမို့ 🥳🥳🥳`;
}

function endLine(input: ProductInput): string {
  const end = input.endDate.trim();
  if (!end) return "";
  return `End Date လေးကတော့ ${end} မို့ နီးနေပြန်ပြီ 😭`;
}

function sizeInvite(input: ProductInput, variant: number): string {
  const sizes = input.sizesLeft.trim();
  const options = [
    sizes
      ? `${sizes} ပဲ ကျန်သေးလားနော်? size လေး inbox မှာ လာမေးလို့ရပါတယ် 😚`
      : "size လေး ဘယ်လောက်လဲနော်? inbox မှာ လာမေးလို့ရပါတယ် 😚",
    "ဒီထဲက ဘယ်ဟာ ပိုကြိုက်လဲနော်? comment လေး ပေးခဲ့ပါ ♥️",
    "ယူမယ်ဆိုရင် ပြောပေးပါနော်? inbox မှာ စျေးလေး ပြန်ပြောပေးမယ် 💌",
  ];
  return pick(options, variant);
}

function askQuestion(input: ProductInput, variant: number): string {
  return sizeInvite(input, variant + 1);
}

function orderClose(): string {
  return [
    `╰┈➤ 💌 ${KEEP.orderNow} ♥️`,
    "ကြိုက်တဲ့ပုံလေးကို inbox မှာ လာမေးလို့ရပါတယ်နော်",
    `${KEEP.authenticity} ✨`,
    `${KEEP.checkWall} 😉`,
    "",
    `${KEEP.currencyNote} 🤧 ${KEEP.confirmPrice} ခ🫶🏻`,
    "",
    `Preorder Process: ${KEEP.prepaid}`,
    "💯 Sourced from Official Brands 🇹🇭🇯🇵",
    `${KEEP.cargo} ✈️`,
    `📌 ${KEEP.receipt}`,
    `⚠️ Note: ${KEEP.paymentConfirm}`,
  ].join("\n");
}

function sourceLine(source: Source): string {
  switch (source) {
    case "japan":
      return "Japan official brand ကနေ တိုက်ရိုက်ယူထားတာလေးပါ 🇯🇵";
    case "thai_warehouse":
      return "Thai warehouse က official brand လေးပါ 🇹🇭";
    case "bangkok":
      return "Bangkok ကနေ တိုက်ရိုက်ယူထားတာလေးပါ 🇹🇭";
  }
}

function sourceFlag(source: Source): string {
  return source === "japan" ? "🇯🇵" : "🇹🇭";
}

function sourcingNote(source: Source): string {
  switch (source) {
    case "japan":
      return "A short note on buying from the Japan official shop, with one receipt photo.";
    case "thai_warehouse":
      return "A short note on the Thai warehouse pieces still in stock, with sizes that are left.";
    case "bangkok":
      return "A short note on buying in Bangkok this week, with one shop photo.";
  }
}

function hashtagLine(input: ProductInput): string {
  const tags = ["#fortellaluxe", "#preorder", "#authentic", "#BkkDirect", "#japandirect"];
  const brandTag = brandHashtag(input.brand);
  if (brandTag && !tags.includes(brandTag)) tags.push(brandTag);
  return tags.slice(0, 6).join(" ");
}

function brandHashtag(brand: string): string {
  const slug = brand.toLowerCase().replace(/[^a-z0-9]+/g, "");
  if (!slug || slug === "fortella" || slug === "fortellaluxe") return "";
  return `#${slug}`;
}

function pageBrand(brand: string): string {
  const raw = brand.trim();
  if (!raw) return "ဒီပစ္စည်းလေး";
  if (raw.toLowerCase() === "mango") return "M a N G o 🥭";
  if (/^[A-Za-z]{2,12}$/.test(raw)) return `${raw.split("").join(" ")}`;
  return raw;
}

function titleItem(item: string): string {
  const trimmed = item.trim();
  if (!trimmed) return "";
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function plainName(input: ProductInput): string {
  const name = `${input.brand.trim()} ${input.item.trim()}`.trim();
  return name || "this piece";
}

function withHeart(text: string): string {
  return text.includes("♥️") ? text : `${text} ခ♥️`;
}

function pick<T>(options: readonly T[], variant: number): T {
  return options[variant % options.length];
}

function joinCaption(lines: string[]): string {
  const kept: string[] = [];
  for (const line of lines) {
    if (line === "" && (kept.length === 0 || kept[kept.length - 1] === "")) continue;
    kept.push(line);
  }
  return kept.join("\n").trim();
}
