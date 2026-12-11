
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay" />

      <div className="hero-content container">

        <div className="hero-copy">

          <span className="eyebrow">
            ENGINEERING • SAFETY • INNOVATION
          </span>

          <h1>
            Water Tanks,
            <br />
            Fire Pumps,
            <br />
            <span>Safety Systems.</span>
          </h1>

          <p className="hero-description">
            Trusted partners for water storage, fire safety,
            and integrated safety systems across Nigeria.
            Engineering reliable solutions for homes,
            businesses and industries.
          </p>

          <div className="hero-actions">
            <Link href="/contact" className="primary-button">
              Request a Consultation
              <ArrowUpRight size={17} />
            </Link>

            <Link href="/services" className="secondary-button">
              Explore Our Solutions
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>

        <div className="hero-feature">

          <div className="feature-image" />

          <div className="feature-content">
            <span className="feature-label">
              WHAT WE DO
            </span>

            <h3>
              Complete Engineering & Safety Solutions
            </h3>

            <p>
              From water storage installations to
              fire protection systems, we deliver
              solutions designed around your needs.
            </p>

            <Link href="/services">
              Discover our services
              <ArrowUpRight size={15} />
            </Link>
          </div>

        </div>

      </div>

      <div className="hero-bottom">
        <span>COMERCIO INTERNATIONAL LIMITED</span>
        <span className="scroll-indicator">
          SCROLL TO EXPLORE ↓
        </span>
      </div>

    </section>
  );
}
