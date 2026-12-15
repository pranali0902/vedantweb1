"use client";
import CTA from "@/components/CTA";
import type React from "react";
import Link from "next/link";

import {
  Database,
  Cloud,
  BriefcaseBusiness,
  Users,
  Settings,
  ShieldCheck,
  ArrowUpRight
} from "lucide-react";
import { useEffect, useRef } from "react";

const offerings = [
  {
    id: "tally",
    name: "Tally & TallyPrime",
    icon: Database,
    text: "Accounting, GST, inventory, reporting, Tally AMC, implementation and customization.",
    tag: "ACCOUNTING SOLUTIONS",
  },
  {
    id: "zoho",
    name: "Zoho Solutions",
    icon: BriefcaseBusiness,
    text: "Zoho CRM, Books, Creator, Desk, Inventory and connected business applications.",
    tag: "BUSINESS APPLICATIONS",
  },
  {
    id: "cloud",
    name: "Cloud Services",
    icon: Cloud,
    text: "Cloud hosting and business access solutions for secure and flexible operations.",
    tag: "CLOUD TECHNOLOGY",
  },
  {
    id: "crm",
    name: "Udaan CRM",
    icon: Users,
    text: "Customer relationship management and sales workflow solutions.",
    tag: "CUSTOMER MANAGEMENT",
  },
  
  {
    id: "sap",
    name: "SAP Business One",
    icon: ShieldCheck,
    text: "ERP implementation and business management solutions.",
    tag: "ENTERPRISE ERP",
  },
  
];

export default function WhatWeOffer() {
 const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
  const section = sectionRef.current;

  if (!section) return;

  const observer = new IntersectionObserver(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("offer-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  const elements =
    section.querySelectorAll<HTMLElement>(".offer-reveal");

  elements.forEach((element: HTMLElement) => {
    observer.observe(element);
  });

  return () => observer.disconnect();
}, []);
  return (
    <>
      <section className="inner-hero offer-hero">
        <div className="container offer-hero-content">
          <span className="eyebrow">WHAT WE OFFER</span>

          <h1>
            Solutions designed around
            <span> your business.</span>
          </h1>

          <p>
            From accounting and ERP to cloud and
            automation, we help connect your business
            with the right technology.
          </p>

          <a href="#our-solutions" className="offer-scroll">
            EXPLORE OUR SOLUTIONS
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <section
        className="offerings-section"
        id="our-solutions"
        ref={sectionRef}
      >
        <div className="offerings-container">

          <div className="offer-heading offer-reveal">
            <span className="offer-label">
              OUR EXPERTISE
            </span>

            <h2>
              Technology that moves
              <span> business forward.</span>
            </h2>

            <p>
              Discover integrated technology solutions
              designed to simplify operations, improve
              productivity and support business growth.
            </p>
          </div>

          <div className="offerings-grid">
            {offerings.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="offer-card offer-reveal"
                  id={item.id}
                  key={item.id}
                  style={{
  "--card-delay": `${index * 100}ms`,
} as React.CSSProperties}
                >
                  <div className="offer-card-top">
                    

                    <span className="offer-icon">
                      <Icon size={27} strokeWidth={1.7} />
                    </span>
                  </div>

                  <span className="offer-card-tag">
                    {item.tag}
                  </span>

                  <h3>{item.name}</h3>

                  <p>{item.text}</p>

                  <Link
  href={`/solutions/${item.id}`}
  className="offer-card-bottom"
>
  <span>EXPLORE SOLUTION</span>
  <ArrowUpRight size={19} />
</Link>

                  <div className="offer-card-line"></div>
                </article>
              );
            })}
          </div>

          <div className="offer-bottom-note offer-reveal">
            <span className="offer-note-dot"></span>
            <p>
              One technology partner. Multiple solutions.
              Endless possibilities.
            </p>
          </div>

        </div>
      </section>

      <CTA />
    </>
  );
}
