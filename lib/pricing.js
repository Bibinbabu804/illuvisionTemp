import { formatINR } from "../data/catalog.js";

export const REQUEST_QUOTE_LABEL = "Request a Quote";

export const PRICING_PLAN_LABELS = {
  founding: "Founding Partner",
  outright: "Buy Outright",
  regular: "Regular",
};

/**
 * Strictly parse a numeric monetary value without coercing null/empty to zero.
 * Zero (0) is preserved as a valid numeric amount and never treated as null.
 */
export function toValidPrice(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === "string" && value.trim() === "") return null;
  const num = Number(value);
  return Number.isFinite(num) && num >= 0 ? num : null;
}

/**
 * Resolve the price of a specific commercial pricing option on a variant.
 * Never falls back to another option or to the parent product price.
 */
export function getVariantOptionPrice(variant, plan = "founding") {
  if (!variant) return null;
  switch (plan) {
    case "outright":
      return toValidPrice(variant.outright ?? variant.outright_price);
    case "regular":
      return toValidPrice(variant.regular ?? variant.regular_price);
    case "founding":
    default:
      return toValidPrice(variant.founding ?? variant.founding_price);
  }
}

/**
 * Summarize fixed vs quote-only state for a single variant.
 */
export function getVariantPricingState(variant) {
  const regular = getVariantOptionPrice(variant, "regular");
  const founding = getVariantOptionPrice(variant, "founding");
  const outright = getVariantOptionPrice(variant, "outright");
  const hasAnyFixedPrice = regular !== null || founding !== null || outright !== null;
  const hasQuoteOnlyOptions = regular === null || founding === null || outright === null;

  return {
    regular,
    founding,
    outright,
    hasAnyFixedPrice,
    allQuoteOnly: !hasAnyFixedPrice,
    hasQuoteOnlyOptions,
  };
}

/**
 * Format an individual price cell or option value.
 */
export function formatOptionPrice(value, formatFn = formatINR) {
  const valid = toValidPrice(value);
  return valid !== null ? formatFn(valid) : REQUEST_QUOTE_LABEL;
}

/**
 * Compute authoritative listing-card & overview pricing summary for a product.
 *
 * Precedence rule:
 * - When active variants exist, variant pricing is authoritative; parent product.price
 *   is never inherited as the price of a quote-only variant.
 * - Null prices are strictly excluded from minimum price calculations.
 * - When no variants exist, parent product.price is used (null => Request a Quote).
 */
export function getProductPricingSummary(product, publicPricing = true) {
  if (!publicPricing || !product) {
    return {
      mode: "quote_only",
      startingPrice: null,
      primaryLabel: REQUEST_QUOTE_LABEL,
      secondaryNote: null,
      hasFixedPrice: false,
      hasQuoteOnlyOptions: true,
    };
  }

  const variants = Array.isArray(product.variants) ? product.variants : [];

  if (variants.length > 0) {
    const foundingPrices = [];
    const allPrices = [];
    let hasQuoteOnlyOptions = false;

    for (const v of variants) {
      const state = getVariantPricingState(v);
      if (state.founding !== null) foundingPrices.push(state.founding);
      if (state.regular !== null) allPrices.push(state.regular);
      if (state.founding !== null) allPrices.push(state.founding);
      if (state.outright !== null) allPrices.push(state.outright);
      if (state.hasQuoteOnlyOptions) hasQuoteOnlyOptions = true;
    }

    const startingPrice =
      foundingPrices.length > 0
        ? Math.min(...foundingPrices)
        : allPrices.length > 0
          ? Math.min(...allPrices)
          : null;

    if (startingPrice === null) {
      return {
        mode: "quote_only",
        startingPrice: null,
        primaryLabel: REQUEST_QUOTE_LABEL,
        secondaryNote: null,
        hasFixedPrice: false,
        hasQuoteOnlyOptions: true,
      };
    }

    const mode = hasQuoteOnlyOptions ? "mixed" : "fixed";
    return {
      mode,
      startingPrice,
      primaryLabel: `${variants.length > 1 ? "From " : ""}${formatINR(startingPrice)}`,
      secondaryNote: mode === "mixed" ? "Some options require a quote" : null,
      hasFixedPrice: true,
      hasQuoteOnlyOptions,
    };
  }

  // Fallback when product has no variants: honor backend pricing_summary or parent product.price
  const summary = product.pricing_summary;
  const directPrice = toValidPrice(summary?.starting_price ?? product.price);
  if (directPrice === null) {
    return {
      mode: "quote_only",
      startingPrice: null,
      primaryLabel: REQUEST_QUOTE_LABEL,
      secondaryNote: null,
      hasFixedPrice: false,
      hasQuoteOnlyOptions: true,
    };
  }

  const isMixed = summary?.mode === "mixed";
  return {
    mode: isMixed ? "mixed" : "fixed",
    startingPrice: directPrice,
    primaryLabel: formatINR(directPrice),
    secondaryNote: isMixed ? "Some options require a quote" : null,
    hasFixedPrice: true,
    hasQuoteOnlyOptions: isMixed,
  };
}

/**
 * Build standards-compliant Schema.org Offer / AggregateOffer strictly from real
 * numeric prices. Never outputs zero-valued or fabricated offers for quote-only items.
 */
export function getStructuredOffers(product, canonicalUrl, publicPricing = true) {
  if (!publicPricing || !product) return null;

  const currency = product.currency || product.currency_code || "INR";
  const variants = Array.isArray(product.variants) ? product.variants : [];
  const availability = product.stock ? `https://schema.org/${product.stock}` : undefined;

  if (variants.length > 0) {
    const validPrices = [];
    for (const v of variants) {
      const state = getVariantPricingState(v);
      const preferred = state.founding ?? state.outright ?? state.regular;
      if (preferred !== null) validPrices.push(preferred);
    }

    if (validPrices.length === 0) {
      return null;
    }

    const low = Math.min(...validPrices);
    const high = Math.max(...validPrices);

    if (validPrices.length === 1 || low === high) {
      return {
        "@type": "Offer",
        name: `${product.name} — Founding Partner Program`,
        price: low,
        priceCurrency: currency,
        url: canonicalUrl,
        eligibleCustomerType: "https://schema.org/Business",
        ...(availability && { availability }),
      };
    }

    return {
      "@type": "AggregateOffer",
      lowPrice: low,
      highPrice: high,
      offerCount: validPrices.length,
      priceCurrency: currency,
      url: canonicalUrl,
    };
  }

  const parentPrice = toValidPrice(product.price);
  if (parentPrice === null) return null;

  return {
    "@type": "Offer",
    name: `${product.name} — Founding Partner Program`,
    price: parentPrice,
    priceCurrency: currency,
    url: canonicalUrl,
    eligibleCustomerType: "https://schema.org/Business",
    ...(availability && { availability }),
  };
}
