"use client";

import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { site } from "@/data/site";
import { getProductPricingSummary } from "@/lib/pricing";
import { track, EVENTS } from "@/lib/analytics";
import styles from "./ProductCard.module.css";

export function priceLabel(product) {
  return getProductPricingSummary(product, site.features.publicPricing).primaryLabel;
}

export default function ProductCard({ product, section = "listing", priority = false, tall = false }) {
  const categoryName = product.category_name || product.category || null;
  const pricingSummary = getProductPricingSummary(product, site.features.publicPricing);
  const primary = product.images?.[0] || { src: `/images/products/${product.slug}.webp`, alt: product.name, pos: "50% 50%" };
  const secondary = product.images?.[1] || null;
  const useCasesList = Array.isArray(product.useCases) ? product.useCases : (Array.isArray(product.ideal_for) ? product.ideal_for : ["Shops", "Clinics"]);
  const onClick = () =>
    track(section === "featured" ? EVENTS.FEATURED_PRODUCT : EVENTS.SCREEN_DETAIL, {
      elementId: section === "featured" ? "featured_product_card" : "listing_product_card",
      elementLabel: product.name,
      entityType: "product",
      entityId: product.id,
      sku: product.sku,
      slug: product.slug,
      section,
    });

  // Subtle 3D tilt toward the pointer (mouse only; written to CSS vars).
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${px * 6}deg`);
    e.currentTarget.style.setProperty("--rx", `${py * -6}deg`);
  };
  const onLeave = (e) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  return (
    <article className={`${styles.card} ${tall ? styles.tall : ""}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <Link href={`/screens/${product.slug}`} className={styles.media} onClick={onClick} tabIndex={-1} aria-hidden="true">
        <Image
          src={primary.src}
          alt=""
          fill
          sizes="(max-width: 767px) 92vw, (max-width: 1279px) 46vw, 400px"
          quality={60}
          className={styles.img}
          style={{ objectPosition: primary.pos }}
          loading={priority ? "eager" : "lazy"}
        />
        {secondary && (
          <Image
            src={secondary.src}
            alt=""
            fill
            sizes="(max-width: 767px) 92vw, (max-width: 1279px) 46vw, 400px"
            quality={60}
            className={`${styles.img} ${styles.alt}`}
            style={{ objectPosition: secondary.pos }}
          />
        )}
        <span className={styles.badges}>
          {product.sample && <span className="badge badge--sample">Sample listing</span>}
          {product.badge && <span className="badge badge--green">{product.badge}</span>}
        </span>
      </Link>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{categoryName}</span>
          <span className={styles.sku}>{product.sku}</span>
        </div>
        <h3 className={styles.name}>
          <Link href={`/screens/${product.slug}`} onClick={onClick}>
            {product.name}
          </Link>
        </h3>
        <p className={styles.summary}>{product.summary}</p>

        <dl className={styles.facts}>
          <div>
            <dt>Format</dt>
            <dd>{product.format}</dd>
          </div>
          <div>
            <dt>Ideal for</dt>
            <dd>{useCasesList.slice(0, 2).join(", ")}</dd>
          </div>
        </dl>

        <div className={styles.foot}>
          <div className={styles.priceBlock}>
            <span
              className={`${styles.price} ${!pricingSummary.hasFixedPrice ? styles.priceQuote : ""}`}
            >
              {pricingSummary.primaryLabel}
            </span>
            {pricingSummary.secondaryNote && (
              <span className={styles.priceNote}>{pricingSummary.secondaryNote}</span>
            )}
          </div>
          <span className={styles.go} aria-hidden="true">
            <Icon name="arrow" size={18} />
          </span>
        </div>
      </div>
    </article>
  );
}
