import { ScrollReveal } from "@/components/ScrollReveal";
import HeroSplit, { HeroActions, HeroLede, HeroPill, heroTitleStyle } from "@/components/launch/HeroSplit";
import NextLink from "next/link";
import Seo from "@/components/Seo";
import { BRAND, ORG_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
import Script from "next/script";
import { useCalendlyPopup } from "@/hooks/useCalendlyPopup";
import { 
  Database, Users, Code, MessageSquare,
  BarChart3, Palette,
  ArrowRight, CheckCircle, Clock, Target, Zap, Shield,
  Server, Rocket, BarChart
} from "lucide-react";

const services = [
  {
    icon: Database,
    title: "Custom CRM Development",
    description: "Tailored customer relationship management systems that optimize your sales pipeline, automate workflows, and provide actionable insights into customer behavior.",
    features: ["Lead Management", "Sales Pipeline", "Customer Analytics", "Automated Follow-ups"],
    technologies: ["Salesforce", "HubSpot", "Custom API", "AI Integration"],
    timeline: "4-8 weeks",
    benefits: ["Increase sales by 35%", "Reduce manual work by 60%", "Improve customer retention"],
    caseStudy: "Helped SaaS company increase conversion by 42%"
  },
  {
    icon: BarChart3,
    title: "Business Intelligence & Analytics",
    description: "Interactive dashboards and predictive analytics that transform raw data into actionable business insights.",
    features: ["Custom Dashboards", "Data Visualization", "Predictive Analytics", "KPI Tracking"],
    technologies: ["Power BI", "Tableau", "Looker", "Python"],
    timeline: "6-14 weeks",
    benefits: ["Real-time insights", "Predictive modeling", "Data-driven decisions"],
    caseStudy: "Improved decision speed by 70%"
  },
  {
    icon: MessageSquare,
    title: "Chatbot Development",
    description: "AI-powered chatbots for customer support, lead generation, and automated interactions across multiple channels.",
    features: ["AI Integration", "Multi-channel", "Natural Language", "24/7 Availability"],
    technologies: ["OpenAI", "Dialogflow", "Rasa", "Custom NLP"],
    timeline: "4-8 weeks",
    benefits: ["80% query resolution", "24/7 support", "Lead qualification"],
    caseStudy: "Reduced support tickets by 65%"
  },
  {
    icon: Users,
    title: "IT Consulting",
    description: "Strategic technology consulting to help you make informed decisions about your digital transformation journey.",
    features: ["Strategy Planning", "Technology Selection", "Architecture Review", "Best Practices"],
    technologies: ["TOGAF", "ITIL", "Agile", "DevOps"],
    timeline: "Ongoing",
    benefits: ["Expert guidance", "Cost optimization", "Future-proofing"],
    caseStudy: "Saved $1.2M in technology spend"
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces designed through user research, prototyping, and extensive usability testing.",
    features: ["User Research", "Wireframing", "Prototyping", "Usability Testing"],
    technologies: ["Figma", "Adobe XD", "InVision", "User Testing"],
    timeline: "3-8 weeks",
    benefits: ["40% better conversion", "Enhanced usability", "Brand consistency"],
    caseStudy: "Increased user engagement by 55%"
  },
];

const stats = [
  { value: "200+", label: "Projects Completed", icon: Rocket },
  { value: "99%", label: "Client Satisfaction", icon: CheckCircle },
  { value: "50M+", label: "Users Served", icon: Users },
  { value: "3x", label: "Average ROI", icon: BarChart }
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description: "Deep dive into your business needs, goals, and technical requirements",
    icon: Target
  },
  {
    step: "02",
    title: "Design & Planning",
    description: "Create detailed architecture, wireframes, and project roadmap",
    icon: Palette
  },
  {
    step: "03",
    title: "Development & Testing",
    description: "Agile development with continuous integration and quality assurance",
    icon: Code
  },
  {
    step: "04",
    title: "Deployment & Support",
    description: "Seamless launch and ongoing maintenance with 24/7 support",
    icon: Server
  }
];

const CALENDLY_URL = "https://calendly.com/changvijay54";

