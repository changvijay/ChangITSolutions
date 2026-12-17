import { ArrowRight, Sparkles, Zap, Shield, TrendingUp, Users, Award, CheckCircle, Globe } from "lucide-react";
import Link from "next/link";
import Seo from "@/components/Seo";
import { BRAND, ORG_ID, SITE_URL, WEBSITE_ID, websiteSchema } from "@/lib/site";
import Script from "next/script";
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { useEffect, useState, useRef, FormEvent } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';
import HeroTerminal from '@/components/launch/HeroTerminal';
import { Target } from 'lucide-react';
import { Send, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import {
  ShoppingBag,
  GraduationCap,
  Heart,
  Truck,
  DollarSign,
  Building2,
  Database,
  Cloud,
  Brain,
  Smartphone,
  ArrowUpRight,
  Code,
  Palette,
  BarChart3
} from 'lucide-react';

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
      closePopup?: () => void;
    };
  }
}

const services = [
  {
    icon: Users,
    title: 'CRM Applications',
    description: 'Streamline customer relationships with intelligent automation and analytics.',
    features: ['Lead Management', 'Sales Analytics', 'Customer Support'],
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Globe,
    title: 'Custom Landing Pages',
    description: 'Beautiful, conversion-optimized websites that capture and convert.',
    features: ['Responsive Design', 'SEO Optimized', 'Fast Loading'],
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Database,
    title: 'ERP Systems',
    description: 'Integrate all business processes with our comprehensive ERP solutions.',
    features: ['Inventory Management', 'Financial Tracking', 'Reporting'],
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Cloud,
    title: 'Cloud Deployment',
    description: 'Scalable cloud infrastructure that grows with your business needs.',
    features: ['Auto Scaling', 'High Availability', 'Security'],
    gradient: 'from-orange-500 to-red-500'
  },
  {
    icon: Brain,
    title: 'AI & API Integration',
    description: 'Harness the power of AI with seamless API integrations.',
    features: ['Machine Learning', 'Predictive Analytics', 'Automation'],
    gradient: 'from-indigo-500 to-purple-500'
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile applications for all devices.',
    features: ['iOS & Android', 'React Native', 'Progressive Web Apps'],
    gradient: 'from-pink-500 to-rose-500'
  }
];

const industries = [
  {
    icon: ShoppingBag,
    name: 'Retail & E-commerce',
    description: 'Digital transformation for modern retail experiences',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10'
  },
  {
    icon: GraduationCap,
    name: 'Education',
    description: 'Learning management and educational technology solutions',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10'
  },
  {
    icon: Heart,
    name: 'Healthcare',
    description: 'HIPAA-compliant systems for healthcare providers',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10'
  },
  {
    icon: Truck,
    name: 'Logistics',
    description: 'Supply chain optimization and tracking solutions',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10'
  },
  {
    icon: DollarSign,
    name: 'Finance',
    description: 'Secure financial technology and trading platforms',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10'
  },
  {
    icon: Building2,
    name: 'Real Estate',
    description: 'Property management and CRM solutions',
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10'
  }
];

const stats = [
  { icon: Target, value: '99.9%', label: 'Uptime Guarantee' },
  { icon: Users, value: '100%', label: 'Commitment' },
  { icon: Award, value: '100%', label: 'Reliability' },
  { icon: Zap, value: '2x', label: 'Faster Delivery' }
];

const technologies = [
  { name: 'React', color: 'text-blue-500', bgColor: 'bg-blue-500/10' },
  { name: 'Node.js', color: 'text-green-500', bgColor: 'bg-green-500/10' },
  { name: 'TypeScript', color: 'text-blue-600', bgColor: 'bg-blue-600/10' },
  { name: 'ASP.NET', color: 'text-purple-500', bgColor: 'bg-purple-500/10' },
  { name: 'MySQL', color: 'text-orange-500', bgColor: 'bg-orange-500/10' },
  { name: 'PostgreSQL', color: 'text-blue-700', bgColor: 'bg-blue-700/10' },
  { name: 'Docker', color: 'text-blue-400', bgColor: 'bg-blue-400/10' },
  { name: 'AWS', color: 'text-orange-400', bgColor: 'bg-orange-400/10' },
  { name: 'Azure', color: 'text-blue-500', bgColor: 'bg-blue-500/10' },
  { name: 'Python', color: 'text-yellow-500', bgColor: 'bg-yellow-500/10' },
  { name: 'TensorFlow', color: 'text-orange-600', bgColor: 'bg-orange-600/10' },
  { name: 'MongoDB', color: 'text-green-600', bgColor: 'bg-green-600/10' }
];


