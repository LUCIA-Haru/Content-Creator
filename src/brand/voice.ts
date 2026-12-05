/** Phrases taken from Fortella Luxe posts. Captions keep these facts. */
export const KEEP = {
  honorific: "ရှင့်",
  authenticity: "I gave you my word for Authenticity and Trust",
  prepaid: "50% prepaid",
  cargo: "Air cargo 3 to 4 weeks",
  receipt: "Receipt ပြပေးပါတယ်",
  currencyNote:
    "Baht နဲ့ Yen စျေးမငြိမ်လို့ စျေးက အချိန်နဲ့အမျှ ပြောင်းနိုင်ပါတယ်ရှင့်",
  paymentConfirm: "Payment ဝင်မှ order confirm တင်ပေးမယ်ရှင့်",
} as const;

/**
 * Lines that read like a generated ad, or like the old catalog template
 * that hid the price behind "CB".
 */
export const BANNED_PHRASES = [
  "elevate your wardrobe",
  "here's the thing",
  "here’s the thing",
  "Price — CB",
  "Price - CB",
  "—",
] as const;

export function findBanned(text: string): string[] {
  const lower = text.toLowerCase();
  return BANNED_PHRASES.filter((phrase) => lower.includes(phrase.toLowerCase()));
}
