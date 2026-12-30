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
          alt="Kacamata Hitam Kotak Retro Korea di atas alas biru tua"
          width={928}
          height={1002}
          sizes="(min-width: 1024px) 36vw, 84vw"
          priority
        />
        <span className="hero__product-caption">Kacamata Hitam Kotak Retro Korea</span>
      </div>

      <div className="hero__content">
        <div className="hero__eyebrow">Juragan Grosir</div>
        <h1 className="hero__title">
          Grosir kacamata,<br />
          <em>satuan juga bisa.</em>
        </h1>
        <p className="hero__lede">
          Kacamata hitam, anti radiasi, dan photochromic. Makin banyak makin murah: harga turun otomatis mulai 6 pcs, lalu turun lagi mulai 12 pcs per warna.
        </p>
        <div className="hero__ctas">
          <Link href="/shop" className="hero__cta hero__cta--primary">
            Belanja
          </Link>
          <Link href="/collections" className="hero__cta hero__cta--ghost">
            Lihat Koleksi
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
