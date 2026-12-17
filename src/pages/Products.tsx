import { Sparkles, CheckCircle2, ArrowRight, Users, BarChart3, CreditCard, BookOpen, Utensils, Star, Zap, Shield, Rocket, Globe, TrendingUp } from "lucide-react";
import TechStack from "@/components/TechStack";
import { ScrollReveal } from "@/components/ScrollReveal";
import HeroSplit, { HeroActions, HeroLede, HeroPill, heroTitleStyle } from "@/components/launch/HeroSplit";
import Script from "next/script";
import Seo from "@/components/Seo";
import { BRAND, ORG_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
import NextLink from "next/link";
import { useCalendlyPopup } from "@/hooks/useCalendlyPopup";

const CALENDLY_URL = "https://calendly.com/changvijay54";

const Products = () => {
  const { handleCalendlyLoaded, triggerCalendlyPopup } = useCalendlyPopup(CALENDLY_URL);

  const products = [
    {
      id: 1,
      name: "LIC Webdesk Hub",
      icon: Users,
      description: "Dynamic platform connecting LIC agents with clients with full content control",
      features: [
        "Client Relationship Management",
        "Dynamic Content Management",
        "Real-time Communication",
        "Performance Analytics",
        "Document Management"
      ],
      gradient: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      delay: "0s"
    },
    {
      id: 2,
      name: "CRMPROMAX",
      icon: BarChart3,
      description: "Complete shop management solution for customer tracking and cash flow",
      features: [
        "Customer Management",
        "Product Inventory",
        "E-Bill Generation",
        "Cash Flow Analytics",
        "Sales Reporting"
      ],
      gradient: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      delay: "0.1s"
    },
    {
      id: 3,
      name: "SnapQ",
      icon: BookOpen,
      description: "Student performance tracking through weekly MCQs with instant parent communication",
      features: [
        "Weekly MCQ Assessments",
        "Performance Analytics",
        "Instant Parent Notifications",
        "Weakness Identification",
        "Teacher Insights Dashboard"
      ],
      gradient: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50",
      delay: "0.2s"
    },
    {
      id: 4,
      name: "Room Booking Pro",
      icon: CreditCard,
      description: "Complete room booking management with online reservations and cash flow tracking",
      features: [
        "Online Room Booking",
        "Payment Processing",
        "Room Availability Management",
        "Revenue Analytics",
        "Booking History"
      ],
      gradient: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      delay: "0.3s"
    },
    {
      id: 5,
      name: "Menu ProMax",
      icon: Utensils,
      description: "Digital menu solution with online ordering, payments, and demand forecasting",
      features: [
        "Digital Menu Display",
        "Online Food Ordering",
        "Payment Integration",
        "Order History",
        "Demand Forecasting"
      ],
      gradient: "from-amber-500 to-yellow-500",
      bgColor: "bg-amber-50",
      delay: "0.4s"
    }
  ];

  return (
    <div className="min-h-screen">
      <Seo
        title={`Software Products: CRM, Booking & Menu Apps | ${BRAND}`}
        description="Ready-to-use software products from Chang IT Solutions, Bengaluru: LIC agent CRM, restaurant menu, room booking and business management apps you can customise."
        path="/Products"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/Products#webpage`,
            url: `${SITE_URL}/Products`,
            name: `Software Products | ${BRAND}`,
            inLanguage: "en",
            isPartOf: { "@id": WEBSITE_ID },
            about: { "@id": ORG_ID },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/Products` },
              ],
            },
          },
        ]}
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onLoad={handleCalendlyLoaded}
      />

      {/* ── Hero: five satellites in orbit, one per product ── */}
      <HeroSplit
        lines={[{ cmd: "./deploy_solution.sh" }, ...products.map((p) => ({ label: p.name, value: "Ready" }))]}
      >
        <HeroPill>
          <Star className="h-4 w-4 text-[#f5b700]" aria-hidden="true" />
          <span>Industry-Leading Solutions</span>
        </HeroPill>
        <h1 className="lx-focus mb-7">
          <span className="lx-display pb-[0.06em] text-white" style={{ ["--i" as string]: 0, ...heroTitleStyle }}>Transform Your</span>
          <span className="lx-display pb-[0.06em] text-white" style={{ ["--i" as string]: 1, ...heroTitleStyle }}>
            <span className="hx-accent">Business Today</span>
          </span>
        </h1>
        <HeroLede>
          Discover our suite of innovative products designed to revolutionize your operations,
          boost efficiency, and accelerate growth across every aspect of your business.
        </HeroLede>
        <HeroActions>
          <a href="#product-suite" className="lx-btn lx-btn--light">
            <span>Explore Products</span>
            <ArrowRight aria-hidden="true" />
          </a>
          <button type="button" className="lx-btn lx-btn--ghost">
            Watch Demo
          </button>
        </HeroActions>
        <dl className="lx-rise mt-12 grid max-w-[460px] grid-cols-3 divide-x divide-white/10" style={{ ["--d" as string]: "620ms" }}>
          {[
            ["50+", "Happy Clients"],
            ["99.9%", "Uptime"],
            ["24/7", "Support"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse px-4 first:pl-0">
              <dt className="text-[13px] text-[#a1a1a6]">{label}</dt>
              <dd className="lx-stat !text-[clamp(1.6rem,2.6vw,2.1rem)] text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </HeroSplit>

      {/* ── Product suite ── */}
      <section id="product-suite" className="lx-section lx-paper scroll-mt-16">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro !max-w-[900px]">
            <span className="lx-eyebrow inline-flex items-center gap-2">
              <Zap className="h-4 w-4" aria-hidden="true" />
              <span>Premium Product Portfolio</span>
            </span>
            <div className="mb-4 flex items-center justify-center gap-3 font-display text-[13px] font-bold text-[var(--mist)]" aria-hidden="true">
              <span>01</span><span className="h-px w-10 bg-black/15" /><span>05</span>
            </div>
            <h2 className="lx-h2 mb-6">
              Our{" "}
              <span>
                <span>Product Suite</span>
              </span>
            </h2>
            <p className="lx-lede mx-auto mb-12 max-w-[56ch]">
              <span>Comprehensive solutions</span> engineered with precision to{" "}
              <span>transform your business operations</span>{" "}
              and drive unprecedented growth across all industries
            </p>
            <div className="mx-auto flex max-w-[520px] items-center justify-center gap-8 sm:gap-12">
              {[
                ["5+", "Products"],
                ["50+", "Features"],
                ["100%", "Success Rate"],
              ].map(([value, label]) => (
                <div key={label}>
                  <div className="lx-stat !text-[clamp(1.75rem,3.4vw,2.5rem)]">{value}</div>
                  <div className="lx-muted text-[14px]">{label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-2 lg:grid-cols-6">
            {products.map((product, index) => {
              const IconComponent = product.icon;
              const span = index < 2 ? "lg:col-span-3" : "lg:col-span-2";
              return (
                <ScrollReveal key={product.id} animation="scale" delay={(index % 3) * 110} className={`${span} ${index === 4 ? "md:col-span-2 lg:col-span-2" : ""}`}>
                  <article className="group flex h-full flex-col">
                    {/* Folder tab */}
                    <div className="relative z-[1] -mb-px inline-flex w-fit items-center gap-2 rounded-t-[16px] bg-white px-5 pb-2.5 pt-3">
                      <span className="h-2 w-2 rounded-full bg-[var(--lagoon)]" aria-hidden="true" />
                      <span className="text-[12px] font-semibold tracking-[0.02em] text-[var(--graphite)]">{product.name.toUpperCase()}</span>
                    </div>

                    {/* Folder body */}
                    <div className="lx-tile lx-spot flex flex-1 flex-col !rounded-tl-none transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1.5">
                      <div className="mb-6 flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className="lx-icon lx-icon--lagoon !h-14 !w-14 !rounded-[18px]"><IconComponent aria-hidden="true" /></span>
                          <div>
                            <h3 className="lx-h3">{product.name}</h3>
                            <div className="mt-1 flex items-center gap-2">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" aria-hidden="true" />
                              <span className="text-[11px] font-semibold tracking-[0.06em] text-green-700">ACTIVE PROJECT</span>
                            </div>
                          </div>
                        </div>
                        <span className="mt-2 flex gap-1" aria-hidden="true">
                          <i className="h-1 w-1 rounded-full bg-black/30" />
                          <i className="h-1 w-1 rounded-full bg-black/30" />
                          <i className="h-1 w-1 rounded-full bg-black/30" />
                        </span>
                      </div>

                      <p className="lx-muted mb-6">📄 {product.description}</p>

                      <div className="mb-6 rounded-[18px] bg-[var(--paper)] p-4">
                        <div className="mb-3 flex items-center gap-2 text-[13px] font-semibold">
                          <span aria-hidden="true">📁</span>
                          <span>Features Directory</span>
                        </div>
                        <ul className="space-y-1">
                          {product.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 font-mono text-[12.5px] transition-colors hover:bg-white">
                              <span aria-hidden="true">📋</span>
                              <span className="min-w-0 flex-1 truncate text-[var(--graphite)]">
                                {feature.toLowerCase().replace(/\s+/g, '_')}.config
                              </span>
                              <span className="flex items-center gap-1.5 text-[11px] font-sans font-medium text-green-700">
                                <span className="h-1.5 w-1.5 rounded-full bg-green-500" aria-hidden="true" />
                                Ready
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-auto">
                        <div className="lx-muted mb-4 text-[12px]">
                          {product.features.length} files • Last modified: 2 hours ago
                        </div>
                        <button
                          type="button"
                          onClick={triggerCalendlyPopup}
                          className="lx-btn lx-btn--block !justify-between !rounded-[14px] !bg-[var(--graphite)] font-mono !text-[14px] !font-medium"
                        >
                          <span>$ ./deploy_solution.sh</span>
                          <ArrowRight aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Why choose the suite */}
          <ScrollReveal className="mt-16">
            <div className="lx-tile lx-tile--dark lx-grain relative !p-[clamp(28px,5vw,72px)]">
              <div className="mb-14 text-center">
                <h3 className="lx-h2 lx-titanium mb-4 !text-[clamp(1.75rem,3.6vw,3rem)]">
                  Why Choose Our <span>Product Suite?</span>
                </h3>
                <p className="lx-muted mx-auto max-w-[52ch]">
                  Every product is built with enterprise-grade technology and designed for maximum impact
                </p>
              </div>
              <div className="mb-14 grid grid-cols-1 gap-10 md:grid-cols-3">
                {[
                  { icon: "🚀", title: "Lightning Fast", description: "Sub-second response times with 99.9% uptime guarantee", metric: "10x Faster" },
                  { icon: "🔒", title: "Bank-Grade Security", description: "End-to-end encryption with SOC 2 compliance", metric: "256-bit SSL" },
                  { icon: "📈", title: "Scalable Growth", description: "From startup to enterprise, grows with your business", metric: "Unlimited Scale" }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="mb-5 text-4xl" aria-hidden="true">{item.icon}</div>
                    <h4 className="mb-2 text-[19px] font-semibold tracking-[-0.02em]">{item.title}</h4>
                    <p className="lx-muted mb-5 text-[15px]">{item.description}</p>
                    <span className="lx-chip">{item.metric}</span>
                  </div>
                ))}
              </div>
              <div className="text-center">
                <a href="#product-suite" className="lx-btn lx-btn--light">
                  <span>View All Products</span>
                  <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Built for excellence ── */}
      <section className="lx-section lx-white">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow inline-flex items-center gap-2">
              <Star className="h-4 w-4" aria-hidden="true" />
              <span>Why Choose Our Solutions</span>
            </span>
            <h2 className="lx-h2 mb-6">
              Built for <span>Excellence</span>
            </h2>
            <p className="lx-lede mx-auto max-w-[56ch]">
              Every product in our suite is crafted with precision, backed by cutting-edge technology,
              and designed to deliver measurable business impact from day one.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { icon: Zap, title: "Lightning Fast Performance", description: "Optimized architecture delivers 10x faster response times with 99.9% uptime guarantee", features: ["Sub-second load times", "Auto-scaling infrastructure", "CDN optimization", "Real-time sync"] },
              { icon: Shield, title: "Enterprise Security", description: "Bank-grade security with end-to-end encryption and compliance certifications", features: ["256-bit encryption", "SOC 2 certified", "GDPR compliant", "Multi-factor auth"] },
              { icon: TrendingUp, title: "Scalable Growth", description: "Built to grow with your business from startup to enterprise level operations", features: ["Unlimited users", "API integrations", "Custom workflows", "Advanced analytics"] }
            ].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <ScrollReveal key={index} delay={index * 110}>
                  <article className="lx-tile lx-tile--lift lx-spot h-full">
                    <span className="lx-icon lx-icon--lagoon mb-10 !bg-white"><IconComponent aria-hidden="true" /></span>
                    <h3 className="lx-h3 mb-3">{item.title}</h3>
                    <p className="lx-muted mb-8">{item.description}</p>
                    <ul className="space-y-3">
                      {item.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-[15px]">
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-[var(--lagoon-ink)]" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal className="mt-5">
            <div className="lx-tile lx-tile--paper !p-[clamp(28px,4.5vw,64px)]">
              <h3 className="lx-h3 mb-12 text-center !text-[clamp(1.5rem,2.6vw,2rem)]">Trusted by Industry Leaders</h3>
              <div className="grid grid-cols-2 gap-y-10 text-center lg:grid-cols-4">
                {[
                  ["300%", "Average ROI"],
                  ["50%", "Time Saved"],
                  ["99.9%", "Reliability"],
                  ["24/7", "Support"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <div className="lx-stat mb-2">{value}</div>
                    <div className="lx-muted font-medium">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Agile process (sticky story) ── */}
      <section className="lx-section lx-dark lx-grain overflow-hidden">
        <div className="lx-wrap lx-story" data-progress>
          <div className="lx-story__aside">
            <ScrollReveal>
              <span className="lx-eyebrow inline-flex items-center gap-2">
                <Rocket className="h-4 w-4" aria-hidden="true" />
                <span>Our Process</span>
              </span>
              <h2 className="lx-h2 lx-titanium mb-6">
                Agile <span>Excellence</span>
              </h2>
              <p className="lx-lede mb-10 max-w-[42ch]">
                We leverage cutting-edge Agile methodologies with AI-enhanced workflows, ensuring
                rapid delivery, exceptional quality, and seamless adaptation to your evolving needs.
              </p>
              <div className="lx-progress max-w-[280px] !bg-white/10" aria-hidden="true" />
            </ScrollReveal>
          </div>

          <ol className="lx-story__track">
            <span className="lx-story__line" aria-hidden="true" />
            {[
              { step: "01", title: "Discovery & Strategy", desc: "Deep-dive analysis, market research, and strategic planning", icon: Globe },
              { step: "02", title: "Design & Architecture", desc: "User-centric design with scalable system architecture", icon: Zap },
              { step: "03", title: "Development & Testing", desc: "Agile sprints with continuous integration and testing", icon: Shield },
              { step: "04", title: "Deploy & Scale", desc: "Seamless deployment with ongoing optimization", icon: TrendingUp }
            ].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <ScrollReveal as="li" key={index} className="lx-story__step">
                  <span className="lx-story__dot" aria-hidden="true">{item.step}</span>
                  <div className="lx-tile lx-tile--dark lx-spot">
                    <IconComponent className="mb-6 h-7 w-7 text-[var(--lagoon)]" aria-hidden="true" />
                    <h3 className="lx-h3 mb-2">{item.title}</h3>
                    <p className="lx-muted">{item.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </ol>
        </div>

        <div className="lx-wrap mt-24">
          <ScrollReveal>
            <h3 className="lx-h3 mb-12 text-center !text-[clamp(1.5rem,2.6vw,2rem)]">Why Choose Our Agile Approach?</h3>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                { icon: Zap, title: "Faster Delivery", text: "50% faster time-to-market with our streamlined processes" },
                { icon: Shield, title: "Higher Quality", text: "99.9% bug-free delivery through rigorous testing" },
                { icon: TrendingUp, title: "Better ROI", text: "Average 300% ROI within the first year" },
              ].map((b) => (
                <div key={b.title} className="lx-tile lx-tile--glass text-center">
                  <b.icon className="mx-auto mb-5 h-6 w-6 text-[var(--lagoon)]" aria-hidden="true" />
                  <h4 className="mb-2 text-[19px] font-semibold tracking-[-0.02em]">{b.title}</h4>
                  <p className="lx-muted text-[15px]">{b.text}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <TechStack />

      {/* ── Finale ── */}
      <section className="lx-section lx-dark lx-grain overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(1000px,140vw)] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(27,191,174,.2), rgba(37,99,235,.12) 50%, transparent 72%)" }} />
        <div className="lx-wrap relative text-center">
          <ScrollReveal>
            <span className="lx-pill mb-8 !pr-4">
              <Rocket className="h-4 w-4 text-[var(--lagoon)]" aria-hidden="true" />
              <span>Ready to Launch?</span>
            </span>
            <h2 className="lx-display lx-titanium mx-auto mb-8 !text-[clamp(2.5rem,6.5vw,5.25rem)]">
              Transform Your
              <span>
                {" "}Business Today
              </span>
            </h2>
            <p className="lx-lede mx-auto mb-12 max-w-[52ch]">
              Join 50+ successful businesses that have revolutionized their operations
              with our cutting-edge solutions. Your transformation starts here.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={120} className="lx-actions">
            <button type="button" onClick={triggerCalendlyPopup} className="lx-btn lx-btn--light">
              <span>Schedule Free Consultation</span>
              <ArrowRight aria-hidden="true" />
            </button>
            <NextLink href="/Services" className="lx-btn lx-btn--ghost">
              <Sparkles aria-hidden="true" />
              View Our Portfolio
            </NextLink>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Products;
