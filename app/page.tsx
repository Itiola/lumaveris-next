import Link from "next/link";
import { InsightCard } from "@/components/InsightCard";
import { ContactForm } from "@/components/ContactForm";
import { getInsights } from "@/lib/insights";
import { FeaturedInsight } from "@/components/FeaturedInsight";



const capabilities = [
  ["Technology Strategy, Transformation & Architecture", "We help organizations align technology investments with business goals and design scalable, integrated landscapes that support those goals. This includes strategies, roadmaps, transformation initiatives, and enterprise architecture that improve performance, agility, and long-term value."],
  ["Technology Governance, Risk & Assurance", "We help organizations align technology decisions with business objectives while managing risk with accountability. We establish governance frameworks, assess technology risks, strengthen controls, and provide assurance that supports resilience, compliance, and executive oversight."],
  ["Software Development", "Design and engineering of bespoke digital solutions aligned to enterprise requirements. We build scalable, secure, and maintainable systems across applications, platforms, and data ecosystems to address specific business needs."],
  ["Data, Analytics & AI", "We help organizations turn data into insight and apply practical AI where it creates measurable value. We design data solutions, reporting platforms, and analytics capabilities that support informed decisions, automation, operational efficiency, and growth."],
  ["Cloud & Infrastructure", "Cloud & Infrastructure services help organizations build and optimize reliable technology foundations. We support cloud adoption, infrastructure modernization, and operational resilience to enable secure and scalable business operations."],
  ["Cybersecurity", "Cybersecurity services help organizations protect their systems, data, and operations from cyber threats. We assess risks, strengthen security controls, improve resilience, and implement security strategies that support business objectives and regulatory requirements."],
  ["Enterprise Platforms", "Enterprise Platforms services help organizations maximize the value of their business applications and technology platforms. We provide advisory, implementation, integration, and optimization that improve operational efficiency and business performance."],
  ["Project & Program Management", "Project & Program Management services help organizations successfully deliver strategic initiatives. We provide governance, planning, and oversight to ensure projects and programs achieve their intended outcomes."]
];


const services = [
  ["advisory", "Advisory", "Senior-level strategic and technical guidance for complex decisions and transformation agendas. We bring structured thinking, external perspective, and domain depth to support executive teams in reducing uncertainty and improving decision quality."],
  ["development", "Development", "Design and engineering of bespoke digital solutions aligned to enterprise requirements. We build scalable, secure, and maintainable systems across applications, platforms, and data ecosystems to address specific business needs."],
  ["implementation", "Implementation", "We execute the implementation of enterprise-grade platforms such as ERP, CRM, and related core business systems. Our approach ensures seamless configuration, systems integration, data alignment, and enterprise-wide adoption, translating software capability into operational performance."],
  ["managed-services", "Manage, Operate and Run (MOR)", "End-to-end ownership of defined business or technology functions, delivered with accountability for performance, reliability, and continuous improvement. We ensure operational excellence, scalability, and governance across critical systems and processes."],
  ["ongoing-consulting", "Consulting-as-a-Service (CaaS)", "An on-demand engagement model providing continuous access to senior consulting and technical expertise. We integrate directly with client teams to support priority initiatives, accelerate decision-making, and drive execution without the constraints of traditional project-based consulting."]
];

const sectors = [
  ['Primary', 'We support organizations in the primary sector including agriculture, mining, oil and gas, and natural resource industries with solutions that improve operational efficiency, resource management, and data-driven decision-making across complex field operations and supply chains.'],
  ['Secondary', 'We work with manufacturing, construction, and industrial enterprises to enhance production efficiency, optimize processes, and implement digital systems that improve quality control, supply chain coordination, and overall operational performance.'],
  ['Tertiary', 'We partner with service-based organizations across finance, telecommunications, retail, healthcare, and professional services to drive customer experience improvement, digital transformation, and scalable operational systems that support growth and competitiveness.'],
  ['Public', 'We support government agencies and public institutions in improving service delivery, transparency, and operational efficiency through technology-enabled transformation, data-driven governance, and modernized digital infrastructure.']
];

