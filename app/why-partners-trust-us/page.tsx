
import CTA from "@/components/CTA";
import { ShieldCheck, HeartHandshake, Headset, Target } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Experience and expertise",
    text: "A team focused on practical business software and implementation.",
  },
  {
    icon: HeartHandshake,
    title: "Long-term partnerships",
    text: "We value relationships that continue beyond the initial implementation.",
  },
  {
    icon: Headset,
    title: "Dedicated support",
    text: "Training, technical assistance and ongoing customer support.",
  },
  {
    icon: Target,
    title: "Business-first approach",
    text: "Solutions selected around your business requirements and objectives.",
  },
];

export default function WhyTrustUs() {
  return (
    <>
      <section className="inner-hero">
        <div className="container">
          <span className="eyebrow">WHY OUR PARTNERS TRUST US</span>
          <h1>Trust is built through every solution we deliver.</h1>
          <p>
            Our approach combines technology knowledge,
            responsive support and a commitment to
            customer success.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container service-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article className="service-card" key={benefit.title}>
                <Icon size={30} />
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <CTA />
    </>
  );
}
