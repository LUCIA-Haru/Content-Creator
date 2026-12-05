import { KEEP } from "../brand/voice";

export type Source = "bangkok" | "japan" | "thai_warehouse";
export type DropKind = "new" | "restock";

export type ProductInput = {
  brand: string;
  item: string;
  audience: string;
  detail: string;
  saleLabel: string;
  priceLow: string;
  priceHigh: string;
  endDate: string;
  sizesLeft: string;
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
  detail: "elegant ရော cute ရော ပါတာ",
  saleLabel: "up to 95% off",
  priceLow: "၂ သိန်းဝန်းကျင်",
  priceHigh: "၁ သိန်းကျော်",
  endDate: "7 ရက်နေ့",
  sizesLeft: "S နဲ့ M",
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
  const name = productName(input);
  return [
    {
      title: "Product post",
      note: `Shelf talk for ${name}. Price and end date in the first lines.`,
    },
    {
      title: "Product post",
      note: `A second ${name} post with different photos. Same sale, different opening.`,
    },
    {
      title: "Product post",
      note: `One more piece from this sale, not another long album of ${name}.`,
    },
    {
      title: "Sizing or which color",
      note: `Ask them caption. One question about size or color for ${name}.`,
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
    "Fortella Luxe မှာ မှာယူပုံလေး ပြောပြမယ်ရှင့်။",
    "",
    "ကြိုက်တဲ့ပုံကို inbox လာခဲ့ပါ။ Baht နဲ့ Yen စျေးမငြိမ်လို့ ခုပေါက်စျေးကို အဲ့အချိန် ပြန်ပြောပေးမယ်။ Confirm ပြီးရင် အဲ့စျေးအတိုင်းပဲ ယူပါတယ်ရှင့်။",
    "",
    "Preorder က half prepaid (50%) ပါ။ Payment ဝင်မှ order confirm တင်ပေးမယ်ရှင့်။",
    "",
    `Official brand ကနေ ယူပါတယ်။ ${KEEP.authenticity}. ${KEEP.receipt}။`,
    "",
    "Air cargo 3 to 4 weeks ကြာပါတယ်။",
    "",
    "#fortellaluxe #preorder #authentic",
  ].join("\n");
}

function shelfTalk(input: ProductInput, variant: number): string {
  return joinCaption([
    shelfOpener(input, variant),
    priceLine(input),
    sentence(input.detail),
    limitLine(input),
    questionLine(input, variant),
    inboxLine(),
    "",
    preorderShort(input),
    "",
    hashtagLine(input),
  ]);
}

function askThem(input: ProductInput, variant: number): string {
  const name = productName(input);
  const who = input.audience.trim();
  const sale = input.saleLabel.trim();
  const middle = [name, who && `${who} အတွက်`, sale].filter(Boolean).join("၊ ");
  return joinCaption([
    questionLine(input, variant + 1),
    sentence(middle),
    priceLine(input),
    sentence(input.detail),
    limitLine(input),
    inboxLine(),
    "",
    preorderShort(input),
    "",
    hashtagLine(input),
  ]);
}

function restockProof(input: ProductInput, variant: number): string {
  return joinCaption([
    proofOpener(input, variant),
    sentence(
      [input.audience.trim() && `${input.audience.trim()} အတွက်`, input.detail.trim()]
        .filter(Boolean)
        .join(" "),
    ),
    priceLine(input),
    limitLine(input),
    questionLine(input, variant + 2),
    inboxLine(),
    "",
    preorderShort(input),
    "",
    hashtagLine(input),
  ]);
}

function shelfOpener(input: ProductInput, variant: number): string {
  const name = productName(input);
  const who = input.audience.trim() || "ဝတ်ချင်သူ";
  const sale = input.saleLabel.trim() || "sale";
  const options = [
    `${name} လေး တင်ပေးလိုက်တယ်။ ${who} အတွက် ${sale} လုပ်ထားတာပါ။`,
    `${who} ဆို ဒီ ${name} ကို ကြည့်စမ်းပါ။ ${sale} ချထားတယ်ရှင့်။`,
    `ဒီနေ့တော့ ${name} အကြောင်းပဲ ပြောမယ်။ ${who} နဲ့ တော်တဲ့ ပုံတွေပါ။ ${sale} ပါရှင့်။`,
  ];
  return pick(options, variant);
}

function proofOpener(input: ProductInput, variant: number): string {
  const name = productName(input);
  if (input.drop === "restock") {
    return pick(
      [
        `အရင်အသုတ် ${name} ကုန်တာ မြန်သွားလို့ ခု ပြန်ရောက်ပြီရှင့်။`,
        `Last round က ${name} မမှီလိုက်ရင် စိတ်မပူပါနဲ့။ ခု ပြန်ရှိပြီရှင့်။`,
      ],
      variant,
    );
  }
  return pick(
    [
      `${name} အသစ်ရောက်လာပြီ။ ဝယ်တဲ့ receipt ကို ပြပေးမယ်ရှင့်။`,
      `${name} ကို ဒီနေ့စတင်တင်တယ်။ Tag နဲ့ receipt ကို တွဲပြပေးမယ်ရှင့်။`,
    ],
    variant,
  );
}

function priceLine(input: ProductInput): string {
  const low = input.priceLow.trim();
  const high = input.priceHigh.trim();
  if (low && high) return `စျေးက ${low} ကနေ ${high} ကြားပါ။`;
  if (low || high) return `စျေးက ${low || high} ဝန်းကျင်ပါ။`;
  return "စျေးကို inbox မှာ ခုပေါက်နှုန်းအတိုင်း ပြောပေးမယ်ရှင့်။";
}

function limitLine(input: ProductInput): string {
  const end = input.endDate.trim();
  const sizes = input.sizesLeft.trim();
  if (end && sizes) {
    return `End date က ${end} မို့ နီးနေပြီ။ ${sizes} ပဲ ကျန်သေးတယ်ရှင့်။`;
  }
  if (end) return `End date က ${end} မို့ နီးနေပြီရှင့်။`;
  if (sizes) return `${sizes} ပဲ ကျန်သေးတယ်ရှင့်။`;
  return "Sale က မကြာခင် ပိတ်မယ်ရှင့်။";
}

function questionLine(input: ProductInput, variant: number): string {
  const sizes = input.sizesLeft.trim();
  const options = [
    sizes
      ? `မင်း size ဘယ်လောက်လဲ? ${sizes} ရှိသေးလား inbox မှာ မေးလို့ရတယ်။`
      : "မင်း size ဘယ်လောက်လဲ?",
    "ဒီထဲက ဘယ်ဟာကို အရင်ဝတ်ချင်လဲ?",
    "ယူမလား? ကြိုက်တဲ့အရောင်ကို comment လေးထားပေးပါ။",
  ];
  return pick(options, variant);
}

function inboxLine(): string {
  return "Inbox လာခဲ့ပါ။ Baht နဲ့ Yen အတိုင်း ခုပေါက်စျေးကို ပြန်ပြောပေးမယ်ရှင့်။";
}

function preorderShort(input: ProductInput): string {
  return [
    `Preorder က 50% prepaid ပါ။ ${sourceSentence(input.source)}`,
    "Air cargo 3 to 4 weeks။ Receipt ပြပေးပါတယ်။",
    "Payment ဝင်မှ order confirm တင်ပေးမယ်ရှင့်။",
  ].join("\n");
}

function sourceSentence(source: Source): string {
  switch (source) {
    case "japan":
      return "Japan official brand ကနေ တိုက်ရိုက်ယူတာပါ။";
    case "thai_warehouse":
      return "Thai warehouse က official brand ပစ္စည်းပါ။";
    case "bangkok":
      return "Bangkok က official brand ဆီကနေ တိုက်ရိုက်ယူတာပါ။";
  }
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
  const tags = ["#fortellaluxe", "#preorder", "#authentic"];
  tags.push(input.source === "japan" ? "#japandirect" : "#BkkDirect");
  const brandTag = brandHashtag(input.brand);
  if (brandTag && !tags.includes(brandTag)) tags.push(brandTag);
  return tags.slice(0, 5).join(" ");
}

function brandHashtag(brand: string): string {
  const slug = brand.toLowerCase().replace(/[^a-z0-9]+/g, "");
  if (!slug || slug === "fortella" || slug === "fortellaluxe") return "";
  return `#${slug}`;
}

function productName(input: ProductInput): string {
  const name = `${input.brand.trim()} ${input.item.trim()}`.trim();
  return name || "ဒီပစ္စည်း";
}

function sentence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  if (/[။.!?]$/.test(trimmed)) return trimmed;
  return `${trimmed}။`;
}

function pick<T>(options: readonly T[], variant: number): T {
  return options[variant % options.length];
}

function joinCaption(lines: string[]): string {
  const kept: string[] = [];
  for (const line of lines) {
    if (line === "" && (kept.length === 0 || kept[kept.length - 1] === "")) continue;
    if (line === "") {
      kept.push("");
      continue;
    }
    kept.push(line);
  }
  return kept.join("\n").trim();
}
