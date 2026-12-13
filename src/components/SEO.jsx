import { Helmet } from 'react-helmet-async';
import { profile, contact } from '../data/portfolio';

export default function SEO({ 
  title = `${profile.name} | ${profile.role}`, 
  description = profile.lead, 
  url = "https://omkar-mane-portfolio.netlify.app", // Your live Netlify URL
  image = "/card.webp" 
}) {
  // Safely construct the absolute image URL
  const cleanUrl = url.endsWith('/') ? url.slice(0, -1) : url;
  const absoluteImageUrl = `${cleanUrl}${image}`;

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": profile.name,
    "jobTitle": profile.role,
    "description": profile.lead,
    "url": cleanUrl,
    "image": absoluteImageUrl,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": contact.location
    },
    "email": contact.email,
    "sameAs": profile.social.map(s => s.href)
  };

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={profile.name} />
      <meta name="keywords" content={profile.tech.join(', ')} />

      {/* Open Graph (Facebook / LinkedIn / WhatsApp) */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={cleanUrl} />
      <meta property="og:image" content={absoluteImageUrl} />
      <meta property="og:site_name" content={profile.name} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImageUrl} />
      <meta name="twitter:creator" content="@omkar_mane_96" />

      {/* JSON-LD Structured Data for Google Search */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
}