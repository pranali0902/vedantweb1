import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import ParticleField from "@/components/ParticleField";

export default function Hero() {
  return (
    <section className="hero" id="home" data-navbar-theme="dark">
      <ParticleField />
      <div className="hero-video-overlay" />
      <div className="hero-glow" />
      <div className="hero-grid">
        <div className="hero-brand">
          <Image src="/logo.png" alt="Vedant Soft" width={4822} height={1286} priority />
        </div>
        <div className="hero-content">
          <h1>From <strong>Ledgers</strong><br />to <strong>Insights</strong></h1>
          <p>Tally, Cloud and Reporting Partner for Growing Businesses</p>
          <div className="hero-search-wrapper"><SearchBar /></div>
          <p className="hero-privacy">We may collect and process your personal information. By using this chat, you agree to our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
          <div className="hero-pills">
            {["Tally Prime", "Tally on Cloud", "Audit Trail", "Custom Reports", "GST Compliance", "Support"].map((item) => <Link href="/#offerings" key={item}>{item}</Link>)}
          </div>
          <div className="hero-actions">
            <Link href="/who-we-are" className="secondary-btn"><Play size={16} /> Discover Vedant <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
