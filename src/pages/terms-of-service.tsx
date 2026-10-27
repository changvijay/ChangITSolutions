import Head from "next/head";
import NextLink from "next/link";

const SITE_URL = "https://changtechs.com";
const LAST_UPDATED = "October 27, 2026";
const CONTACT_EMAIL = "info@changtechs.com";
const CONTACT_PHONE = "+91 7010747878";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of These Terms",
    body: (
      <p>
        By accessing our website, engaging us for software development, or using any product we
        operate (including our Facebook automation tool), you agree to these Terms of Service. If
        you are using our services on behalf of a company, you confirm you have authority to bind
        that company. If you do not agree, please do not use our services.
      </p>
    ),
  },
  {
    id: "services",
    title: "2. Our Services",
    body: (
      <>
        <p>Chang Groups IT Solutions provides:</p>
        <ul>
          <li>
            <strong>Custom software development:</strong> CRM, ERP, web and mobile applications, AI
            integration and related consulting, delivered under a separate written agreement or
            statement of work.
          </li>
          <li>
            <strong>SaaS products:</strong> software we host and operate ourselves, such as our
            Facebook automation tool.
          </li>
          <li>
            <strong>This website:</strong> information about our company and a way to contact us.
          </li>
        </ul>
        <p>
          For custom projects, the signed agreement or statement of work takes priority over these
          Terms if the two conflict.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "3. Accounts and Access",
    body: (
      <ul>
        <li>Give accurate information when you register and keep it up to date.</li>
        <li>
          Keep your login credentials secure. You are responsible for activity under your account.
        </li>
        <li>
          Tell us promptly at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> if you suspect
          unauthorised access.
        </li>
      </ul>
    ),
  },
  {
    id: "acceptable-use",
    title: "4. Acceptable Use",
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Break any law or regulation, or infringe anyone&rsquo;s rights.</li>
          <li>Send spam, deceptive or abusive content, or harass others using our products.</li>
          <li>
            Attempt to gain unauthorised access to our systems, probe for vulnerabilities without
            permission, or disrupt the service.
          </li>
          <li>Copy, resell, reverse engineer or sublicense our products except as the law allows.</li>
          <li>Use our products in a way that breaches the terms of a connected third-party platform.</li>
        </ul>
        <p>We may suspend or restrict access if we reasonably believe these rules are broken.</p>
      </>
    ),
  },
  {
    id: "facebook-tool",
    title: "5. Facebook Automation Tool and Third-Party Platforms",
    body: (
      <>
        <p>
          Our Facebook automation tool works through Meta&rsquo;s official Platform. When you use it:
        </p>
        <ul>
          <li>
            You must follow the{" "}
            <a href="https://developers.facebook.com/terms/" target="_blank" rel="noopener noreferrer">
              Meta Platform Terms
            </a>
            ,{" "}
            <a
              href="https://transparency.meta.com/policies/community-standards/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook&rsquo;s Community Standards
            </a>{" "}
            and any laws that apply to your posts, comments and messages.
          </li>
          <li>
            You are responsible for the content you publish and the automations you configure,
            including having the right to contact the people you message.
          </li>
          <li>
            Meta may change or limit its platform at any time. We are not responsible for changes,
            restrictions or suspensions imposed by Meta on your account or Pages.
          </li>
          <li>
            Our tool is not created, endorsed or sponsored by Meta Platforms, Inc.
          </li>
        </ul>
        <p>
          How we handle data from Facebook is described in our{" "}
          <NextLink href="/privacy-policy">Privacy Policy</NextLink>.
        </p>
      </>
    ),
  },
  {
    id: "your-content",
    title: "6. Your Content and Data",
    body: (
      <p>
        You keep ownership of the content and data you put into our products. You give us a limited
        licence to process it only as needed to provide the service to you. You confirm you have the
        rights needed to share that content with us.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "7. Intellectual Property",
    body: (
      <>
        <p>
          Our website, SaaS products, brand and underlying code remain our property. These Terms do
          not transfer any ownership to you.
        </p>
        <p>
          For custom software built for a client, ownership of the delivered work is set out in the
          project agreement. Unless that agreement says otherwise, we keep our pre-existing tools,
          libraries and know-how, and grant the client the right to use them as part of the
          delivered software.
        </p>
      </>
    ),
  },
  {
    id: "fees",
    title: "8. Fees and Payment",
    body: (
      <ul>
        <li>Custom project fees, milestones and payment schedules are set out in the project agreement.</li>
        <li>Any paid plans for our products are shown at sign-up or agreed in writing.</li>
        <li>Unless stated otherwise, fees are exclusive of applicable taxes and are non-refundable once work or service has been delivered.</li>
        <li>We may pause or end service for accounts with overdue payments after giving notice.</li>
      </ul>
    ),
  },
  {
    id: "availability",
    title: "9. Availability and Changes",
    body: (
      <p>
        We work to keep our products available, but we do not promise uninterrupted or error-free
        service. We may update, improve or discontinue features. If we discontinue a paid product, we
        will give reasonable notice.
      </p>
    ),
  },
  {
    id: "warranty",
    title: "10. Disclaimer of Warranties",
    body: (
      <p>
        Our website and products are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;.
        To the fullest extent the law allows, we disclaim all implied warranties, including
        merchantability, fitness for a particular purpose and non-infringement. Warranties for
        custom software, if any, are those stated in the project agreement.
      </p>
    ),
  },
  {
    id: "liability",
    title: "11. Limitation of Liability",
    body: (
      <p>
        To the fullest extent the law allows, we are not liable for indirect, incidental, special or
        consequential damages, or for loss of profits, revenue, data or goodwill. Our total liability
        for any claim relating to our services is limited to the amount you paid us for the service
        in the 12 months before the claim arose. Nothing in these Terms limits liability that cannot
        be limited by law.
      </p>
    ),
  },
  {
    id: "indemnity",
    title: "12. Indemnity",
    body: (
      <p>
        You agree to cover losses and reasonable costs arising from a third-party claim caused by
        your misuse of our services, your content, or your breach of these Terms or applicable law.
      </p>
    ),
  },
  {
    id: "termination",
    title: "13. Termination",
    body: (
      <p>
        You may stop using our services at any time and can request account deletion as described in
        our <NextLink href="/privacy-policy">Privacy Policy</NextLink>. We may suspend or end your
        access for a serious or repeated breach of these Terms. Sections that by their nature should
        continue (such as ownership, payment, disclaimers and liability) survive termination.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "14. Governing Law and Disputes",
    body: (
      <p>
        These Terms are governed by the laws of India. We encourage you to contact us first so we can
        try to resolve any dispute informally. If that does not work, the courts of India have
        jurisdiction, unless your project agreement states a different forum.
      </p>
    ),
  },
  {
    id: "changes",
    title: "15. Changes to These Terms",
    body: (
      <p>
        We may update these Terms from time to time. The &ldquo;Last updated&rdquo; date above shows
        the latest revision. For material changes affecting our products, we will notify users by
        email or in the product. Continuing to use our services after a change means you accept the
        updated Terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "16. Contact Us",
    body: (
      <>
        <p>Questions about these Terms? Contact us:</p>
        <ul>
          <li>
            Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </li>
          <li>
            Phone: <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{CONTACT_PHONE}</a>
          </li>
          <li>
            Or use our <NextLink href="/Contact">contact page</NextLink>.
          </li>
        </ul>
      </>
    ),
  },
];

const TermsOfService = () => {
  const title = "Terms of Service | Chang Groups IT Solutions";
  const description =
    "The terms that apply when you use the Chang Groups IT Solutions website, hire us for custom software, or use our SaaS products including our Facebook automation tool.";

  return (
    <div className="min-h-screen bg-background">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`${SITE_URL}/terms-of-service`} />
        <meta property="og:url" content={`${SITE_URL}/terms-of-service`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
      </Head>

      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 pt-32 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Terms of Service</h1>
          <p className="text-white/80">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the website, software
            development services and products of Chang Groups IT Solutions (&ldquo;we&rdquo;,
            &ldquo;us&rdquo;). Please read them together with our{" "}
            <NextLink href="/privacy-policy" className="text-primary underline hover:opacity-80">
              Privacy Policy
            </NextLink>
            .
          </p>

          <div className="space-y-10">
            {sections.map((section) => (
              <article key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="text-2xl font-semibold text-foreground mb-3">{section.title}</h2>
                <div
                  className="space-y-3 text-muted-foreground leading-relaxed
                    [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2
                    [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2
                    [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_h3]:pt-2
                    [&_a]:text-primary [&_a]:underline [&_a:hover]:opacity-80
                    [&_strong]:text-foreground"
                >
                  {section.body}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
