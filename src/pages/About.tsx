import { ScrollReveal } from "@/components/ScrollReveal";
import HeroSplit, { HeroLede, HeroPill, heroTitleStyle } from "@/components/launch/HeroSplit";
import Seo from "@/components/Seo";
import { BRAND, ORG_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
import Script from "next/script";
import NextLink from "next/link";
import { useCalendlyPopup } from "@/hooks/useCalendlyPopup";
import {
  Target, Users, Award, Lightbulb, Globe, Shield, Code,
  ArrowRight, Star, MapPin, Brain, Heart, Zap,
  CheckCircle, Building, Calendar
} from "lucide-react";

const CALENDLY_URL = "https://calendly.com/changvijay54";

const About = () => {
  const { handleCalendlyLoaded, triggerCalendlyPopup } = useCalendlyPopup(CALENDLY_URL);

  const teamExperts = [
    {
      name: "Senior Developers",
      count: "50+",
      description: "Full-stack developers specializing in modern frameworks",
      expertise: ["React", "Node.js", "Python", "Cloud Architecture"],
      icon: Code,
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "UX/UI Designers",
      count: "15+",
      description: "Creative professionals focused on user-centered design",
      expertise: ["Figma", "Adobe Suite", "Prototyping", "User Research"],
      icon: Lightbulb,
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Project Managers",
      count: "12+",
      description: "Certified PMP and Agile practitioners",
      expertise: ["Agile", "Scrum", "Risk Management", "Client Relations"],
      icon: Users,
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "DevOps Engineers",
      count: "8+",
      description: "Infrastructure and deployment specialists",
      expertise: ["AWS", "Docker", "Kubernetes", "CI/CD"],
      icon: Shield,
      color: "from-orange-500 to-red-500"
    }
  ];

  // const milestones = [
  //   {
  //     year: "2014",
  //     event: "Company Founded",
  //     description: "Started with 5 passionate team members and a vision",
  //     icon: Rocket,
  //     achievements: "First office in Mumbai"
  //   },
  //   {
  //     year: "2017",
  //     event: "100+ Projects",
  //     description: "Reached milestone of 100 successful deliveries",
  //     icon: Trophy,
  //     achievements: "₹50M+ in revenue"
  //   },
  //   {
  //     year: "2020",
  //     event: "Global Expansion",
  //     description: "Opened offices in 3 countries during pandemic",
  //     icon: Globe,
  //     achievements: "500+ team members"
  //   },
  //   {
  //     year: "2024",
  //     event: "Industry Leaders",
  //     description: "Recognized as top IT service provider in Asia",
  //     icon: Award,
  //     achievements: "1000+ projects completed"
  //   }
  // ];

  const stats = [
    { number: "99.99%", label: "Uptime Guarantee", icon: Calendar, description: "Decade of innovation" },
    { number: "100%", label: "Commitment", icon: CheckCircle, description: "Successful launches" },
    { number: "100%", label: "Reliability", icon: Heart, description: "Trusted partnerships" },
    { number: "2X", label: "Faster Delivery", icon: MapPin, description: "Lightning Fast Delivery" }
  ];

  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in every project, delivering quality that exceeds expectations and sets industry standards.",
      details: "Committed to setting new benchmarks in quality and innovation",
      color: "from-yellow-400 to-orange-500",
      metrics: "99.8% quality score"
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with our clients as true partners, ensuring success through seamless teamwork and communication.",
      details: "Agile methodology practitioners",
      color: "from-blue-400 to-purple-500",
      metrics: "24/7 support available"
    },
    {
      icon: Brain,
      title: "Innovation",
      description: "We embrace cutting-edge technologies and creative solutions to solve the most complex business challenges.",
      details: "Dedicated R&D team",
      color: "from-green-400 to-blue-500",
      metrics: "50+ patents filed"
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "We conduct business with absolute honesty, transparency, and the highest ethical standards in the industry.",
      details: "100% client satisfaction focus",
      color: "from-red-400 to-pink-500",
      metrics: "Zero data breaches"
    },
  ];

  const techStack = [
    {
      category: "Frontend",
      tech: ["React", "Vue.js", "Angular", "TypeScript"],
      icon: Code,
      description: "Modern web interfaces"
    },
    {
      category: "Backend",
      tech: ["Node.js", "Python", "Java", ".NET"],
      icon: Building,
      description: "Robust server solutions"
    },
    {
      category: "Mobile",
      tech: ["React Native", "Flutter", "iOS", "Android"],
      icon: Users,
      description: "Cross-platform apps"
    },
    {
      category: "Cloud",
      tech: ["AWS", "Azure", "Google Cloud", "Docker"],
      icon: Globe,
      description: "Scalable infrastructure"
    },
  ];

  const pageTitle = `About Us: Software Company in Bengaluru | ${BRAND}`;
  const pageDescription =
    "About Chang IT Solutions, a software development company in Bengaluru, India. Meet the team building custom software, web and mobile apps, CRM and ERP systems.";

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/About#webpage`,
    url: `${SITE_URL}/About`,
    name: pageTitle,
    description: pageDescription,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/About` },
      ],
    },
  };

  return (
    <div className="min-h-screen">
      <Seo title={pageTitle} description={pageDescription} path="/About" schema={[aboutPageSchema]} />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onLoad={handleCalendlyLoaded}
      />

      {/* ── Hero: an eclipse, the brand standing in front of its own light ── */}
      <HeroSplit
        title="team — zsh"
        lines={[{ cmd: "./team --status" }, ...teamExperts.map((t) => ({ label: t.name, value: t.count }))]}
      >
        <HeroPill>
          <Star className="h-4 w-4 text-[#f5b700]" aria-hidden="true" />
          Trusted by 500+ Global Companies
        </HeroPill>
        <h1 className="lx-focus mb-7">
          <span className="lx-display pb-[0.06em] text-white" style={{ ["--i" as string]: 0, ...heroTitleStyle }}>About</span>
          <span className="lx-display pb-[0.06em] text-white" style={{ ["--i" as string]: 1, ...heroTitleStyle }}>
            <span className="hx-accent">Chang IT Solutions</span>
          </span>
        </h1>
        <HeroLede>
          Your trusted partner in digital transformation with over a decade of excellence.
          We don&apos;t just build software – we craft digital experiences that revolutionize businesses.
        </HeroLede>
        <div className="lx-rise grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4" style={{ ["--d" as string]: "520ms" }}>
          {stats.map((stat, index) => (
            <div key={index}>
              <stat.icon className="mb-3 h-5 w-5 text-[var(--lagoon)]" aria-hidden="true" />
              <div className="lx-stat mb-1 !text-[clamp(1.6rem,2.6vw,2.1rem)] text-white">{stat.number}</div>
              <div className="text-[14px] font-semibold text-white">{stat.label}</div>
              <div className="text-[12px] text-[#a1a1a6]">{stat.description}</div>
            </div>
          ))}
        </div>
      </HeroSplit>

      {/* ── Story, mission, vision ── */}
      <section className="lx-section lx-white">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro !max-w-[900px]">
            <span className="lx-eyebrow">Our Foundation</span>
            <h2 className="lx-h2 mb-8">Our Story &amp; Purpose</h2>
            <p className="lx-lede mx-auto max-w-[58ch]">
              For over a decade, Chang IT Solutions has been at the forefront of digital innovation,
              helping businesses transform and thrive in the digital age. Our journey began with
              a simple belief: technology should empower, not complicate.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {[
              {
                icon: Target,
                title: "Our Mission",
                text: "To empower businesses with cutting-edge technology solutions that streamline operations, enhance productivity, and drive sustainable growth in an ever-evolving digital landscape.",
                points: [
                  "Deliver innovative solutions that solve real business challenges",
                  "Build long-term partnerships based on trust and results",
                  "Drive digital transformation that creates measurable value"
                ],
                PointIcon: CheckCircle,
                dark: false,
              },
              {
                icon: Globe,
                title: "Our Vision",
                text: "To be the world's most trusted technology partner, recognized for our innovation, excellence, and transformative impact on businesses across industries.",
                points: [
                  "Pioneer the future of digital innovation",
                  "Expand our global footprint while maintaining quality",
                  "Shape the next generation of technology leaders"
                ],
                PointIcon: Zap,
                dark: true,
              },
            ].map((block, i) => (
              <ScrollReveal key={block.title} animation={i === 0 ? "slide-right" : "slide-left"} delay={i * 120}>
                <article className={`lx-tile lx-spot h-full !p-[clamp(28px,4vw,56px)] ${block.dark ? "lx-tile--dark" : "lx-tile--paper"}`}>
                  <span className="lx-icon lx-icon--lagoon mb-10 !h-16 !w-16 !rounded-[20px]"><block.icon className="!h-7 !w-7" aria-hidden="true" /></span>
                  <h3 className="lx-h2 mb-6 !text-[clamp(2rem,3.6vw,3rem)]">{block.title}</h3>
                  <p className="lx-lede mb-10 !text-[1.125rem]">{block.text}</p>
                  <ul className="space-y-4">
                    {block.points.map((point, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <block.PointIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--lagoon)]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── People ── */}
      <section className="lx-section lx-paper">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow">Our People</span>
            <h2 className="lx-h2 mb-6">Meet Our Expert Team</h2>
            <p className="lx-lede mx-auto max-w-[56ch]">
              Backed by 100+ world-class technology experts with proven track records across diverse industries and cutting-edge technologies
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {teamExperts.map((expert, index) => (
              <ScrollReveal key={index} animation="scale" delay={index * 100}>
                <article className="lx-tile lx-tile--lift lx-spot flex h-full flex-col">
                  <div className="mb-10 flex items-start justify-between">
                    <span className="lx-icon lx-icon--lagoon"><expert.icon aria-hidden="true" /></span>
                  </div>
                  <h3 className="lx-h3 mb-3">{expert.name}</h3>
                  <p className="lx-muted mb-8 text-[15px]">{expert.description}</p>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {expert.expertise.map((skill, skillIndex) => (
                      <span key={skillIndex} className="lx-chip">{skill}</span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-5">
            <div className="lx-tile lx-tile--dark lx-grain relative !p-[clamp(32px,5vw,72px)]">
              <h3 className="lx-h2 lx-titanium mb-14 text-center !text-[clamp(1.75rem,3.4vw,2.75rem)]">Our Impact in Numbers</h3>
              <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="mx-auto mb-5 h-6 w-6 text-[var(--lagoon)]" aria-hidden="true" />
                    <div className="lx-stat mb-2">{stat.number}</div>
                    <div className="font-semibold">{stat.label}</div>
                    <div className="lx-muted text-[14px]">{stat.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="lx-section lx-white">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow">Our Foundation</span>
            <h2 className="lx-h2 mb-6">Our Core Values</h2>
            <p className="lx-lede mx-auto max-w-[54ch]">
              The fundamental principles that guide every decision, every project, and every relationship we build
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={(index % 2) * 120}>
                <article className="lx-tile lx-tile--lift lx-spot flex h-full flex-col !p-[clamp(28px,3.6vw,48px)]">
                  <div className="mb-8 flex items-start gap-5">
                    <span className="lx-icon lx-icon--lagoon flex-shrink-0 !h-16 !w-16 !rounded-[20px] !bg-white"><value.icon className="!h-7 !w-7" aria-hidden="true" /></span>
                    <div>
                      <h3 className="lx-h3 mb-2 !text-[1.75rem]">{value.title}</h3>
                      <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--lagoon-ink)]">
                        <Star className="h-4 w-4" aria-hidden="true" />
                        <span>{value.metrics}</span>
                      </div>
                    </div>
                  </div>
                  <p className="lx-muted mb-8 text-[17px]">{value.description}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-[var(--lagoon-ink)]" aria-hidden="true" />
                      <span className="text-[15px] font-medium">{value.details}</span>
                    </div>
                    <button type="button" className="lx-link">
                      Learn More
                      <ArrowRight aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technology ── */}
      <section className="lx-section lx-dark lx-grain overflow-hidden">
        <div className="lx-wrap">
          <ScrollReveal className="lx-intro">
            <span className="lx-eyebrow">Tech Mastery</span>
            <h2 className="lx-h2 lx-titanium mb-6">Our Technology Arsenal</h2>
            <p className="lx-lede mx-auto max-w-[58ch]">
              Mastering cutting-edge technologies that power tomorrow&apos;s businesses. We stay ahead of the curve to deliver future-ready solutions.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {techStack.map((stack, index) => (
              <ScrollReveal key={index} animation="scale" delay={index * 100}>
                <article className="lx-tile lx-tile--dark lx-tile--lift lx-spot h-full">
                  <span className="lx-icon lx-icon--lagoon mb-8"><stack.icon aria-hidden="true" /></span>
                  <h3 className="lx-h3 mb-3">{stack.category}</h3>
                  <p className="lx-muted mb-8 text-[15px]">{stack.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {stack.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="lx-chip">{tech}</span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Finale ── */}
      <section className="lx-section lx-paper">
        <div className="lx-wrap text-center">
          <ScrollReveal>
            <h2 className="lx-display mx-auto mb-8 max-w-[14ch] !text-[clamp(2.5rem,6.5vw,5.25rem)]">
              Ready to Partner with Excellence?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="lx-lede mx-auto mb-12 max-w-[52ch]">
              Join 500+ companies who trust Chang IT Solutions to deliver exceptional digital solutions.
              Let&apos;s build something extraordinary together.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={240} className="lx-actions">
            <NextLink href="/Contact" className="lx-btn">
              Start Your Project
              <ArrowRight aria-hidden="true" />
            </NextLink>
            <button type="button" onClick={triggerCalendlyPopup} className="lx-btn lx-btn--ghost">
              Schedule a Meeting
              <Calendar aria-hidden="true" />
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default About;
