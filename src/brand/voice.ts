/** Phrases taken from Fortella Luxe posts. Captions keep this warm shop voice. */
export const KEEP = {
  honorific: "ရှင့်",
  authenticity: "I gave you my word for Authenticity and Trust",
  orderNow: "U Can Order Now",
  checkWall: "ဆက်တင်ပေးအုံးမှာမို့ Don’t Forget to Check My Wall",
  prepaid: "half Prepaid (50%)",
  cargo: "Air Cargo - 3 to 4 weeks",
  receipt: "Trust: Receipt 🧾 ပြသပေးပါတယ်။",
  currencyNote:
    "Baht & Yen စျေးတွေ မငြိမ်တာကြောင့် စျေး အချိန်နဲ့ အမျှ ပြောင်းလဲ နိုင်ပါတယ်ရှင့်",
  confirmPrice: "Confirm ပြီးရင် တော့ အဲ့ စျေးတိုင်းလေးဘဲ ယူပါတယ်",
  paymentConfirm: "Paymentဝင်မှာသာ Order Confirm တင်ပေးပါမယ်ရှင်။",
} as const;

/** Blunt or generated lines. The Page voice stays soft: လေး, နော်, ခ, ရှင့်. */
export const BANNED_PHRASES = [
  "elevate your wardrobe",
  "here's the thing",
  "here’s the thing",
  "Price — CB",
  "Price - CB",
  "မင်း",
  "လာခဲ့ပါ",
] as const;

export function findBanned(text: string): string[] {
  const lower = text.toLowerCase();
  return BANNED_PHRASES.filter((phrase) => lower.includes(phrase.toLowerCase()));
}
