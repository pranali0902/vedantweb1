import Link from "next/link";
import { Home, Grid2X2, Building2, Mail, Wrench } from "lucide-react";

const items = [
  { label: "Home", href: "/#home", Icon: Home },
  
  { label: "Company", href: "/who-we-are", Icon: Building2 },
  { label: "Products", href: "/what-we-offer", Icon: Grid2X2 },
  { label: "Contact Us", href: "/contact", Icon: Mail },
];

const serviceLinks = [
  { label: "AMC", slug: "amc" },
  { label: "Corporate Training", slug: "corporate-training" },
  { label: "Implementation", slug: "implementation" },
  { label: "Tally Customization", slug: "tally-customization" },
  { label: "Web Development", slug: "web-development" },
];

export default function Navbar() {
  return (
    <aside className="side-rail" aria-label="Main navigation">
      <nav className="side-rail-links">
        {items.map(({ label, href, Icon }) => (
          <Link href={href} className="side-rail-link" key={label} aria-label={label}>
            <Icon size={24} strokeWidth={1.6} />
            <span>{label}</span>
          </Link>
        ))}
        <div className="side-rail-service-group">
          <Link href="/what-we-offer" className="side-rail-link" aria-label="Services">
            <Wrench size={24} strokeWidth={1.6} />
            <span>Services</span>
          </Link>
          <div className="side-rail-service-menu" aria-label="Services">
            {serviceLinks.map(({ label, slug }) => (
              <Link href={`/solutions/${slug}`} key={slug}>{label}</Link>
            ))}
          </div>
        </div>
      </nav>
      <Link href="/contact" className="rail-orb" aria-label="Contact Vedant Soft" />
    </aside>
  );
}