const Home = () => {
  const [isCalendlyReady, setIsCalendlyReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const calendlyIntervalRef = useRef<number | null>(null);
  const calendlyUrl = "https://calendly.com/changvijay54";

  useEffect(() => {
    return () => {
      if (calendlyIntervalRef.current !== null) {
        window.clearInterval(calendlyIntervalRef.current);
        calendlyIntervalRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Calendly?.initPopupWidget) {
      setIsCalendlyReady(true);
    }
  }, []);

  const openCalendlyPopup = () => {
    if (typeof window === "undefined" || !window.Calendly?.initPopupWidget) {
      return false;
    }

    window.Calendly.initPopupWidget({ url: calendlyUrl });
    return true;
  };

  const handleScheduleConsultation = () => {
    if (typeof window === "undefined") {
      return;
    }

    if (openCalendlyPopup()) {
      setIsCalendlyReady(true);
      return;
    }

    if (!isCalendlyReady) {
      console.info("Calendly widget is loading; the popup will appear once it's ready.");
    }

    if (calendlyIntervalRef.current !== null) {
      window.clearInterval(calendlyIntervalRef.current);
      calendlyIntervalRef.current = null;
    }

    let attempts = 0;
    const maxAttempts = 10;
    calendlyIntervalRef.current = window.setInterval(() => {
      attempts += 1;
      if (openCalendlyPopup()) {
        setIsCalendlyReady(true);
        if (calendlyIntervalRef.current !== null) {
          window.clearInterval(calendlyIntervalRef.current);
          calendlyIntervalRef.current = null;
        }
      } else if (attempts >= maxAttempts) {
        if (calendlyIntervalRef.current !== null) {
          window.clearInterval(calendlyIntervalRef.current);
          calendlyIntervalRef.current = null;
        }
        console.warn("Calendly widget is still loading. Please try again in a moment.");
      }
    }, 150);
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setFormStatus('idle');
    setFormError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      firstName: (formData.get('firstName') as string)?.trim() ?? '',
      lastName: (formData.get('lastName') as string)?.trim() ?? '',
      email: (formData.get('email') as string)?.trim() ?? '',
      company: (formData.get('company') as string)?.trim() ?? '',
      message: (formData.get('message') as string)?.trim() ?? ''
    };

    if (!payload.firstName || !payload.lastName || !payload.email || !payload.message) {
      setFormError('Please fill in all required fields.');
      setFormStatus('error');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message ?? 'Failed to send message. Please try again later.');
      }

      setFormError(null);
      setFormStatus('success');
      form.reset();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Failed to send message. Please try again later.');
      setFormStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const pageTitle = `${BRAND} | Custom Software & Web Development, Bengaluru`;
  const pageDescription =
    "Chang IT Solutions is a Bengaluru software development company building custom software, web applications, mobile apps, CRM and ERP systems. Free consultation.";

  const homePageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: pageTitle,
    description: pageDescription,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
  };

  return (
    <div className="min-h-screen">
      <Seo title={pageTitle} description={pageDescription} path="/" schema={[homePageSchema, websiteSchema]} />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onLoad={() => setIsCalendlyReady(true)}
      />

      {/* ── Chapter 1: the launch ─────────────────────────────────────────── */}
      <HeroTerminal />

      {/* ── Chapter 2: why us (bento) ─────────────────────────────────────── */}
      <section className="lx-section lx-paper">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow">Why Choose Chang IT Solutions</span>
            <h2 className="lx-h2 mb-6">Excellence Through{" "}<span>Innovation</span></h2>
            <p className="lx-lede mx-auto max-w-[56ch]">
              We deliver transformative solutions that drive real business results through cutting-edge technology and unparalleled expertise
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:grid-rows-2">
            {[
              {
                icon: Zap,
                title: "Lightning Fast Delivery",
                description: "95% of our projects delivered on schedule with exceptional quality standards and rigorous testing",
                metric: "95%",
                metricLabel: "On-time delivery",
                features: ["Agile methodology", "Daily updates", "Fast iterations"]
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "Bank-grade security measures, compliance standards, and robust infrastructure to protect your critical data",
                metric: "99.9%",
                metricLabel: "Security uptime",
                features: ["ISO certified", "Data encryption", "24/7 monitoring"]
              },
              {
                icon: TrendingUp,
                title: "Proven ROI",
                description: "Average 3x return on investment within the first year through optimized processes and automation",
                metric: "3x",
                metricLabel: "Average ROI",
                features: ["Cost savings", "Revenue growth", "Process efficiency"]
              },
            ].map((item, index) => (
              <ScrollReveal
                key={index}
                delay={index * 120}
                className={index === 0 ? "lg:row-span-2" : ""}
              >
                <article className={`lx-tile lx-tile--lift lx-spot flex h-full flex-col ${index === 0 ? "lx-tile--dark lg:min-h-[560px]" : ""}`}>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="lx-icon lx-icon--lagoon"><item.icon aria-hidden="true" /></span>
                    <span className="lx-muted text-[13px] font-semibold">#{index + 1}</span>
                  </div>
                  <h3 className="lx-h3 mb-3">{item.title}</h3>
                  <p className="lx-muted mb-6 max-w-[46ch]">{item.description}</p>
                  <div className="mb-8 flex flex-wrap gap-2">
                    {item.features.map((feature, idx) => (
                      <span key={idx} className="lx-chip">{feature}</span>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <div className={`lx-stat ${index === 0 ? "lx-titanium !text-[clamp(4rem,9vw,7.5rem)]" : ""}`}>{item.metric}</div>
                    <div className="lx-muted mt-2 text-[15px] font-medium">{item.metricLabel}</div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chapter 3: process (sticky story) ─────────────────────────────── */}
      <section className="lx-section lx-white">
        <div className="lx-wrap lx-story" data-progress>
          <div className="lx-story__aside">
            <ScrollReveal>
              <span className="lx-eyebrow">Our Process</span>
              <h2 className="lx-h2 mb-6">From Concept to{" "}<span>Deployment</span></h2>
              <p className="lx-lede mb-10 max-w-[40ch]">
                Our proven methodology ensures successful project delivery through structured phases and continuous collaboration.
              </p>
              <div className="lx-progress mb-10 max-w-[280px]" aria-hidden="true" />
              <Link href="/Process" className="lx-btn lx-btn--ghost">
                Learn More About Our Process
                <ArrowRight aria-hidden="true" />
              </Link>
            </ScrollReveal>
          </div>

          <ol className="lx-story__track">
            <span className="lx-story__line" aria-hidden="true" />
            {[
              {
                step: "01",
                title: "Discovery & Planning",
                description:
                  "We analyze your requirements, understand your business goals, and create a comprehensive project roadmap.",
                icon: "🔍",
                duration: "1–2 weeks",
                deliverables: [
                  "Requirements Document",
                  "Project Timeline",
                  "Technical Specifications",
                ],
              },
              {
                step: "02",
                title: "Design & Architecture",
                description:
                  "Our team creates intuitive designs and robust system architecture tailored to your specific needs.",
                icon: "🎨",
                duration: "2–3 weeks",
                deliverables: ["UI/UX Designs", "System Architecture", "Database Design"],
              },
              {
                step: "03",
                title: "Development & Testing",
                description:
                  "Agile development with continuous testing ensures high-quality, scalable, and secure solutions.",
                icon: "⚡",
                duration: "4–12 weeks",
                deliverables: [
                  "MVP Development",
                  "Quality Assurance",
                  "Performance Testing",
                ],
              },
              {
                step: "04",
                title: "Deployment & Support",
                description:
                  "Seamless deployment with ongoing support and maintenance to ensure optimal performance.",
                icon: "🚀",
                duration: "1 week +",
                deliverables: [
                  "Production Deployment",
                  "Documentation",
                  "24/7 Support",
                ],
              },
            ].map((process, index) => (
              <ScrollReveal as="li" key={index} className="lx-story__step">
                <span className="lx-story__dot" aria-hidden="true">{process.step}</span>
                <div className="lx-tile lx-tile--paper lx-spot">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="font-display text-[13px] font-bold text-[var(--lagoon-ink)]" aria-hidden="true">{process.step}</span>
                    <span className="lx-chip">{process.duration}</span>
                    <span className="text-2xl" aria-hidden="true">{process.icon}</span>
                  </div>
                  <h3 className="lx-h3 mb-3">{process.title}</h3>
                  <p className="lx-muted mb-6">{process.description}</p>
                  <div className="mb-3 text-[14px] font-semibold">Key Deliverables:</div>
                  <ul className="grid gap-2 sm:grid-cols-3">
                    {process.deliverables.map((deliverable, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-[15px]">
                        <CheckCircle className="h-4 w-4 flex-shrink-0 text-[var(--lagoon-ink)]" aria-hidden="true" />
                        <span className="lx-muted">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Chapter 4: services (dark bento) ──────────────────────────────── */}
      <section className="lx-section lx-dark lx-grain overflow-hidden">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow">Our Services</span>
            <h2 className="lx-h2 lx-titanium mb-6">Comprehensive{" "}<span>Solutions</span></h2>
            <p className="lx-lede mx-auto max-w-[50ch]">
              End-to-end IT services designed to accelerate your digital transformation journey
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
            {services.map((service, index) => {
              const span = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "md:col-span-2 lg:col-span-6"][index];
              const wide = index === 0 || index === 5;
              return (
                <ScrollReveal key={service.title} delay={(index % 3) * 110} className={span}>
                  <Link
                    href="/Services"
                    className={`lx-tile lx-tile--dark lx-tile--lift lx-spot group flex h-full flex-col ${wide ? "lg:min-h-[300px]" : "min-h-[300px]"} ${index === 5 ? "lg:flex-row lg:items-end lg:justify-between lg:gap-12" : ""}`}
                  >
                    <div>
                      <span className="lx-icon lx-icon--lagoon mb-8"><service.icon aria-hidden="true" /></span>
                      <h3 className={`lx-h3 mb-3 ${index === 0 ? "lg:!text-[2.25rem] lg:tracking-[-0.03em]" : ""}`}>
                        {service.title}
                      </h3>
                      <p className="lx-muted mb-6 max-w-[44ch]">{service.description}</p>
                    </div>
                    <div className={index === 5 ? "lg:min-w-[320px]" : "mt-auto"}>
                      <ul className="mb-6 flex flex-wrap gap-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="lx-chip">{feature}</li>
                        ))}
                      </ul>
                      <span className="lx-link">
                        Learn More
                        <ArrowUpRight aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Chapter 5: about ──────────────────────────────────────────────── */}
      <section className="lx-section lx-white">
        <div className="lx-wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <ScrollReveal animation="slide-right" className="lg:col-span-6">
            <span className="lx-eyebrow">About Us</span>
            <h2 className="lx-h2 mb-8">Innovating the Future of{" "}<span>Technology</span></h2>
            <p className="lx-lede mb-6 max-w-[52ch] !text-[1.125rem]">
              We are a forward-thinking IT solutions company specializing in digital transformation.
              Our mission is to empower businesses with cutting-edge technology that drives growth,
              efficiency, and innovation.
            </p>
            <p className="lx-lede mb-10 max-w-[52ch] !text-[1.125rem]">
              From custom CRM systems to AI-powered analytics, we craft solutions that not only
              meet today&apos;s needs but anticipate tomorrow&apos;s challenges. Our team of experts combines
              technical excellence with creative problem-solving to deliver exceptional results.
            </p>

            <div className="mb-10 flex flex-wrap gap-2">
              {[
                { text: "Innovation First", icon: Sparkles },
                { text: "Client Focused", icon: Users },
                { text: "Results Driven", icon: TrendingUp }
              ].map((item, idx) => (
                <span key={idx} className="lx-chip !px-4 !py-2 !text-[14px]">
                  <item.icon className="h-4 w-4 text-[var(--lagoon-ink)]" aria-hidden="true" />
                  {item.text}
                </span>
              ))}
            </div>

            <Link href="/About" className="lx-btn">
              Learn More About Us
              <ArrowRight aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6 lg:pl-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={stat.label} animation="scale" delay={index * 90} className={index % 2 === 1 ? "translate-y-0 lg:translate-y-10" : ""}>
                <div className="lx-tile lx-spot aspect-square !p-6 sm:!p-8 flex flex-col justify-between">
                  <span className="lx-icon lx-icon--lagoon"><stat.icon aria-hidden="true" /></span>
                  <div>
                    <div className="lx-stat !text-[clamp(2.25rem,5vw,3.75rem)]">{stat.value}</div>
                    <div className="lx-muted mt-2 text-[15px] font-medium">{stat.label}</div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chapter 6: technology wall ────────────────────────────────────── */}
      <section className="lx-section lx-paper overflow-hidden">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow">Technology Stack</span>
            <h2 className="lx-h2 mb-6">Powered by{" "}<span>Cutting-Edge Tech</span></h2>
            <p className="lx-lede mx-auto max-w-[52ch]">
              We leverage the latest technologies to build robust, scalable, and future-proof solutions
            </p>
          </ScrollReveal>

          <ul className="lx-wall mx-auto max-w-[1100px]">
            {technologies.map((tech, index) => (
              <ScrollReveal as="li" key={tech.name} animation="fade" delay={index * 70}>
                {tech.name}
              </ScrollReveal>
            ))}
          </ul>

          <ScrollReveal className="mt-14 text-center">
            <p className="lx-muted mb-5">
              And many more technologies tailored to your specific needs
            </p>
            <div className="flex justify-center gap-3">
              {[Code, Palette, BarChart3].map((Icon, idx) => (
                <span key={idx} className="lx-icon !h-11 !w-11 !rounded-xl !bg-white" aria-hidden="true">
                  <Icon className="!h-5 !w-5" />
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Chapter 7: industries ─────────────────────────────────────────── */}
      <section className="lx-section lx-white">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow">Industries</span>
            <h2 className="lx-h2 mb-6">Diverse Industry{" "}<span>Expertise</span></h2>
            <p className="lx-lede mx-auto max-w-[48ch]">
              Delivering specialized solutions across multiple industry verticals
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-black/[0.08] gap-px sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <ScrollReveal key={industry.name} animation="fade" delay={index * 80} className="bg-white">
                <div className="lx-spot group relative h-full p-8 sm:p-10">
                  <span className={`lx-icon mb-10 transition-transform duration-700 group-hover:-translate-y-1 ${industry.color}`}>
                    <industry.icon aria-hidden="true" />
                  </span>
                  <h3 className="lx-h3 mb-2">{industry.name}</h3>
                  <p className="lx-muted">{industry.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chapter 8: contact ────────────────────────────────────────────── */}
      <section className="lx-section lx-paper">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow">Get In Touch</span>
            <h2 className="lx-h2 mb-6">Let&apos;s Build Something{" "}<span>Beautiful Together</span></h2>
            <p className="lx-lede mx-auto max-w-[48ch]">
              Ready to transform your business? Get in touch with our experts today
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <ScrollReveal animation="slide-right" className="flex flex-col gap-5 lg:col-span-5">
              <div className="lx-tile">
                <h3 className="lx-h3 mb-6">Contact Information</h3>
                <ul className="lx-list">
                  {[
                    { icon: Mail, label: "Email", value: "info@changtechs.com" },
                    { icon: Phone, label: "Phone", value: "+91 7010747878" },
                    { icon: MapPin, label: "Office", value: "89, 4th Cross, S N Road, Saibaba Nagar, Srirampura, Bengaluru, Karnataka 560021" }
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4 py-4">
                      <span className="lx-icon lx-icon--lagoon !h-11 !w-11 !rounded-xl"><item.icon className="!h-5 !w-5" aria-hidden="true" /></span>
                      <div>
                        <div className="text-[14px] font-semibold">{item.label}</div>
                        <div className="lx-muted">{item.value}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lx-tile lx-tile--dark lx-spot">
                <div className="mb-3 flex items-center gap-3">
                  <MessageCircle className="h-6 w-6 text-[var(--lagoon)]" aria-hidden="true" />
                  <span className="text-[17px] font-semibold">Live Chat Available 24/7</span>
                </div>
                <p className="lx-muted mb-6">
                  Our team is available around the clock to answer your questions and provide support.
                </p>
                <Link
                  href="https://wa.me/917010747878"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lx-btn lx-btn--light lx-btn--block"
                >
                  Start Live Chat
                  <MessageCircle aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-left" className="lg:col-span-7">
              <div className="lx-tile h-full">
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
                    {isSubmitting ? 'Sending...' : 'Start Your Digital Journey'}
                    <Send aria-hidden="true" />
                  </button>

                  {formStatus === 'success' && (
                    <p className="text-center text-sm text-green-700" role="status" aria-live="polite">
                      Thanks! We received your message and will reply shortly.
                    </p>
                  )}

                  {formStatus === 'error' && (
                    <p className="text-center text-sm text-red-600" role="alert" aria-live="assertive">
                      {formError ?? 'Something went wrong. Please try again.'}
                    </p>
                  )}

                  <p className="lx-muted text-center text-xs">
                    By submitting this form, you agree to our Privacy Policy and Terms of Service
                  </p>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />

      {/* ── Chapter 9: finale ─────────────────────────────────────────────── */}
      <section className="lx-section lx-dark lx-grain relative overflow-hidden" data-tilt>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[46%] -z-0 aspect-square w-[min(1100px,140vw)] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(27,191,174,.22), rgba(37,99,235,.14) 45%, transparent 72%)" }}
        />
        <div className="lx-wrap relative">
          <div className="mx-auto max-w-[980px] text-center">
            <ScrollReveal>
              <span className="lx-pill mb-8 !pr-4">🚀 Ready to Transform Your Business?</span>
              <h2 className="lx-display lx-titanium mb-8 !text-[clamp(2.75rem,7.5vw,6rem)]">
                Let&apos;s Build Something{" "}
                <span>Amazing</span>
              </h2>
              <p className="lx-lede mx-auto mb-12 max-w-[54ch]">
                Join 100+ businesses that have transformed their operations with our cutting-edge solutions.
                Your success story starts with a simple conversation.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={120} className="lx-actions mb-20">
              <button type="button" onClick={handleScheduleConsultation} className="lx-btn lx-btn--light">
                <span>Schedule Free Consultation</span>
                <ArrowRight aria-hidden="true" />
              </button>
              <Link href="/Services" className="lx-btn lx-btn--ghost">
                <Sparkles aria-hidden="true" />
                View Our Portfolio
              </Link>
            </ScrollReveal>
          </div>

          <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                icon: "💬",
                title: "Free Consultation",
                description: "30-minute strategy session to discuss your project",
              },
              {
                icon: "⚡",
                title: "Quick Response",
                description: "Get detailed proposal within 24-48 hours",
              },
              {
                icon: "🎯",
                title: "Custom Solutions",
                description: "Tailored approach for your specific business needs",
              }
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 110}>
                <div className="lx-tile lx-tile--glass lx-spot h-full text-left">
                  <div className="mb-4 text-3xl" aria-hidden="true">{item.icon}</div>
                  <h3 className="mb-2 text-[19px] font-semibold tracking-[-0.02em]">{item.title}</h3>
                  <p className="lx-muted text-[15px]">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {[
              { text: "No Long-term Contracts", icon: CheckCircle },
              { text: "Money-back Guarantee", icon: Shield },
              { text: "Expert Team", icon: Users },
              { text: "24/7 Support", icon: MessageCircle }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-[14px] text-white/70">
                <item.icon className="h-4 w-4 text-[var(--lagoon)]" aria-hidden="true" />
                <span className="font-medium">{item.text}</span>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
