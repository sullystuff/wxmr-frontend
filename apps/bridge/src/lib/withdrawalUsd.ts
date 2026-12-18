import { PICONERO_PER_XMR } from "@wxmr/core";

// Scale the quote before doing any amount arithmetic. USD entry rounds down
// to a whole piconero, while the display rounds to the nearest cent.
const scale = BigInt(100_000_000);
const cents = BigInt(100);
const denominator = PICONERO_PER_XMR * scale;

export function scaledUsdPrice(price: number | undefined): bigint | null {
  if (!price) return null;
  const scaled = Math.round(price * Number(scale));
  return Number.isSafeInteger(scaled) && scaled > 0 ? BigInt(scaled) : null;
}

export function usdToPiconero(input: string, rate: bigint): bigint | null {
  const text = input.trim();
  if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(text)) return null;
  const [whole, fraction = ""] = text.split(".");
  const amount = BigInt(whole || "0") * cents + BigInt(fraction.padEnd(2, "0"));
  return (amount * denominator) / (rate * cents);
}

export function formatWithdrawalUsd(amount: bigint, rate: bigint): string {
  const rounded = (amount * rate * cents + denominator / BigInt(2)) / denominator;
  return `${rounded / cents}.${String(rounded % cents).padStart(2, "0")}`;
}
