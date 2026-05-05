import SEO from '../components/SEO.jsx'

function Section({ title, children }) {
  return (
    <section className="mb-8">
      <h2 className="font-display font-bold text-lg text-white mb-3">{title}</h2>
      <div className="text-slate-400 space-y-3 leading-relaxed text-sm">{children}</div>
    </section>
  )
}

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms and Conditions – GlassmorphismGenerator.com"
        description="Read the Terms and Conditions for GlassmorphismGenerator.com. Understand your rights and responsibilities when using our free CSS generator tool."
        canonical="https://glassmorphismgenerator.com/terms-and-conditions"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-display font-black text-4xl text-white mb-2">Terms & Conditions</h1>
        <p className="text-slate-500 text-sm mb-10">Last updated: January 1, 2025</p>

        <div className="glass-card p-8">
          <Section title="1. Acceptance of Terms">
            <p>
              By accessing and using GlassmorphismGenerator.com, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website.
            </p>
          </Section>

          <Section title="2. Use of the Service">
            <p>
              GlassmorphismGenerator.com provides a free online tool for generating glassmorphism CSS code. You may use the generated code freely in personal and commercial projects without attribution requirements.
            </p>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Use the site for any unlawful purpose</li>
              <li>Attempt to interfere with the proper working of the website</li>
              <li>Use automated scripts to scrape or overload the service</li>
              <li>Reproduce or redistribute site content without permission</li>
            </ul>
          </Section>

          <Section title="3. Intellectual Property">
            <p>
              The website design, branding, logo, and written content of GlassmorphismGenerator.com are protected by copyright. The generated CSS code output is free to use in your projects without restriction.
            </p>
          </Section>

          <Section title="4. Disclaimer of Warranties">
            <p>
              The service is provided "as is" without warranties of any kind, either express or implied. We do not warrant that the service will be uninterrupted, error-free, or that the results obtained will be accurate or reliable.
            </p>
          </Section>

          <Section title="5. Limitation of Liability">
            <p>
              To the fullest extent permitted by law, GlassmorphismGenerator.com shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of, or inability to use, the service.
            </p>
          </Section>

          <Section title="6. Third-Party Links">
            <p>
              Our site may contain links to third-party websites. We are not responsible for the content or privacy practices of those sites.
            </p>
          </Section>

          <Section title="7. Advertising">
            <p>
              We display third-party advertisements (e.g., Google AdSense) on our site. We are not responsible for the content of these advertisements or the products/services they promote.
            </p>
          </Section>

          <Section title="8. Changes to Terms">
            <p>
              We reserve the right to modify these Terms at any time. Changes will be effective upon posting to the site. Your continued use of the site after changes constitutes your acceptance of the new Terms.
            </p>
          </Section>

          <Section title="9. Governing Law">
            <p>
              These Terms shall be governed by and construed in accordance with applicable laws. Any disputes shall be resolved in the appropriate courts of jurisdiction.
            </p>
          </Section>

          <Section title="10. Contact">
            <p>
              For questions about these Terms, please visit our <a href="/contact" className="text-cyan-400 hover:underline">Contact page</a>.
            </p>
          </Section>
        </div>
      </div>
    </>
  )
}
