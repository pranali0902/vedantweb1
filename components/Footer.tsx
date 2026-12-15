
import Link from "next/link";
import {
  MapPin, Phone, Mail, ArrowUpRight
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          
          
          <p>
            Leading the way in business solutions.
            We help businesses simplify operations
            through reliable technology solutions.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <Link href="/who-we-are">Company</Link>
          <Link href="/what-we-offer">Produts</Link>
          <Link href="/#offerings">Services</Link>
          
          
          <Link href="/contact">Contact Us</Link>
        </div>

        <div>
          <h3>Our Solutions</h3>
          <Link href="/what-we-offer#tally">Tally Solutions</Link>
          <Link href="/what-we-offer#zoho">Zoho Solutions</Link>
          <Link href="/what-we-offer#cloud">Cloud Services</Link>
          <Link href="/what-we-offer#sap">SAP Business One</Link>
        </div>

        <div>
          <h3>Get in Touch</h3>
          <p><MapPin size={17} /> Thane, Maharashtra, India</p>
          <p><Phone size={17} /> +91 8655669996</p>
          <p><Mail size={17} /> info@vedantsoft.in</p>
          <Link href="/contact" className="footer-cta">
            Contact our team <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom container">
        <span>© 2026 Vedant Soft Solutions Pvt. Ltd.</span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  );
}
