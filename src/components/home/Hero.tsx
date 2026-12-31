import Image from "next/image";
import Link from "next/link";

// Hero is a Server Component. All hover/animation state is driven by CSS
// in globals.css (`.hero-*` classes), so the 100vh markup ships as zero
// client JS.

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />

      <div className="hero__product">
        <Image
          className="hero__photo"
          src="/images/hero-kacamata.webp"
          alt="Kacamata hitam pria model kotak klasik"
          width={1560}
          height={702}
          sizes="(min-width: 1024px) 46vw, 84vw"
          priority
        />
      </div>

      <div className="hero__content">
        <div className="hero__eyebrow">Juragan Grosir</div>
        <h1 className="hero__title">
          Grosir kacamata
        </h1>
        <p className="hero__lede">
          Kacamata hitam, anti radiasi, dan photochromic. Makin banyak makin murah: harga grosir mulai 6 pcs.
        </p>
        <div className="hero__ctas">
          <Link href="/shop" className="hero__cta hero__cta--primary">
            Shop Now
          </Link>
          <Link href="/collections" className="hero__cta hero__cta--ghost">
            View Collections
          </Link>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