export default async function HomePage() {
  const allInsights = await getInsights();
  const featured = allInsights.find(insight => insight.featured) ?? allInsights[0];
  const recent = allInsights.filter(insight => insight.slug !== featured?.slug).slice(0, 2);

  return (
    <div className="site-home">
      <section className="home-hero home-landing-hero" id="hero">
        <div className="container home-hero-grid">
          <div>
            <h1>Technology Consulting for Intelligent Business Transformation</h1>
            <p className="home-intro">We integrate economics, strategy, and data as embedded intelligence layers to develop effective and efficient solutions for our clients.</p>
            <div className="home-actions">
              <a className="home-button" href="#contact">Schedule a Consultation</a>
            </div>
          </div>
          <div className="home-hero-media">
            <img src="/assets/images/lagos-editorial.webp" alt="" width={1152} height={960} fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="home-section" id="about">
        <div className="container home-about-grid">
          <div>
            <h2>About Us</h2>
            <p>At Lumaveris, we are deeply committed to solving complex problems with clarity and precision. Our consulting services are designed to deliver outcomes that matter, helping clients achieve measurable improvements in efficiency, cost, and growth. We define success by the tangible value we create and the impact our solutions have on our clients’ businesses.</p>
          </div>
          <img src="/assets/images/home-about.webp" alt="" width={1080} height={720} loading="lazy" />
        </div>
      </section>

      <section className="home-section" id="service-lines">
        <div className="container">
          <h2>Capabilities</h2>
          <div className="home-capabilities">{capabilities.map(([title, description]) => (
            <article key={title}><h3>{title}</h3><p>{description}</p></article>
          ))}</div>
        </div>
      </section>

      <section className="home-assessment" id="assessment" aria-labelledby="assessment-title">
        <div className="container">
          <p className="home-kicker">Not sure where to start?</p>
          <h2 id="assessment-title">Technology Assessment</h2>
          <p className="home-assessment-description">Get an independent review of your systems, risks and spending, and a prioritised plan for what to improve first.</p>
          <div className="home-actions">
            <a className="home-button" href="?topic=assessment#contact">Ask about an assessment</a>
          </div>
        </div>
      </section>

      <section className="home-section" id="service-types">
        <div className="container home-editorial-grid">
          <h2>Services</h2>
          <dl className="home-services">{services.map(([id, title, description]) => (
            <div id={id} key={id}><dt>{title}</dt><dd>{description}</dd></div>
          ))}</dl>
        </div>
      </section>

      <section className="home-section home-wash" id="sectors">
        <div className="container">
          <div className="home-sector-intro">
            <div>
              <h2>Sectors</h2>
            </div>
            <img className="assessment-photo" src="/assets/images/sectors-logistics.webp" alt="" width={960} height={640} loading="lazy" />
          </div>
          <div className="home-sectors">{sectors.map(([title, description]) => (
            <article key={title}><h3>{title}</h3><p>{description}</p></article>
          ))}</div>
        </div>
      </section>

      {featured && <section className="home-section" id="insights">
        <div className="container">
          <div className="home-section-heading"><h2>Insights</h2><Link className="home-text-link" href="/insights">View all insights</Link></div>
          <div className="home-insights-editorial">
            <FeaturedInsight insight={featured} />
            {recent.length > 0 && <div className="home-insights-recent">{recent.map(insight => <InsightCard key={insight.slug} insight={insight} />)}</div>}
          </div>
        </div>
      </section>}

      <section id="contact" className="home-contact">
        <div className="container home-contact-grid">
          <div>
            <h2>Let’s Talk</h2>
            <p>We’re here to help you achieve measurable impact. Fill out the form and our team will reach out promptly.</p>
            <a className="home-text-link" href="mailto:info@lumaveris.com">info@lumaveris.com</a>
            <p>Lagos, Nigeria</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
