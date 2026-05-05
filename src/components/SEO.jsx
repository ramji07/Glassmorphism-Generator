import { Helmet } from 'react-helmet-async'

/**
 * SEO component for per-page meta management.
 * @param {object} props
 * @param {string} props.title - Page title
 * @param {string} props.description - Meta description
 * @param {string} [props.canonical] - Canonical URL
 * @param {string} [props.image] - OG image URL
 * @param {string} [props.type] - OG type (default: 'website')
 */
export default function SEO({
  title = 'Glassmorphism Generator – Free CSS Glass Effect Tool',
  description = 'Free online Glassmorphism CSS Generator. Create beautiful glass morphism UI effects with live preview. Copy ready-to-use CSS code instantly.',
  canonical = 'https://glassmorphismgenerator.com/',
  image = 'https://glassmorphismgenerator.com/og-image.png',
  type = 'website',
}) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}
