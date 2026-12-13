import { Helmet } from 'react-helmet-async';
import { profile, contact, githubUser } from '../data/portfolio'; // Adjust path as needed

export default function SEO({ 
  title = `${profile.name} | ${profile.role}`, 
  description = profile.lead, 
  url = "https://onkar-mane.com", // Replace with your actual live domain
  image = "/card.webp" 
}) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": profile.name,
    "jobTitle": profile.role,
    "description": profile.lead,
    "url": url,
    "image": `${url}${image}`,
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

      {/* Open Graph (Facebook / LinkedIn) */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${url}${image}`} />
      <meta property="og:site_name" content={profile.name} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${url}${image}`} />
      <meta name="twitter:creator" content="@omkar_mane_96" /> {/* From your social data */}

      {/* JSON-LD Structured Data for Google Search */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
}