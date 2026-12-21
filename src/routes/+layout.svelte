<script>
  import '../app.css';
  import '$lib/experience/experience.css';
  import SEO from '$lib/components/SEO.svelte';
  import { onMount } from 'svelte';

  let { children } = $props();

  onMount(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  });
</script>

<SEO />
{@render children?.()}
