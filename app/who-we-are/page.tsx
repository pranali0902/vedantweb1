
import CTA from "@/components/CTA";

export default function WhoWeAre() {
  return (
    <>
      <section className="inner-hero">
        <div className="container">
          <span className="eyebrow">WHO WE ARE</span>
          <h1>We bring technology and business together.</h1>
          <p>
            A technology solutions partner focused on
            simplifying business operations and creating
            lasting value.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container intro-grid">
          <img
            src="/story.jpg"
            alt="Vedant Soft"
            className="section-logo"
          />
          <div>
            <p className="large-copy">
              Vedant Soft Pvt. Ltd. is acknowledged organization highly engaged in providing quality IT Solutions which comprises numerous types of softwares. We are Tally Certified Partners for sales and solution for more than 13 years, Plus we provide sales and solutions for SAP, ZOHO, HRMS and many more.
            </p>
            <p className="large-copy">
             We bring in professional experience of over two decades to solve management challenges in financial services industry, lead business units to higher toplines, improve supplier eco-system and embed operation excellence.
</p>
<p className="large-copy">
Vedant Soft started its journey in the year 2011 by our Director Mr. Yuvraj Marathe And over a Decade of experience our Company believes in continuous innovation and sincere quality pursuits.

Our team has comprehensive market experience and vast pool of information on many programming, software and hardware topics that has enabled us in providing our customers optimum quality service assortment according to their need and necessities.
            </p>
          </div>
        </div>
      </section>

      <section className="soft-section section-padding" id="mission">
        <div className="container three-grid">
          <article className="info-card">
            <span className="eyebrow">01 / MISSION</span>
            <h2>Make technology useful.</h2>
            <p>
              Deliver reliable services and technology
              that help businesses improve and grow.
            </p>
          </article>

          <article className="info-card">
            <span className="eyebrow">02 / VISION</span>
            <h2>Build better experiences.</h2>
            <p>
              Create hassle-free IT solutions and services
              that make business operations simpler.
            </p>
          </article>

          <article className="info-card" id="values">
            <span className="eyebrow">03 / VALUES</span>
            <h2>Put people first.</h2>
            <p>
              Prioritize business ethics, genuine value,
              responsiveness and lasting partnerships.
            </p>
          </article>
        </div>
      </section>

      <CTA />
    </>
  );
}