const Services = () => {
  const { handleCalendlyLoaded, triggerCalendlyPopup } = useCalendlyPopup(CALENDLY_URL);

  const pageTitle = `IT Services: Custom Software, CRM & ERP | ${BRAND}`;
  const pageDescription =
    "Custom software development services from Chang IT Solutions, Bengaluru: CRM and ERP development, chatbots, IT consulting, UI/UX design and business intelligence.";

  const servicesPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/Services#webpage`,
    url: `${SITE_URL}/Services`,
    name: pageTitle,
    description: pageDescription,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/Services` },
      ],
    },
  };

  const servicesItemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Services by ${BRAND}`,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.description,
        provider: { "@id": ORG_ID },
        areaServed: [{ "@type": "City", name: "Bengaluru" }, { "@type": "Country", name: "India" }],
      },
    })),
  };

  return (
    <div className="min-h-screen">
      <Seo
        title={pageTitle}
        description={pageDescription}
        path="/Services"
        schema={[servicesPageSchema, servicesItemListSchema]}
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onLoad={handleCalendlyLoaded}
      />
      {/* ── Hero: three rings, one per discipline ── */}
      <HeroSplit
        title="services — zsh"
        lines={[{ cmd: "ls ./services" }, ...services.map((s) => ({ label: s.title, value: s.timeline }))]}
      >
        <HeroPill>
          <Zap className="h-4 w-4 text-[var(--lagoon)]" aria-hidden="true" />
          Trusted by 500+ Companies Worldwide
        </HeroPill>
        <h1 className="lx-focus mb-7">
          <span className="lx-display pb-[0.06em] text-white" style={{ ["--i" as string]: 0, ...heroTitleStyle }}>
            Our <span className="hx-accent">Services</span>
          </span>
        </h1>
        <HeroLede>
          Comprehensive IT solutions designed to transform your business and drive growth.
          From concept to deployment, we deliver cutting-edge technology solutions that deliver measurable results.
        </HeroLede>
        <HeroActions>
          <NextLink href="/Contact" className="lx-btn lx-btn--light">
            Start Your Project
            <ArrowRight aria-hidden="true" />
          </NextLink>
        </HeroActions>
      </HeroSplit>

      {/* ── Stats strip ── */}
      <section className="lx-section--tight lx-dark border-t border-white/10">
        <div className="lx-wrap grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} animation="scale" delay={index * 90} className="text-center lg:border-l lg:border-white/10 lg:first:border-l-0">
              <stat.icon className="mx-auto mb-5 h-6 w-6 text-[var(--lagoon)]" aria-hidden="true" />
              <div className="lx-stat lx-titanium mb-2">{stat.value}</div>
              <div className="lx-muted text-[15px] font-medium">{stat.label}</div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Process: one line that draws itself across four steps ── */}
      <section className="lx-section lx-paper">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow">Our Methodology</span>
            <h2 className="lx-h2 mb-6">How We Deliver Excellence</h2>
            <p className="lx-lede mx-auto max-w-[46ch]">
              A proven process that ensures your project&apos;s success from start to finish
            </p>
          </ScrollReveal>

          <div data-progress className="relative">
            <div className="lx-progress absolute left-0 right-0 top-[26px] hidden lg:block" aria-hidden="true" />
            <ol className="lx-seq relative">
              {processSteps.map((step, index) => (
                <ScrollReveal as="li" key={index} delay={index * 140}>
                  <span className="mb-8 grid h-[52px] w-[52px] place-items-center rounded-full bg-[var(--graphite)] font-display text-[15px] font-bold text-white ring-8 ring-[var(--paper)]">
                    {step.step}
                  </span>
                  <div className="lx-tile lx-tile--lift lx-spot h-full">
                    <step.icon className="mb-6 h-8 w-8 text-[var(--lagoon-ink)]" aria-hidden="true" />
                    <h3 className="lx-h3 mb-3">{step.title}</h3>
                    <p className="lx-muted">{step.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Services: each one gets its own chapter ── */}
      <section className="lx-section lx-white">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow">What We Offer</span>
            <h2 className="lx-h2 mb-6">Comprehensive IT Solutions</h2>
            <p className="lx-lede mx-auto max-w-[46ch]">
              End-to-end technology services tailored to your business needs
            </p>
          </ScrollReveal>

          <div className="grid gap-5">
            {services.map((service, index) => {
              const dark = index % 2 === 0;
              return (
                <ScrollReveal key={index} animation="scale">
                  <article className={`lx-tile lx-spot grid gap-10 !p-[clamp(28px,4.5vw,64px)] lg:grid-cols-12 ${dark ? "lx-tile--dark" : "lx-tile--paper"}`}>
                    <div className="lg:col-span-6">
                      <div className="mb-10 flex items-center justify-between">
                        <span className="lx-icon lx-icon--lagoon !h-16 !w-16 !rounded-[20px]">
                          <service.icon className="!h-7 !w-7" aria-hidden="true" />
                        </span>
                        <span className="lx-chip">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {service.timeline}
                        </span>
                      </div>
                      <h3 className="lx-h2 mb-5 !text-[clamp(2rem,4vw,3.25rem)]">{service.title}</h3>
                      <p className="lx-lede mb-10 max-w-[44ch] !text-[1.125rem]">{service.description}</p>
                      <p className={`flex items-start gap-3 border-t pt-6 text-[15px] ${dark ? "border-white/10" : "border-black/10"}`}>
                        <Shield className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--lagoon)]" aria-hidden="true" />
                        <span className="font-medium">{service.caseStudy}</span>
                      </p>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6 lg:pl-6">
                      <div>
                        <h4 className="mb-4 text-[14px] font-semibold">Key Features:</h4>
                        <ul className="space-y-3">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-3 text-[15px]">
                              <CheckCircle className="h-4 w-4 flex-shrink-0 text-[var(--lagoon)]" aria-hidden="true" />
                              <span className="lx-muted">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="mb-4 text-[14px] font-semibold">Expected Benefits:</h4>
                        <ul className="space-y-3">
                          {service.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center gap-3 text-[15px]">
                              <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--cobalt)]" aria-hidden="true" />
                              <span className="lx-muted">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="sm:col-span-2">
                        <h4 className="mb-4 text-[14px] font-semibold">Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech, idx) => (
                            <span key={idx} className="lx-chip">{tech}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Finale ── */}
      <section className="lx-section lx-dark lx-grain overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(900px,130vw)] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(27,191,174,.2), rgba(37,99,235,.12) 50%, transparent 72%)" }} />
        <div className="lx-wrap relative text-center">
          <ScrollReveal>
            <h2 className="lx-display lx-titanium mx-auto mb-8 max-w-[14ch] !text-[clamp(2.5rem,6.5vw,5.25rem)]">
              Ready to Transform Your Business?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="lx-lede mx-auto mb-12 max-w-[48ch]">
              Let&apos;s discuss how our services can drive your digital transformation and deliver measurable results.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={240} className="lx-actions">
            <button type="button" onClick={triggerCalendlyPopup} className="lx-btn lx-btn--light">
              Schedule Consultation
              <ArrowRight aria-hidden="true" />
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Services;
