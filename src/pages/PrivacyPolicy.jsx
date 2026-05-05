import SEO from '../components/SEO.jsx'

function Section({ title, children }) {
  return (
    <section className="mb-8">
      <h2 className="font-display font-bold text-lg text-white mb-3">{title}</h2>
      <div className="text-slate-400 space-y-3 leading-relaxed text-sm">{children}</div>
    </section>
  )
}

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy – GlassmorphismGenerator.com"
        description="Read the Privacy Policy for GlassmorphismGenerator.com. Learn how we handle data, cookies, and user information."
        canonical="https://glassmorphismgenerator.com/privacy-policy"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-display font-black text-4xl text-white mb-2">Privacy Policy</h1>
        <p className="text-slate-500 text-sm mb-10">Last updated: January 1, 2025</p>

        <div className="glass-card p-8">
          <Section title="1. Introduction">
            <p>
              Welcome to GlassmorphismGenerator.com ("we," "our," or "us"). This Privacy Policy explains how we collect, use, and protect your information when you visit our website and use our glassmorphism CSS generator tool.
            </p>
            <p>
              By using our site, you agree to the collection and use of information in accordance with this policy.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <p>
              <strong className="text-slate-200">Usage Data:</strong> We may automatically collect certain information when you visit our site, including your IP address, browser type, pages visited, and time spent on pages. This is collected via standard web analytics (e.g., Google Analytics).
            </p>
            <p>
              <strong className="text-slate-200">Contact Information:</strong> If you submit our contact form, we collect the name, email address, subject, and message you provide to respond to your inquiry.
            </p>
            <p>
              <strong className="text-slate-200">No Account Data:</strong> Our tool does not require registration or login. We do not store any CSS configurations you generate.
            </p>
          </Section>

          <Section title="3. How We Use Information">
            <p>We use the collected data to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Operate and improve the website and tool</li>
              <li>Analyze usage patterns to enhance user experience</li>
              <li>Respond to contact form submissions</li>
              <li>Display relevant advertisements via Google AdSense</li>
            </ul>
          </Section>

          <Section title="4. Cookies">
            <p>
              We use cookies for analytics and advertising purposes. Google Analytics uses cookies to track visits, and Google AdSense uses cookies to serve personalized advertisements. You can opt out of Google's advertising cookies at <a href="https://adssettings.google.com" className="text-cyan-400 hover:underline" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>.
            </p>
          </Section>

          <Section title="5. Third-Party Services">
            <p>
              We may use third-party services including Google Analytics, Google AdSense, and form processors (Formspree or Web3Forms). These services have their own privacy policies, and we encourage you to review them.
            </p>
          </Section>

          <Section title="6. Data Security">
            <p>
              We take reasonable measures to protect your information. However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.
            </p>
          </Section>

          <Section title="7. Children's Privacy">
            <p>
              Our site is not directed at children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal data, please contact us.
            </p>
          </Section>

          <Section title="8. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with a new "Last Updated" date.
            </p>
          </Section>

          <Section title="9. Contact">
            <p>
              If you have any questions about this Privacy Policy, please use our <a href="/contact" className="text-cyan-400 hover:underline">Contact page</a>.
            </p>
          </Section>
        </div>
      </div>
    </>
  )
}
