import { useState, FormEvent } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import HeroSplit, { HeroActions, HeroLede, HeroPill, heroTitleStyle } from "@/components/launch/HeroSplit";
import NextLink from "next/link";
import Seo from "@/components/Seo";
import { BRAND, ORG_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
import Script from "next/script";
import { useCalendlyPopup } from "@/hooks/useCalendlyPopup";
import {
  Mail,
  Phone,
  Send,
  Clock,
  Globe,
  MessageCircle,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Star,
  Shield,
  Zap,
  Heart,
  Award,
  Headphones
} from "lucide-react";

const Contact = () => {
  const CALENDLY_URL = "https://calendly.com/changvijay54";
  const { handleCalendlyLoaded, triggerCalendlyPopup } = useCalendlyPopup(CALENDLY_URL);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
  const [formError, setFormError] = useState<string | null>(null);

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setFormStatus("idle");
    setFormError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      firstName: (formData.get("firstName") as string)?.trim() ?? "",
      lastName: (formData.get("lastName") as string)?.trim() ?? "",
      email: (formData.get("email") as string)?.trim() ?? "",
      company: (formData.get("company") as string)?.trim() ?? "",
      message: (formData.get("message") as string)?.trim() ?? ""
    };

    if (!payload.firstName || !payload.lastName || !payload.email || !payload.message) {
      setFormError("Please fill in all required fields.");
      setFormStatus("error");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message ?? "Failed to send message. Please try again later.");
      }

      form.reset();
      setFormStatus("success");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Failed to send message. Please try again later.");
      setFormStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Send us an email anytime",
      details: "We respond within 2 hours",
      contact: "info@changtechs.com",
      link: "mailto:info@changtechs.com",
      type: "link" as const
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Mon-Fri from 9am to 6pm",
      details: "Quick direct communication",
      contact: "+91 7010747878",
      link: "tel:+917010747878",
      type: "link" as const
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "24/7 instant messaging",
      details: "Fast responses via chat",
      contact: "+91 7010747878",
      link: "https://wa.me/917010747878",
      type: "link" as const
    },
    {
      icon: Calendar,
      title: "Book a Meeting",
      description: "Schedule a consultation",
      details: "30-min free consultation",
      contact: "Schedule Now",
      link: undefined,
      type: "calendly" as const
    }
  ];

  // const officeLocations = [
  //   {
  //     city: "Head Office",
  //     address: "123 Tech Park, Innovation Road",
  //     area: "Silicon Valley, CA 94025",
  //     phone: "+1 (555) 123-4567",
  //     hours: "Mon-Fri: 9:00 AM - 6:00 PM"
  //   },
  //   {
  //     city: "Development Center",
  //     address: "456 IT Hub, Digital Street",
  //     area: "Bangalore, KA 560001",
  //     phone: "+91 80 1234 5678",
  //     hours: "Mon-Sat: 9:00 AM - 7:00 PM"
  //   }
  // ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Consultation",
      description: "We discuss your project requirements and goals"
    },
    {
      step: "02",
      title: "Project Analysis",
      description: "Our experts analyze and provide recommendations"
    },
    {
      step: "03",
      title: "Proposal & Planning",
      description: "We create a detailed project proposal and timeline"
    },
    {
      step: "04",
      title: "Kick-off & Development",
      description: "We start the project with regular updates"
    }
  ];

  const pageTitle = `Contact ${BRAND}: Free Software Consultation`;
  const pageDescription =
    "Contact Chang IT Solutions for a free consultation on custom software, web apps, mobile apps, CRM or ERP. Call +91 7010747878 or email info@changtechs.com.";

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/Contact#webpage`,
    url: `${SITE_URL}/Contact`,
    name: pageTitle,
    description: pageDescription,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/Contact` },
      ],
    },
  };

  return (
    <div className="min-h-screen">
      <Seo title={pageTitle} description={pageDescription} path="/Contact" schema={[contactPageSchema]} />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onLoad={handleCalendlyLoaded}
      />

      {/* ── Hero: a crescent, the first light of a new project ── */}
      <HeroSplit
        title="contact — zsh"
        lines={[{ cmd: "./contact --list" }, ...contactMethods.map((m) => ({ label: m.title, value: m.contact }))]}
      >
        <HeroPill>
          <Star className="h-4 w-4 text-[#f5b700]" aria-hidden="true" />
          <span>Trusted by 500+ Clients Worldwide</span>
        </HeroPill>
        <h1 className="lx-focus mb-7">
          <span className="lx-display pb-[0.06em] text-white" style={{ ["--i" as string]: 0, ...heroTitleStyle }}>Let&apos;s Build</span>
          <span className="lx-display pb-[0.06em] text-white" style={{ ["--i" as string]: 1, ...heroTitleStyle }}>
            <span className="hx-accent">Something Amazing</span>
          </span>
        </h1>
        <HeroLede>
          Transform your vision into reality with our expert team. From concept to deployment,
          we&apos;re here to make your digital dreams come true.
        </HeroLede>
        <HeroActions>
          <NextLink href="/Services" className="lx-btn lx-btn--light">
            <MessageCircle aria-hidden="true" />
            Start Free Consultation
            <ArrowRight aria-hidden="true" />
          </NextLink>
          <a href="tel:+917010747878" className="lx-btn lx-btn--ghost">
            <Phone aria-hidden="true" />
            Call Now: +91 7010747878
          </a>
        </HeroActions>
        <div className="lx-rise mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3" style={{ ["--d" as string]: "620ms" }}>
          {[
            { icon: Shield, title: "100% Secure", desc: "NDA & Data Protection" },
            { icon: Zap, title: "24-48 Hours", desc: "Guaranteed Response" },
            { icon: Award, title: "Expert Team", desc: "Certified Professionals" }
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <item.icon className="h-5 w-5 flex-shrink-0 text-[var(--lagoon)]" aria-hidden="true" />
              <div>
                <h3 className="text-[14px] font-semibold text-white">{item.title}</h3>
                <p className="text-[12px] text-[#a1a1a6]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="lx-rise mt-10 text-[13px] text-white/40" style={{ ["--d" as string]: "720ms" }} aria-hidden="true">Scroll to explore</p>
      </HeroSplit>

      {/* ── Ways to connect ── */}
      <section className="lx-section lx-paper">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow inline-flex items-center gap-2">
              <Headphones className="h-5 w-5" aria-hidden="true" />
              <span>24/7 Support Available</span>
            </span>
            <h2 className="lx-h2 mb-6">
              Multiple Ways to
              <span> Connect</span>
            </h2>
            <p className="lx-lede mx-auto max-w-[52ch]">
              Choose the communication method that works best for you. Our team is ready to help you succeed.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactMethods.map((method, index) => {
              const inner = (
                <>
                  <span className="lx-icon lx-icon--lagoon mb-10"><method.icon aria-hidden="true" /></span>
                  <h3 className="lx-h3 mb-2">{method.title}</h3>
                  <p className="lx-muted text-[15px]">{method.description}</p>
                  <p className="mb-10 text-[13px] font-medium text-[var(--lagoon-ink)]">{method.details}</p>
                  <span className="lx-link mt-auto break-all">
                    <span>{method.contact}</span>
                    <ArrowRight aria-hidden="true" />
                  </span>
                </>
              );
              const cls = `lx-tile lx-tile--lift lx-spot flex h-full w-full flex-col text-left ${index === 3 ? "lx-tile--dark" : ""}`;
              return (
                <ScrollReveal key={index} delay={index * 100}>
                  {method.type === "calendly" ? (
                    <button type="button" onClick={triggerCalendlyPopup} className={cls}>{inner}</button>
                  ) : (
                    <a href={method.link} className={cls} {...(method.link?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
                  )}
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Form + contact information ── */}
      <section className="lx-section lx-white">
        <div className="lx-wrap grid grid-cols-1 gap-16 lg:grid-cols-12">
          <ScrollReveal animation="slide-right" className="lg:col-span-7">
            <span className="lx-eyebrow inline-flex items-center gap-2">
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Get Your Free Quote</span>
            </span>
            <h2 className="lx-h2 mb-6">
              Start Your
              <span> Project</span>
            </h2>
            <p className="lx-lede mb-10 max-w-[52ch] !text-[1.125rem]">
              Fill out the form below and our solution experts will get back to you within 24 hours with a comprehensive proposal.
            </p>

            <div className="lx-tile lx-tile--paper !p-[clamp(24px,3.5vw,44px)]">
              <form className="space-y-5" onSubmit={handleContactSubmit}>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="lx-field">
                    <label htmlFor="firstName">First Name *</label>
                    <input id="firstName" name="firstName" placeholder="John" autoComplete="given-name" className="lx-input" required />
                  </div>
                  <div className="lx-field">
                    <label htmlFor="lastName">Last Name *</label>
                    <input id="lastName" name="lastName" placeholder="Doe" autoComplete="family-name" className="lx-input" required />
                  </div>
                </div>
                <div className="lx-field">
                  <label htmlFor="email">Email *</label>
                  <input id="email" name="email" type="email" placeholder="john@company.com" autoComplete="email" className="lx-input" required />
                </div>
                <div className="lx-field">
                  <label htmlFor="company">Company</label>
                  <input id="company" name="company" placeholder="Your Company Name" autoComplete="organization" className="lx-input" />
                </div>
                <div className="lx-field">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" placeholder="Tell us about your project..." rows={4} className="lx-input" required />
                </div>
                <button type="submit" disabled={isSubmitting} className="lx-btn lx-btn--block lx-btn--tall">
                  {isSubmitting ? "Sending..." : "Start Your Digital Journey"}
                  <Send aria-hidden="true" />
                </button>
                {formStatus === "success" && (
                  <p className="text-center text-sm text-green-700" role="status" aria-live="polite">
                    Thanks! We received your message and will reply shortly.
                  </p>
                )}
                {formStatus === "error" && (
                  <p className="text-center text-sm text-red-600" role="alert" aria-live="assertive">
                    {formError ?? "Something went wrong. Please try again."}
                  </p>
                )}
                <p className="lx-muted text-center text-xs">
                  By submitting this form, you agree to our Privacy Policy and Terms of Service
                </p>
              </form>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="slide-left" className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="lx-eyebrow inline-flex items-center gap-2">
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>Global Support Team</span>
              </span>
              <h2 className="lx-h2 mb-6 !text-[clamp(2rem,4vw,3rem)]">
                Contact
                <span> Information</span>
              </h2>
              <p className="lx-muted mb-8">
                We&apos;re here to help you achieve your digital goals. Our expert team is available across multiple time zones to provide you with the best support.
              </p>
              <ul className="lx-list border-y border-black/10">
                {[
                  { icon: Mail, title: "Email Support", details: "info@changtechs.com", description: "General inquiries and project discussions", link: "mailto:info@changtechs.com" },
                  { icon: Phone, title: "Phone Support", details: "+91 7010747878", description: "Mon-Fri: 9:00 AM - 6:00 PM IST", link: "tel:+917010747878" },
                  { icon: MessageCircle, title: "WhatsApp Chat", details: "Instant Messaging", description: "24/7 quick responses and support", link: "https://wa.me/917010747878" },
                  { icon: Clock, title: "Business Hours", details: "Monday - Saturday", description: "Extended hours for global clients", link: "#" }
                ].map((item, index) => (
                  <li key={index} className="flex gap-4 py-5">
                    <span className="lx-icon lx-icon--lagoon !h-11 !w-11 flex-shrink-0 !rounded-xl"><item.icon className="!h-5 !w-5" aria-hidden="true" /></span>
                    <div>
                      <h3 className="text-[14px] font-semibold">{item.title}</h3>
                      <p className="text-[17px] font-medium">{item.details}</p>
                      <p className="lx-muted text-[14px]">{item.description}</p>
                      {item.link !== "#" && (
                        <a href={item.link} className="lx-link mt-1 text-[14px]" {...(item.link.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                          <span>Contact now</span>
                          <ArrowRight aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="lx-section lx-paper">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Proven Methodology</span>
            </span>
            <h2 className="lx-h2 mb-6">
              Our
              <span> Process</span>
            </h2>
            <p className="lx-lede mx-auto max-w-[56ch]">
              From initial contact to project delivery, we follow a structured approach that ensures
              quality, transparency, and client satisfaction at every step.
            </p>
          </ScrollReveal>

          <div data-progress className="relative mb-5">
            <div className="lx-progress absolute left-0 right-0 top-[26px] hidden lg:block" aria-hidden="true" />
            <ol className="lx-seq relative">
              {processSteps.map((step, index) => (
                <ScrollReveal as="li" key={index} delay={index * 140}>
                  <span className="mb-8 grid h-[52px] w-[52px] place-items-center rounded-full bg-[var(--graphite)] font-display text-[15px] font-bold text-white ring-8 ring-[var(--paper)]">
                    <span>{step.step}</span>
                  </span>
                  <h3 className="lx-h3 mb-2">{step.title}</h3>
                  <p className="lx-muted">{step.description}</p>
                </ScrollReveal>
              ))}
            </ol>
          </div>

          <ScrollReveal className="mt-16">
            <div className="lx-tile lx-tile--dark !p-[clamp(28px,4.5vw,64px)]">
              <div className="mb-12 max-w-[640px]">
                <h3 className="lx-h2 lx-titanium mb-4 !text-[clamp(1.75rem,3.4vw,2.75rem)]">Why Our Process Works</h3>
                <p className="lx-muted">Our systematic approach ensures project success and client satisfaction</p>
              </div>
              <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
                {[
                  { icon: Shield, title: "Transparent Communication", description: "Regular updates and clear milestones throughout the project" },
                  { icon: Zap, title: "Agile Development", description: "Flexible approach that adapts to your changing needs" },
                  { icon: Award, title: "Quality Assurance", description: "Rigorous testing and quality checks at every stage" }
                ].map((benefit, index) => (
                  <div key={index}>
                    <benefit.icon className="mb-5 h-6 w-6 text-[var(--lagoon)]" aria-hidden="true" />
                    <h4 className="mb-2 text-[19px] font-semibold tracking-[-0.02em]">{benefit.title}</h4>
                    <p className="lx-muted text-[15px]">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Finale ── */}
      <section className="lx-section lx-dark lx-grain overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(1000px,140vw)] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(27,191,174,.2), rgba(37,99,235,.12) 50%, transparent 72%)" }} />
        <div className="lx-wrap relative text-center">
          <ScrollReveal>
            <span className="lx-pill mb-8 !pr-4">
              <Star className="h-4 w-4 text-[#f5c451]" aria-hidden="true" />
              <span>Join 500+ Satisfied Clients</span>
            </span>
            <h2 className="lx-display lx-titanium mx-auto mb-8 max-w-[14ch] !text-[clamp(2.5rem,6.5vw,5.25rem)]">
              Ready to Start Your
              <span>
                {" "}Digital Journey?
              </span>
            </h2>
            <p className="lx-lede mx-auto mb-12 max-w-[52ch]">
              Let&apos;s transform your vision into reality. Get a free consultation and project estimate from our expert team.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={120} className="lx-actions mb-20">
            <a href="tel:+917010747878" className="lx-btn lx-btn--light lx-btn--tall !gap-4">
              <Phone aria-hidden="true" />
              <span className="text-left leading-tight">
                <span className="block">Call Now</span>
                <span className="block text-[13px] font-medium opacity-60">+91 7010747878</span>
              </span>
              <ArrowRight aria-hidden="true" />
            </a>
            <button type="button" onClick={triggerCalendlyPopup} className="lx-btn lx-btn--ghost lx-btn--tall !gap-4">
              <Calendar aria-hidden="true" />
              <span className="text-left leading-tight">
                <span className="block">Schedule a Meeting</span>
                <span className="block text-[13px] font-medium opacity-60">Pick a time that works</span>
              </span>
            </button>
          </ScrollReveal>

          <ScrollReveal className="mx-auto grid max-w-[900px] grid-cols-2 gap-y-10 md:grid-cols-4">
            {[
              { icon: Shield, label: "100% Secure", value: "SSL Protected" },
              { icon: Clock, label: "Fast Response", value: "24-48 Hours" },
              { icon: Award, label: "Certified Team", value: "Expert Developers" },
              { icon: Heart, label: "Client Satisfaction", value: "99.8% Rating" }
            ].map((item, index) => (
              <div key={index}>
                <item.icon className="mx-auto mb-4 h-6 w-6 text-[var(--lagoon)]" aria-hidden="true" />
                <div className="text-[15px] font-semibold">{item.label}</div>
                <div className="lx-muted text-[14px]">{item.value}</div>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Contact;
