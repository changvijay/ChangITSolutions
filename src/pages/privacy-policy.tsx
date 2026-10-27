import Head from "next/head";
import NextLink from "next/link";

const SITE_URL = "https://changtechs.com";
const LAST_UPDATED = "October 27, 2026";
const CONTACT_EMAIL = "info@changtechs.com";
const CONTACT_PHONE = "+91 7010747878";

const sections = [
  {
    id: "scope",
    title: "1. Scope and Our Role",
    body: (
      <>
        <p>
          Chang Groups IT Solutions is a software services company. We build custom software and
          SaaS products for our clients. This policy covers three situations:
        </p>
        <ul>
          <li>
            <strong>Our website:</strong> what we collect when you visit or contact us.
          </li>
          <li>
            <strong>Software we build for clients:</strong> here the client decides what data is
            collected and why. The client is the &ldquo;data controller&rdquo; and we act only as a
            service provider (&ldquo;data processor&rdquo;) on their instructions.
          </li>
          <li>
            <strong>Our own SaaS products:</strong> including our Facebook automation tool,
            described in Section 5.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "website-information",
    title: "2. Information We Collect on This Website",
    body: (
      <>
        <p>
          Our website does not have user accounts and we do not keep a database of visitors. We only
          receive what you choose to send us:
        </p>
        <ul>
          <li>
            Your name, email, company and message when you use the contact form, email, phone or
            WhatsApp.
          </li>
          <li>Booking details you enter when scheduling a consultation through Calendly.</li>
          <li>
            Basic technical data your browser sends automatically (such as IP address and browser
            type), which may appear in hosting server logs.
          </li>
        </ul>
        <p>
          We use this only to reply to you, provide quotes and support, and keep the site secure. We
          do not sell your information.
        </p>
      </>
    ),
  },
  {
    id: "client-projects",
    title: "3. Software We Build for Clients",
    body: (
      <>
        <p>
          When we develop and deliver software for a client, the application and its data belong to
          the client, and are normally hosted in the client&rsquo;s own environment.
        </p>
        <ul>
          <li>
            We do not keep a copy of a client&rsquo;s end-user data for our own purposes.
          </li>
          <li>
            We access client systems or data only when needed for development, testing, support or
            maintenance, and only as agreed in our contract.
          </li>
          <li>
            Clients are responsible for their own privacy notice, lawful basis and user consent for
            the data their application collects.
          </li>
          <li>
            When a project ends, we return or delete any client data we hold, as agreed with the
            client.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "saas-products",
    title: "4. Our SaaS Products",
    body: (
      <>
        <p>For products we operate ourselves, we may process:</p>
        <ul>
          <li>
            <strong>Account data:</strong> name, email, business name and login credentials (stored
            hashed or via a sign-in provider).
          </li>
          <li>
            <strong>Customer content:</strong> the data you put into the product. We process it only
            to provide the features you use, and you remain its owner.
          </li>
          <li>
            <strong>Usage and diagnostic data:</strong> logs and error reports used to keep the
            service running and secure.
          </li>
        </ul>
        <p>
          We do not sell customer data, use it for advertising, or share it with third parties
          except the infrastructure providers needed to run the service.
        </p>
      </>
    ),
  },
  {
    id: "facebook-tool",
    title: "5. Facebook Automation Tool",
    body: (
      <>
        <p>
          Our Facebook automation tool connects to your Facebook account and Pages through
          Meta&rsquo;s official Platform (Facebook Login and the Graph API). This section explains
          how we handle that data.
        </p>
        <h3>Data we receive from Facebook</h3>
        <p>
          Only what you approve on Facebook&rsquo;s permission screen. Depending on the features you
          use, this can include:
        </p>
        <ul>
          <li>Your basic profile (name, profile ID, and email if you grant it).</li>
          <li>The Pages you manage, their names and IDs, and Page access tokens.</li>
          <li>Posts, comments and messages on your Pages, where you grant those permissions.</li>
        </ul>
        <h3>What we store</h3>
        <p>
          We store the minimum needed to run your automations: your Facebook user and Page IDs, the
          access tokens issued to us (kept encrypted), and the schedules, rules and templates you
          set up. We keep Facebook content such as comments or messages only as long as needed to
          carry out the automation you configured.
        </p>
        <h3>How we use it</h3>
        <ul>
          <li>
            Only to perform the actions you set up, such as scheduling posts or replying to
            comments, and to show you the results.
          </li>
          <li>
            We do not sell Facebook data, share it with data brokers, use it for advertising or
            profiling, or use it to train machine learning models.
          </li>
          <li>
            We do not use Facebook data for any purpose beyond providing and improving the features
            you use.
          </li>
        </ul>
        <h3>Meta Platform Terms</h3>
        <p>
          Our use of data received from Facebook follows the{" "}
          <a href="https://developers.facebook.com/terms/" target="_blank" rel="noopener noreferrer">
            Meta Platform Terms
          </a>{" "}
          and Developer Policies. You are responsible for using the tool in line with{" "}
          <a
            href="https://transparency.meta.com/policies/community-standards/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook&rsquo;s Community Standards
          </a>{" "}
          and any laws that apply to your messaging and content. Our tool is not created, endorsed or
          sponsored by Meta Platforms, Inc.
        </p>
        <h3>Disconnecting the tool</h3>
        <p>You can remove our access at any time, either:</p>
        <ul>
          <li>inside the tool, by disconnecting your Facebook account; or</li>
          <li>
            on Facebook, via <strong>Settings &amp; privacy &rarr; Settings &rarr; Security and
            login &rarr; Business integrations</strong> (or &ldquo;Apps and Websites&rdquo;), then
            removing our app.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "data-deletion",
    title: "6. Data Deletion Instructions",
    body: (
      <>
        <p>
          You can ask us to delete the data we hold about you, including all data received from
          Facebook, at any time:
        </p>
        <ol>
          <li>
            Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the subject
            &ldquo;Data Deletion Request&rdquo;, from the email address linked to your account, and
            include your Facebook name or profile ID if you can.
          </li>
          <li>
            We will remove your account data, stored access tokens and Facebook-sourced data within
            30 days and confirm by email.
          </li>
        </ol>
        <p>
          You can also remove the app from your Facebook settings as described in Section 5.
          Once access is revoked, we stop receiving new Facebook data and delete the stored tokens.
          Some records may be kept where the law requires it, for example invoices.
        </p>
      </>
    ),
  },
  {
    id: "third-party-services",
    title: "7. Third-Party Services",
    body: (
      <>
        <p>
          We rely on a small number of providers, who process data only to deliver their service:
        </p>
        <ul>
          <li>
            <strong>Meta (Facebook):</strong> for the Facebook automation tool.
          </li>
          <li>
            <strong>Calendly:</strong> for booking consultations.
          </li>
          <li>
            <strong>WhatsApp:</strong> if you contact us through the chat button.
          </li>
          <li>
            <strong>Email delivery and hosting providers:</strong> to send contact form messages and
            run our websites and products.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    title: "8. Cookies",
    body: (
      <p>
        Our website uses minimal cookies. Our SaaS products use cookies or local storage only for
        sign-in sessions and preferences. Embedded services such as Calendly may set their own
        cookies. You can block or delete cookies in your browser, though some features may stop
        working.
      </p>
    ),
  },
  {
    id: "data-retention",
    title: "9. Data Retention",
    body: (
      <p>
        We keep personal data only as long as needed for the purposes in this policy. Website
        enquiries are kept while the conversation or business relationship continues. SaaS account
        data is kept while your account is active and deleted within 30 days of account closure or a
        valid deletion request, unless the law requires us to keep it longer.
      </p>
    ),
  },
  {
    id: "data-security",
    title: "10. Security",
    body: (
      <p>
        We use reasonable safeguards such as encrypted connections (HTTPS), encrypted storage of
        access tokens and credentials, and limited internal access. No system is completely secure,
        so we cannot guarantee absolute security. If a breach affecting your data occurs, we will
        notify you and, where required, the relevant authorities.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "11. Your Rights",
    body: (
      <p>
        Depending on where you live, you may have the right to access, correct or delete your
        personal data, withdraw consent, or object to certain processing. Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> to make a request. If your data sits
        inside software we built for a client, we will pass your request to that client, who controls
        the data.
      </p>
    ),
  },
  {
    id: "international-transfers",
    title: "12. International Data Transfers",
    body: (
      <p>
        We are based in India. Our service providers may process data in other countries. Where we
        transfer personal data across borders, we take steps to make sure it stays protected in line
        with this policy.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    title: "13. Children's Privacy",
    body: (
      <p>
        Our website and products are for businesses and are not directed at children under 13 (or
        the minimum age in your country). We do not knowingly collect data from children. If you
        think a child has given us data, contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "14. Changes to This Policy",
    body: (
      <p>
        We may update this policy from time to time. The &ldquo;Last updated&rdquo; date above shows
        the latest revision. For significant changes to how we handle data in our products, we will
        notify users by email or in the product.
      </p>
    ),
  },
  {
    id: "contact",
    title: "15. Contact Us",
    body: (
      <>
        <p>For privacy questions or requests, contact us:</p>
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

const PrivacyPolicy = () => {
  const title = "Privacy Policy | Chang Groups IT Solutions";
  const description =
    "How Chang Groups IT Solutions handles data for our website, client software projects and SaaS products, including our Facebook automation tool and data deletion instructions.";

  return (
    <div className="min-h-screen bg-background">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`${SITE_URL}/privacy-policy`} />
        <meta property="og:url" content={`${SITE_URL}/privacy-policy`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
      </Head>

      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 pt-32 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-white/80">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Chang Groups IT Solutions (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This
            policy explains what data we handle across our website, the software we build for
            clients and our own products, and the choices you have.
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

export default PrivacyPolicy;
