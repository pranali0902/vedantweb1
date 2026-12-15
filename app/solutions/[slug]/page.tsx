
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import CTA from "@/components/CTA";
import { products, servicePages } from "@/data/product";

const solutions = { ...products, ...servicePages };
type ProductSlug = keyof typeof solutions;

export function generateStaticParams() {
  return Object.keys(solutions).map((slug) => ({
    slug,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.hasOwn(solutions, slug)) {
    notFound();
  }

  const product = solutions[slug as ProductSlug];

  return (
    <>
      <section className="product-hero">
        <div className="container">
          <Link href="/what-we-offer" className="product-back">
            <ArrowLeft size={17} />
            Back to Solutions
          </Link>

          

          <h1>
            {product.name}
            <span>.</span>
          </h1>

          <h2>{product.subtitle}</h2>
          

          <p>{product.description}</p>

          <Link href="/contact" className="product-btn">
            {product.button}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        
<div className="product-hero-image">
  <img
    src={product.image}
    alt={product.name}
  />
</div>
       
      </section>

      <section className="product-features">
        <div className="container">
          <div className="product-section-heading">
            <span>OUR CAPABILITIES</span>
            <h2>
              Everything you need
              <br />
              <span>to manage your business.</span>
            </h2>
          </div>

          <div className="product-feature-grid">
  {product.features.map((feature, index) => {
    const Icon = feature.icon;

    return (
      <article
        className="product-feature-card"
        key={feature.title}
      >
        <div className="product-feature-icon">
          <Icon size={30} strokeWidth={1.7} />
        </div>

        

        <h3>{feature.title}</h3>

        <p>{feature.description}</p>
      </article>
    );
  })}
</div>
        </div>
      </section>

      <section className="product-services">
        <div className="container product-services-layout">
          <div>
            <span className="product-tag">
              WHAT WE PROVIDE
            </span>

            <h2>
              Our {product.name}
              <span> Services</span>
            </h2>

            <p>
              From consultation and implementation
              to customization and ongoing support,
              we help you get more from your technology.
            </p>
          </div>

          <div className="product-service-list">
            {product.services.map((service) => (
              <div key={service} className="product-service-item">
                <CheckCircle2 size={19} />
                <span>{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="product-benefits">
        <div className="container">
          <div className="product-section-heading">
            <span>BUSINESS ADVANTAGES</span>
            <h2>Why choose our solutions?</h2>
          </div>

          <div className="product-benefit-grid">
            {product.benefits.map((benefit) => (
              <div key={benefit} className="product-benefit">
                <CheckCircle2 size={20} />
                <p>{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <CTA />
    </>
  );
}
