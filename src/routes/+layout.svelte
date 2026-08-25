<script>
  import '../app.css';
  import Navbar from '$lib/components/Navbar.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import SEO from '$lib/components/SEO.svelte';
  import { onMount } from 'svelte';

  let { children } = $props();

  onMount(() => {
    // Force browser manual scroll restoration
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    // Force instant reset to absolute top (Hero)
    const forceScrollTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    forceScrollTop();

    // Clean any hash in address bar
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }

    // Multi-frame check to prevent layout reflow jumps
    requestAnimationFrame(forceScrollTop);
    setTimeout(forceScrollTop, 50);
    setTimeout(forceScrollTop, 250);
  });
</script>

<SEO />

<div class="min-h-screen flex flex-col justify-between bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-250 selection:bg-[#00BDB0] selection:text-slate-950">
  <Navbar />
  <main class="flex-grow overflow-x-hidden w-full max-w-full">
    {@render children?.()}
  </main>
  <Footer />
</div>
