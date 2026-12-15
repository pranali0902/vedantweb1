 
import Link from "next/link";
import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import AnimatedOfferings from "@/components/AnimatedOfferings";
import Testimonials from "@/components/Testimonials";
import {
  ArrowUpRight, Cloud, Database,
  Users, BriefcaseBusiness, Settings, ShieldCheck
} from "lucide-react";

const services = [
  {
    id: "tally",
    name: "Tally Solutions",
    description: "Accounting, inventory, GST and business management solutions.",
    icon: Database,
  },
  {
    id: "zoho",
    name: "Zoho Solutions",
    description: "Connected business applications for smarter workflows.",
    icon: BriefcaseBusiness,
  },
  {
    id: "cloud",
    name: "Cloud Services",
    description: "Secure and accessible cloud infrastructure for businesses.",
    icon: Cloud,
  },
  {
    id: "crm",
    name: "Udaan CRM",
    description: "Improve customer relationships and sales productivity.",
    icon: Users,
  },
  {
    id: "hrms",
    name: "HRMS",
    description: "Manage workforce processes and employee operations.",
    icon: Users,
  },
  {
    id: "sap",
    name: "SAP Business One",
    description: "Integrated ERP solutions for growing businesses.",
    icon: ShieldCheck,
  },
];

const reasons = [
  "Business-focused technology solutions",
  "Software implementation and customization",
  "Dedicated support and training",
  "Long-term customer relationships",
];

export default function Home() {
  return (
    <>
      <Hero />
      <AnimatedOfferings />

      <section className="intro-section section-padding">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">WHO WE ARE</span>
            <h2>
              Your Business Goals.
              <br />
              Our Technology Expertise.
            </h2>
          </div>

          <div>
            <p className="large-copy">
              Vedant Soft Solutions Pvt. Ltd. has been
              helping businesses adopt technology since
              2010. We bring together software solutions,
              implementation expertise and dedicated support.
            </p>
            <Link href="/who-we-are" className="text-link">
              Get to know us <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="services-section section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WHAT WE OFFER</span>
              <h2>Technology Solutions For Every Stage Of Growth.</h2>
            </div>
            <Link href="/what-we-offer" className="text-link">
              All solutions <ArrowUpRight />
            </Link>
          </div>

          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link
                  href={`/what-we-offer#${service.id}`}
                  className="service-card"
                  key={service.id}
                >
                  <div className="service-card-top">
                    
                    <Icon size={27} />
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <span className="card-arrow">
                    Explore solution <ArrowUpRight size={17} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="trust-section section-padding">
        <div className="container trust-grid">
          <div>
            <span className="eyebrow">WHY OUR PARTNERS TRUST US</span>
            <h2>Partnership built on trust. Progress built on technology.</h2>
            <p>
              We believe technology delivers its greatest value
              when it is aligned with real business needs.
            </p>
            <Link href="/why-partners-trust-us" className="primary-btn">
              Discover our approach <ArrowUpRight />
            </Link>
          </div>

          <div className="trust-list">
            {reasons.map((reason, index) => (
              <div className="trust-item" key={reason}>
                <span>0{index + 1}</span>
                <h3>{reason}</h3>
                <ArrowUpRight size={19} />
              </div>
            ))}
          </div>
        </div>
      </section>
<Testimonials />
      <CTA />
    </>
  );
}
