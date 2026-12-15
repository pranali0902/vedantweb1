"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Database,
  Users,
  Cloud,
  BriefcaseBusiness,
} from "lucide-react";

const categories = [
  {
    number: "01",
    title: "Tally Prime Solutions",
    services: ["The right Tally license, set up in a day", "Move data from older Tally safely", "Get your team productive from day one", "Small changes that fit your workflow"],
    labels: ["LICENSING", "MIGRATION", "TRAINING", "CUSTOMIZATION"],
    icon: Database,
    gradient: "linear-gradient(135deg,#172C50,#245A91)",
  },
  {
    number: "02",
    title: "Tally on Cloud",
    services: ["Access Tally securely from anywhere", "Keep company data protected", "Work together from multiple locations", "Get help when your team needs it"],
    labels: ["HOSTING", "SECURITY", "MULTI-USER", "SUPPORT"],
    icon: BriefcaseBusiness,
    gradient: "linear-gradient(135deg,#242C50,#68518B)",
  },
  {
    number: "03",
    title: "Compliance & Audit",
    services: ["Track every change in your books", "Stay on top of GST requirements", "Review activity with confidence", "Control access across your team"],
    labels: ["AUDIT TRAIL", "GST", "REVIEW", "ACCESS"],
    icon: Users,
    gradient: "linear-gradient(135deg,#123C48,#267C7C)",
  },
  {
    number: "04",
    title: "Reports & Automation",
    services: ["Share live reports in the browser", "See your business at a glance", "Get notified about key activity", "Connect reports to your workflow"],
    labels: ["BROWSER REPORTS", "DASHBOARDS", "ALERTS", "INTEGRATIONS"],
    icon: Cloud,
    gradient: "linear-gradient(135deg,#142D55,#2868A9)",
  },
];

export default function AnimatedOfferings() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section className="offerings-section" id="offerings">
      <div className="offerings-container">
        <motion.div
          className="offerings-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2>What We Offer</h2>
          <p>From first install to daily reporting, one partner for your whole Tally setup.</p>
        </motion.div>

        <div className="offerings-layout" role="tablist" aria-label="Our services">
          {categories.map((item, index) => {
            const isActive = active === index;
            const Icon = item.icon;

            return (
              <article
                className={`offering-panel${isActive ? " active" : ""}`}
                key={item.number}
                onMouseEnter={() => setActive(index)}
              >
                <button
                  type="button"
                  className="offering-panel-trigger"
                  id={`offer-tab-${item.number}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`offer-panel-${item.number}`}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                >
                  <span className="offering-number">{item.number}</span>
                  <span className="offering-tab-title">{item.title}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      className="offering-panel-content"
                      id={`offer-panel-${item.number}`}
                      role="tabpanel"
                      aria-labelledby={`offer-tab-${item.number}`}
                      key={item.number}
                      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      transition={{ duration: reduceMotion ? 0 : 0.28, delay: reduceMotion ? 0 : 0.12 }}
                    >
                      <div className="offering-services">
                        {item.services.map((service, serviceIndex) => (
                          <div className="offering-service" key={service}>
                            <span>
                              <small>{item.labels[serviceIndex]}</small>
                              {service}
                            </span>
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </div>
                        ))}
                      </div>

                      <div className="offering-visual" style={{ background: item.gradient }} aria-hidden="true">
                        <span className="offer-glow-dot dot-one" />
                        <span className="offer-glow-dot dot-two" />
                        <span className="offer-glow-dot dot-three" />
                        <span className="offer-glow-dot dot-four" />
                        <span className="offer-glow-dot dot-five" />
                        <Icon className="offering-visual-icon" size={42} strokeWidth={1.2} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
