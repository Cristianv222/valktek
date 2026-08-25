<script>
  import { Server, ShieldCheck, Globe2, Clock } from 'lucide-svelte';
  import { onMount } from 'svelte';

  const whatsappUrl = "https://wa.me/593961278095?text=Hola%20Valktek,%20deseo%20consultar%20sobre%20el%20alojamiento%20administrado%20para%20mi%20software";

  let sectionElement;
  let carouselContainer;
  let activeIndex = $state(0);
  let isPaused = $state(false);

  const hostingHighlights = [
    {
      icon: ShieldCheck,
      title: 'CERO MANTENIMIENTO TÉCNICO',
      desc: 'Nos encargamos del 100% de los servidores, parches de seguridad y copias de seguridad automáticas.'
    },
    {
      icon: Globe2,
      title: 'DOMINIO PROPIO O SUBDOMINIO',
      desc: 'Conecta tu dominio corporativo (app.tuempresa.com) o usa un subdominio gratuito (tuempresa.valktek.com).'
    },
    {
      icon: Clock,
      title: 'PERMANENCIA MÍNIMA GARANTIZADA',
      desc: 'Planes flexibles con compromiso de 6 a 12 meses que aseguran soporte y mantenimiento técnico continuo.'
    }
  ];

  onMount(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        } else {
          entry.target.classList.remove('reveal-active');
        }
      });
    }, { threshold: 0.15 });

    if (sectionElement) {
      const reveals = sectionElement.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
      reveals.forEach(el => observer.observe(el));
    }

    // Auto advance timer every 4 seconds on mobile
    const interval = setInterval(() => {
      if (!isPaused && window.innerWidth < 768 && carouselContainer) {
        activeIndex = (activeIndex + 1) % hostingHighlights.length;
        scrollToSlide(activeIndex);
      }
    }, 4000);

    return () => clearInterval(interval);
  });

  function scrollToSlide(index) {
    activeIndex = index;
    if (carouselContainer) {
      const slideWidth = carouselContainer.clientWidth;
      carouselContainer.scrollTo({ left: index * slideWidth, behavior: 'smooth' });
    }
  }

  function handleScroll() {
    if (carouselContainer && window.innerWidth < 768) {
      const slideWidth = carouselContainer.clientWidth;
      if (slideWidth > 0) {
        activeIndex = Math.round(carouselContainer.scrollLeft / slideWidth);
      }
    }
  }
</script>

<section id="alojamiento" bind:this={sectionElement} class="py-12 md:py-20 relative bg-[var(--bg-primary)] transition-colors duration-250">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div class="space-y-8 reveal-up">
      
      <!-- Left Aligned Header -->
      <div class="text-left max-w-3xl space-y-2">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00BDB0]/15 text-[#00BDB0] font-mono text-xs font-semibold">
          <Server class="w-3.5 h-3.5" />
          <span>ALOJAMIENTO & MANTENIMIENTO INTEGRADO</span>
        </div>

        <h2 class="font-title text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-wide text-[var(--text-primary)]">
          TU SOFTWARE EN NUESTRA NUBE: <br />
          <span class="text-[#00BDB0]">CERO MANTENIMIENTO</span>
        </h2>

        <p class="text-xs sm:text-base text-[var(--text-secondary)]">
          Alojamos y mantenemos el software que desarrollamos para tu empresa. Olvídate de la complejidad técnica.
        </p>
      </div>

      <!-- Carousel Container: Exactly 100% Width per Slide on Mobile (No Text Truncation or Clipping) -->
      <div 
        bind:this={carouselContainer}
        onscroll={handleScroll}
        onmouseenter={() => isPaused = true}
        onmouseleave={() => isPaused = false}
        ontouchstart={() => isPaused = true}
        ontouchend={() => isPaused = false}
        class="flex sm:grid flex-nowrap sm:grid-cols-3 overflow-x-auto snap-x snap-mandatory gap-4 pb-3 sm:pb-0 scrollbar-none w-full"
      >
        {#each hostingHighlights as h, idx}
          {@const CardIcon = h.icon}
          <div class="w-full min-w-full sm:min-w-0 snap-start p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] space-y-3 text-left flex flex-col justify-between shrink-0 sm:shrink transition-all duration-300">
            <div class="space-y-3">
              <div class="w-10 h-10 rounded-xl bg-[#00BDB0]/15 text-[#00BDB0] flex items-center justify-center">
                <CardIcon class="w-5 h-5" />
              </div>
              <h3 class="font-title text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--text-primary)] leading-snug">{h.title}</h3>
              <p class="text-xs text-[var(--text-secondary)] leading-relaxed">{h.desc}</p>
            </div>
          </div>
        {/each}
      </div>

      <!-- Mobile Dots Indicator -->
      <div class="flex sm:hidden items-center justify-center gap-2 pt-1">
        {#each hostingHighlights as _, idx}
          <button 
            onclick={() => scrollToSlide(idx)}
            type="button"
            aria-label="Ir a diapositiva {idx + 1}"
            class="h-2 rounded-full transition-all cursor-pointer {activeIndex === idx ? 'w-6 bg-[#00BDB0]' : 'w-2 bg-[var(--border-color)]'}"
          ></button>
        {/each}
      </div>

      <!-- Direct Official WhatsApp Action Banner -->
      <div class="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--border-color)]">
        <div class="text-xs text-[var(--text-secondary)] font-mono text-center sm:text-left">
          ✔ Incluido en todos los desarrollos a medida de Valktek.
        </div>
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase shadow-md"
        >
          <svg class="w-4 h-4 mr-2.5 fill-current text-white" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-0.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
          <span>Consultar Alojamiento por WhatsApp</span>
        </a>
      </div>

    </div>

  </div>
</section>
