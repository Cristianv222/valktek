<script>
  import Hero from '$lib/components/Hero.svelte';
  import Contact from '$lib/components/Contact.svelte';
  import ProductShowcase from '$lib/components/ProductShowcase.svelte';
  import Services from '$lib/components/Services.svelte';
  import CloudHosting from '$lib/components/CloudHosting.svelte';
  import Portfolio from '$lib/components/Portfolio.svelte';
  import FloatingWhatsApp from '$lib/components/FloatingWhatsApp.svelte';
</script>

<!-- Section Order: Hero -> Contact ("HABLEMOS DE TU PRÓXIMO PROYECTO") -> ProductShowcase -> Services -> CloudHosting -> Portfolio -->
<Hero />
<Contact />
<ProductShowcase />
<Services />
<CloudHosting />
<Portfolio />

<!-- Permanent Floating WhatsApp Action Button -->
<FloatingWhatsApp />
