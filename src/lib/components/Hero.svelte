<script>
  import { ArrowRight, CheckCircle2, Server } from 'lucide-svelte';
  import { onMount } from 'svelte';
  import TechGlobe3D from '$lib/components/TechGlobe3D.svelte';

  const whatsappUrl = "https://wa.me/593961278095?text=Hola%20Valktek,%20deseo%20cotizar%20un%20software%20a%20medida%20con%20alojamiento%20administrado";

  let heroElement;

  onMount(() => {
    if (heroElement) {
      const reveals = heroElement.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
      reveals.forEach(el => el.classList.add('reveal-active'));
    }
  });

  function scrollToSection(e, targetId) {
    if (e) e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        if (window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname);
        }
      }, 500);
    }
  }
</script>

<section id="hero" bind:this={heroElement} class="relative min-h-[90vh] pt-8 pb-16 md:pt-16 md:pb-24 bg-[var(--bg-primary)] flex items-center overflow-hidden transition-colors duration-250 w-full max-w-full">
  
  <!-- High Visibility Static Image Background Layer -->
  <div class="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20 dark:opacity-40">
    <img 
      src="/developer-workspace.jpg" 
      alt="Valktek Software Architecture" 
      class="w-full h-full object-cover object-center filter brightness-105 contrast-110"
    />
    <div class="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)] via-[var(--bg-primary)]/85 to-transparent"></div>
    <div class="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-[var(--bg-primary)]/70"></div>
  </div>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      
      <!-- Left Column: Primary Copy & Actions -->
      <div class="lg:col-span-7 space-y-5 sm:space-y-7 text-left">
        
        <!-- Animated Valktek Live Status Header (Unboxed with Glow & Pulsing Symbol) -->
        <div class="flex items-center gap-2.5 text-xs sm:text-sm font-mono text-[#00F5E0] font-semibold tracking-wider uppercase">
          <div class="relative flex items-center justify-center w-5 h-5 shrink-0">
            <span class="absolute inline-flex h-full w-full rounded-full bg-[#00F5E0] opacity-40 animate-ping"></span>
            <img src="/logo-symbol.png" alt="Valktek Symbol" class="relative w-4 h-4 object-contain animate-pulse" />
          </div>
          <span class="text-[#00E5D5] font-bold drop-shadow-[0_0_12px_rgba(0,245,224,0.4)] truncate">
            DESARROLLO DE SOFTWARE & ALOJAMIENTO ADMINISTRADO
          </span>
        </div>

        <!-- Main Title -->
        <h1 class="font-title text-2xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight sm:tracking-wide leading-tight sm:leading-[1.12] uppercase text-[var(--text-primary)] break-words">
          DESARROLLO DE <br class="hidden sm:inline" />
          <span class="text-[#00BDB0] bg-gradient-to-r from-[#00BDB0] via-[#00E5D5] to-[#3B82F6] bg-clip-text text-transparent">SOFTWARE A MEDIDA</span>
        </h1>

        <!-- Subtitle Core Proposition -->
        <div class="space-y-2.5 max-w-xl">
          <h2 class="font-title text-sm sm:text-xl font-bold uppercase flex items-center gap-2 text-[#00BDB0]">
            <Server class="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span>TU SOFTWARE EN NUESTRA NUBE: CERO MANTENIMIENTO</span>
          </h2>
          <p class="text-xs sm:text-base text-[var(--text-secondary)] leading-relaxed font-normal">
            Desarrollamos tu sistema a medida y lo dejamos funcionando en nuestra infraestructura segura. Cero preocupaciones de servidores, respaldos o complejidad técnica.
          </p>
        </div>

        <!-- Unboxed Feature Indicators -->
        <div class="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1 text-xs sm:text-sm font-mono text-[var(--text-primary)]">
          <span class="flex items-center gap-2">
            <CheckCircle2 class="w-4 h-4 text-[#00BDB0] shrink-0" />
            <span class="font-medium tracking-wide">Código Personalizado</span>
          </span>
          <span class="flex items-center gap-2">
            <CheckCircle2 class="w-4 h-4 text-[#00BDB0] shrink-0" />
            <span class="font-medium tracking-wide">Cero Mantenimiento</span>
          </span>
          <span class="flex items-center gap-2">
            <CheckCircle2 class="w-4 h-4 text-[#00BDB0] shrink-0" />
            <span class="font-medium tracking-wide">Dominio Propio</span>
          </span>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <a 
            href={whatsappUrl} 
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-xl transition-all duration-200 shadow-lg shadow-[#25D366]/20 group cursor-pointer"
          >
            <svg class="w-4 h-4 mr-2 fill-current text-white" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-0.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
            </svg>
            <span>Cotizar por WhatsApp</span>
            <ArrowRight class="w-3.5 h-3.5 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>

          <a 
            href="#contacto" 
            onclick={(e) => scrollToSection(e, '#contacto')}
            class="inline-flex items-center justify-center px-5 py-3.5 text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)]/90 hover:bg-[#00BDB0]/15 rounded-xl transition-all border border-[var(--border-color)] hover:border-[#00BDB0]/40 shadow-sm backdrop-blur-md"
          >
            <span>Solicitar Propuesta Web</span>
          </a>
        </div>

      </div>

      <!-- Right Column: Clean 3D Cyber Sphere Component -->
      <div class="lg:col-span-5 flex items-center justify-center relative min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] overflow-hidden">
        <div class="w-full h-full relative z-10 flex items-center justify-center pointer-events-auto">
          <TechGlobe3D />
        </div>
      </div>

    </div>
  </div>
</section>
