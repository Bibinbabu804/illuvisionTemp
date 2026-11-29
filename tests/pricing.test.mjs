import test from "node:test";
import assert from "node:assert/strict";
import {
  REQUEST_QUOTE_LABEL,
  toValidPrice,
  getVariantOptionPrice,
  getVariantPricingState,
  getProductPricingSummary,
  getStructuredOffers,
} from "../lib/pricing.js";

test("toValidPrice preserves numeric 0 and rejects null/empty without coercing to 0", () => {
  assert.equal(toValidPrice(null), null);
  assert.equal(toValidPrice(undefined), null);
  assert.equal(toValidPrice(""), null);
  assert.equal(toValidPrice("   "), null);
  assert.equal(toValidPrice(0), 0);
  assert.equal(toValidPrice("0"), 0);
  assert.equal(toValidPrice(35800.5), 35800.5);
  assert.equal(toValidPrice(-50), null);
});

test("mixed business scenario: 32, 43, 50, 55 inch variants", () => {
  const product = {
    name: "Wall Mount Display",
    slug: "wall-mount-display",
    price: null,
    currency: "INR",
    variants: [
      { size: 32, display: "Illuvision", regular: 40000, founding: 30000, outright: 32000 },
      { size: 43, display: "Illuvision", regular: null, founding: 35800, outright: 38500 },
      { size: 50, display: "Panasonic", regular: null, founding: null, outright: 74900 },
      { size: 55, display: "Panasonic", regular: null, founding: null, outright: null },
    ],
  };

  const summary = getProductPricingSummary(product, true);
  assert.equal(summary.mode, "mixed");
  assert.equal(summary.startingPrice, 30000);
  assert.equal(summary.primaryLabel, "From ₹30,000");
  assert.equal(summary.secondaryNote, "Some options require a quote");

  // Option isolation: 50 inch founding is null (never falls back to outright 74900)
  assert.equal(getVariantOptionPrice(product.variants[2], "founding"), null);
  assert.equal(getVariantOptionPrice(product.variants[2], "outright"), 74900);
  assert.equal(getVariantPricingState(product.variants[3]).allQuoteOnly, true);

  // SEO structured data: AggregateOffer uses only real numeric offers (30000..74900), 3 priced variants
  const offers = getStructuredOffers(product, "https://illuvision.in/screens/wall-mount-display", true);
  assert.equal(offers["@type"], "AggregateOffer");
  assert.equal(offers.lowPrice, 30000);
  assert.equal(offers.highPrice, 74900);
  assert.equal(offers.offerCount, 3);
});

test("all-quote-only variants never inherit parent product.price or output Offer schema", () => {
  const product = {
    name: "Custom Display",
    slug: "custom-display",
    price: 25000, // parent price must not leak into quote-only variants
    variants: [
      { size: 55, display: "Panasonic", regular: null, founding: null, outright: null },
    ],
  };

  const summary = getProductPricingSummary(product, true);
  assert.equal(summary.mode, "quote_only");
  assert.equal(summary.startingPrice, null);
  assert.equal(summary.primaryLabel, REQUEST_QUOTE_LABEL);
  assert.equal(summary.secondaryNote, null);

  const offers = getStructuredOffers(product, "https://illuvision.in/screens/custom-display", true);
  assert.equal(offers, null);
});

test("product without variants preserves product-level fixed and null behavior", () => {
  const priced = getProductPricingSummary({ price: 42000, variants: [] }, true);
  assert.equal(priced.mode, "fixed");
  assert.equal(priced.primaryLabel, "₹42,000");

  const quoteOnly = getProductPricingSummary({ price: null, variants: [] }, true);
  assert.equal(quoteOnly.mode, "quote_only");
  assert.equal(quoteOnly.primaryLabel, REQUEST_QUOTE_LABEL);
});
