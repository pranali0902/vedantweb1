
"use client";

import { useState } from "react";

const testimonials = [
  {
    text: "Vedant is excellent in customer support and service with a well trained team which make the customer experience a little bit better.",
    name: "VIKAS PANDYA",
    designation: "Manager, Quest Performance Additives India Pvt Ltd",
    
  },
  {
    text: "I am happy and satisfied with vedant solutions, the co ordinator is superb in arranging, co ordinating & is always punctual.",
    name: "VIRAJ SINGH",
    designation: "Viraj Steel Industries.",
    
  },
  {
    text: "Vedant team is really superb, they provide immediate support whenever needed and all issues are resolved without taking much of time. We are really happy to be in association with vedant for tally solution.",
    name: "PRIYAL DAWDA",
    designation: "AVP Accounts, Loyalty Rewards Mgmt Pvt Ltd.",
    
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="testimonial-section section-padding">
      <div className="container testimonial-grid">

        {/* TESTIMONIALS */}
        <div className="testimonial-content">
          <h2>TESTIMONIALS</h2>

          <div className="testimonial-quote">
            <span className="quote-icon">“</span>

            <p key={activeIndex}>
              {activeTestimonial.text}
            </p>
          </div>

          <div className="testimonial-author" key={activeIndex}>
            

            <div>
              <h3>{activeTestimonial.name}</h3>
              <p>{activeTestimonial.designation}</p>
            </div>
          </div>

          {/* CLICKABLE DOTS */}
          <div className="testimonial-dots">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.name}
                type="button"
                className={
                  activeIndex === index ? "active" : ""
                }
                onClick={() => setActiveIndex(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-pressed={activeIndex === index}
              />
            ))}
          </div>
        </div>

        {/* HAPPY CLIENTS */}
        <div className="happy-clients">
          <h2>HAPPY CLIENTS</h2>

          <div className="client-logo-grid">
            <div className="client-logo">
              <img src="/regal.png" alt="Regal Remedies" />
            </div>

            <div className="client-logo">
              <img src="/sila.webp" alt="Sila" />
            </div>

            <div className="client-logo">
              <img src="/Voltas_logo.png" alt="Voltas" />
            </div>

            <div className="client-logo">
              <img src="/kiran.webp" alt="Kiran" />
            </div>

            <div className="client-logo">
              <img src="/loylty rewards.png" alt="Loylt Rewardz" />
            </div>

            <div className="client-logo">
              <img src="/menmom.png" alt="Mee Moms" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
