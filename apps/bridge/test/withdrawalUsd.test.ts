import assert from "node:assert/strict";
import test from "node:test";
import { formatWithdrawalUsd, scaledUsdPrice, usdToPiconero } from "../src/lib/withdrawalUsd";

test("USD entry floors at one piconero and the estimate rounds to cents", () => {
  const rate = scaledUsdPrice(300)!;
  const amount = usdToPiconero("100.00", rate)!;
  assert.equal(amount, BigInt("333333333333"));
  assert.equal(formatWithdrawalUsd(amount, rate), "100.00");
  assert.equal(formatWithdrawalUsd(BigInt("999000000000"), rate), "299.70");
});

test("fractional quotes and cent inputs use decimal arithmetic", () => {
  const rate = scaledUsdPrice(250.125)!;
  assert.equal(usdToPiconero("500.25", rate), BigInt("2000000000000"));
  assert.equal(formatWithdrawalUsd(BigInt("1000000000000"), rate), "250.13");
  assert.equal(usdToPiconero(".01", scaledUsdPrice(200)!), BigInt("50000000"));
});

test("invalid dollar amounts and unusable prices are rejected", () => {
  for (const text of ["", ".", "1.001", "-1", "1e3", "1,00", "1.2.3"]) {
    assert.equal(usdToPiconero(text, scaledUsdPrice(200)!), null);
  }
  for (const price of [undefined, 0, -1, NaN, Infinity, 1e-12]) {
    assert.equal(scaledUsdPrice(price), null);
  }
});
