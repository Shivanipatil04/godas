import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

export const SITE_URL = "https://godasbusinesscorporation.com";

export function SEO({ 
  title = "Solar Dryer Manufacturers in India | Godas Business Corp", 
  description = "Trusted solar dryer manufacturers in India & Maharashtra. Compare solar dryer price, installation & setup cost with Godas Business Corp. Up to 90% subsidy.",
  keywords = "Solar Tunnel Dryer Manufacturer India, Solar Tunnel Dryer Maharashtra, Polycarbonate Solar Dryer, Hybrid Solar Dryer, Electric Tray Dryer Manufacturer, Food Dehydration Equipment",
  canonicalUrl,
  ogImage = `${SITE_URL}/godas-logo-512.png`,
  noindex = false,
  schemaData = null
}) {
  const { pathname } = useLocation();
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const resolvedCanonical = canonicalUrl || `${SITE_URL}${normalizedPath}`;

  const fullTitle = title.includes("Godas") 
    ? title 
    : `${title} | Godas Business Corporation`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <link rel="canonical" href={resolvedCanonical} />
      )}
      
      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {!noindex && <meta property="og:url" content={resolvedCanonical} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Godas Business Corporation" />

      {/* JSON-LD Schema */}
      {schemaData && (
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      )}
    </Helmet>
  );
}
