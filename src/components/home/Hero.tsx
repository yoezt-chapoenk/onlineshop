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
          src="/images/hero.webp"
          alt="Kacamata Hitam Stylish Korean Retro di atas alas biru tua"
          width={928}
          height={1002}
          sizes="(min-width: 1024px) 36vw, 84vw"
          priority
        />
        <span className="hero__product-caption">Kacamata Hitam Stylish Korean Retro</span>
      </div>

      <div className="hero__content">
        <div className="hero__eyebrow">SS 2026 Collection</div>
        <h1 className="hero__title">
          See the world<br />
          <em>differently.</em>
        </h1>
        <p className="hero__lede">
          Handcrafted eyewear for those who consider every detail. Italian acetate, Japanese hinges, lifetime craftsmanship.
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
