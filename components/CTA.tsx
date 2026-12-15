
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">LET'S BUILD SOMETHING BETTER</span>
          <h2>Ready to move your business forward?</h2>
          <p>
            Talk to our team about the right technology
            solutions for your business.
          </p>
        </div>

        <Link href="/contact" className="primary-btn">
          Start a conversation <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
