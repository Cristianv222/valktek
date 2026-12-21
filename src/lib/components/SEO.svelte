<script>
  let { 
    title = "Valktek | Empresa de Software a Medida y Tecnología en Ecuador",
    description = "Desarrollo de software a medida y soporte de TI para empresas en Ecuador: correo corporativo, asesoría, compra de equipos, respaldos y alojamiento en la nube. Sistemas de gestión para talleres mecánicos (Open Motors), agropecuario (AgroTotal), restaurantes y hoteles (Aurora System) y tiendas e-commerce (VP Motos) con Facturación Electrónica SRI.",
    canonical = "https://valktek.com",
    image = "https://valktek.com/developer-workspace.jpg",
    keywords = "valktek, valktek ecuador, valktek.com, empresa de tecnologia ecuador, software a medida ecuador, sistema de talleres mecanicos ecuador, open motors, software agropecuario ecuador, agrototal, control de quintales, sistema para restaurantes ecuador, aurora system, facturacion electronica sri ecuador, tiendas virtuales ecuador, e-commerce sincronizado, valktek cloud"
  } = $props();

  // Rich Snippets JSON-LD Schemas (Google Structured Data)
  const schemaOrganization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://valktek.com/#organization",
    "name": "Valktek",
    "alternateName": ["Valktek Software", "Valktek.com", "Valktek Ecuador"],
    "url": "https://valktek.com",
    "logo": "https://valktek.com/logo.png",
    "description": "Empresa ecuatoriana de desarrollo de software a medida y alojamiento administrado en la nube.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "EC"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+593961278095",
      "contactType": "sales",
      "availableLanguage": ["Spanish"]
    }
  };

  const schemaWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://valktek.com/#website",
    "name": "Valktek",
    "alternateName": "Valktek Software",
    "url": "https://valktek.com",
    "inLanguage": "es-EC",
    "publisher": { "@id": "https://valktek.com/#organization" }
  };

  const schemaSoftwareOpenMotors = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Open Motors",
    "operatingSystem": "Web, Windows, macOS, Android, iOS",
    "applicationCategory": "BusinessApplication",
    "description": "Sistema especializado para talleres mecánicos con órdenes de trabajo (OT), gestión de técnicos y mecánicos, inventario de repuestos y Facturación Electrónica SRI.",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "USD",
      "price": "0",
      "availability": "https://schema.org/InStock"
    }
  };

  const schemaSoftwareAgroTotal = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "AgroTotal",
    "operatingSystem": "Web, Windows, Android, iOS",
    "applicationCategory": "BusinessApplication",
    "description": "Sistema para negocios agropecuarios con control especializado de quintales, sacos, insumos, punto de venta a crédito y contado y Facturación SRI.",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "USD",
      "price": "0"
    }
  };

  const schemaSoftwareAurora = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Aurora System",
    "operatingSystem": "Web, Windows, Android, iOS",
    "applicationCategory": "BusinessApplication",
    "description": "Sistema para restaurantes, comida rápida y hoteles. Mapa interactivo de mesas en vivo, cuentas separadas, comandas a cocina y facturación SRI.",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "USD",
      "price": "0"
    }
  };
</script>

<svelte:head>
  <!-- Primary Meta Tags -->
  <title>{title}</title>
  <meta name="title" content={title} />
  <meta name="description" content={description} />
  <meta name="keywords" content={keywords} />
  <meta name="author" content="Valktek" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href={canonical} />

  <!-- Geo & Regional Meta Tags (Ecuador SEO) -->
  <meta name="geo.region" content="EC" />
  <meta name="geo.placename" content="Ecuador" />
  <meta name="language" content="Spanish" />

  <!-- Open Graph / Facebook / WhatsApp -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonical} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image} />
  <meta property="og:site_name" content="Valktek Software" />
  <meta property="og:locale" content="es_EC" />

  <!-- Twitter Cards -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content={canonical} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={image} />

  <!-- Google Structured Data / JSON-LD Rich Snippets -->
  {@html `<script type="application/ld+json">${JSON.stringify(schemaOrganization)}</script>`}
  {@html `<script type="application/ld+json">${JSON.stringify(schemaWebSite)}</script>`}
  {@html `<script type="application/ld+json">${JSON.stringify(schemaSoftwareOpenMotors)}</script>`}
  {@html `<script type="application/ld+json">${JSON.stringify(schemaSoftwareAgroTotal)}</script>`}
  {@html `<script type="application/ld+json">${JSON.stringify(schemaSoftwareAurora)}</script>`}
</svelte:head>
