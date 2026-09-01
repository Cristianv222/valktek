<script>
  import { Server, ShieldCheck, Globe2, Clock, Activity, Cpu, Lock } from 'lucide-svelte';
  import { onMount } from 'svelte';
  import { animate, stagger } from 'animejs';

  const whatsappUrl = "https://wa.me/593961278095?text=Hola%20Valktek,%20deseo%20consultar%20sobre%20el%20alojamiento%20administrado%20para%20mi%20software";

  let sectionElement;
  let carouselContainer;
  let activeIndex = $state(0);
  let isPaused = $state(false);

  // Counter states
  let uptimeVal = $state(0);
  let latencyVal = $state(0);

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
    let hasAnimated = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');

          if (!hasAnimated && sectionElement) {
            hasAnimated = true;
            try {
              // Anime.js Stagger for cards
              animate(sectionElement.querySelectorAll('.hosting-card-item'), {
                translateY: [35, 0],
                opacity: [0, 1],
                delay: stagger(130),
                duration: 750,
                easing: 'outCubic'
              });

              // Counter interpolation
              let uptimeObj = { val: 0 };
              animate(uptimeObj, {
                val: 99.9,
                duration: 1800,
                easing: 'outQuad',
                onUpdate: () => { uptimeVal = parseFloat(uptimeObj.val.toFixed(1)); }
              });

              let latencyObj = { val: 0 };
              animate(latencyObj, {
                val: 45,
                duration: 1500,
                easing: 'outQuad',
                onUpdate: () => { latencyVal = Math.round(latencyObj.val); }
              });
            } catch (err) {}
          }
        } else {
          entry.target.classList.remove('reveal-active');
        }
      });
    }, { threshold: 0.15 });

    if (sectionElement) {
      const reveals = sectionElement.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
      reveals.forEach(el => observer.observe(el));
    }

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
      
      <!-- Left Aligned Header (Unboxed) -->
      <div class="text-left max-w-3xl space-y-2.5">
        <div class="flex items-center gap-2 text-[#00BDB0] font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider">
          <Server class="w-4 h-4 text-[#00BDB0] animate-pulse shrink-0" />
          <span class="text-[#00E5D5] font-bold drop-shadow-[0_0_10px_rgba(0,245,224,0.3)]">ALOJAMIENTO & MANTENIMIENTO INTEGRADO</span>
        </div>

        <h2 class="font-title text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-wide text-[var(--text-primary)]">
          TU SOFTWARE EN NUESTRA NUBE: <br />
          <span class="text-[#00BDB0]">CERO MANTENIMIENTO</span>
        </h2>

        <p class="text-xs sm:text-base text-[var(--text-secondary)]">
          Alojamos y mantenemos el software que desarrollamos para tu empresa. Olvídate de la complejidad técnica.
        </p>
      </div>

      <!-- Live Animated Stats Metrics Bar (Unboxed & Free Flowing) -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3">
        <div class="space-y-1 text-center sm:text-left p-2">
          <div class="text-xs font-mono text-[var(--text-secondary)] uppercase flex items-center gap-1.5 justify-center sm:justify-start">
            <Activity class="w-3.5 h-3.5 text-[#00BDB0]" />
            <span>Disponibilidad</span>
          </div>
          <div class="font-title text-2xl sm:text-3xl font-extrabold text-[#00BDB0]">{uptimeVal}%</div>
        </div>

        <div class="space-y-1 text-center sm:text-left p-2">
          <div class="text-xs font-mono text-[var(--text-secondary)] uppercase flex items-center gap-1.5 justify-center sm:justify-start">
            <Cpu class="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Respuesta</span>
          </div>
          <div class="font-title text-2xl sm:text-3xl font-extrabold text-[#3B82F6]">{latencyVal}ms</div>
        </div>

        <div class="space-y-1 text-center sm:text-left p-2">
          <div class="text-xs font-mono text-[var(--text-secondary)] uppercase flex items-center gap-1.5 justify-center sm:justify-start">
            <Lock class="w-3.5 h-3.5 text-emerald-400" />
            <span>Seguridad SSL</span>
          </div>
          <div class="font-title text-2xl sm:text-3xl font-extrabold text-emerald-400">AES-256</div>
        </div>

        <div class="space-y-1 text-center sm:text-left p-2">
          <div class="text-xs font-mono text-[var(--text-secondary)] uppercase flex items-center gap-1.5 justify-center sm:justify-start">
            <Clock class="w-3.5 h-3.5 text-cyan-400" />
            <span>Monitoreo</span>
          </div>
          <div class="font-title text-2xl sm:text-3xl font-extrabold text-cyan-400">24/7/365</div>
        </div>
      </div>

      <!-- Desktop Highlights Grid / Mobile Carousel -->
      <div 
        onmouseenter={() => isPaused = true} 
        onmouseleave={() => isPaused = false}
        class="relative"
      >
        <!-- Auto Carousel Container -->
        <div 
          bind:this={carouselContainer}
          onscroll={handleScroll}
          class="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-x-visible snap-x snap-mandatory scrollbar-none pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
        >
          {#each hostingHighlights as highlight}
            {@const HighlightIcon = highlight.icon}
            <div class="hosting-card-item min-w-full md:min-w-0 snap-center flex-shrink-0 flex-1 bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[#00BDB0]/50 rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:shadow-[#00BDB0]/10 flex flex-col justify-between group">
              
              <div class="space-y-4">
                <div class="w-12 h-12 rounded-xl bg-[#00BDB0]/10 text-[#00BDB0] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#00BDB0] group-hover:text-slate-950 transition-all duration-300">
                  <HighlightIcon class="w-6 h-6" />
                </div>

                <h3 class="font-title text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[#00BDB0] transition-colors uppercase">
                  {highlight.title}
                </h3>

                <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {highlight.desc}
                </p>
              </div>

              <div class="pt-6 mt-6 border-t border-[var(--border-color)]">
                <a 
                  href={whatsappUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center text-xs font-bold text-[#00BDB0] hover:text-[#00E5D5] transition-colors"
                >
                  <span>Consultar Plan</span>
                  <span class="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>

            </div>
          {/each}
        </div>

        <!-- Mobile Carousel Dots -->
        <div class="flex justify-center items-center gap-2 mt-4 md:hidden">
          {#each hostingHighlights as _, i}
            <button 
              aria-label="Ir a diapositiva {i + 1}"
              onclick={() => scrollToSlide(i)}
              class="h-2 rounded-full transition-all duration-300 {activeIndex === i ? 'w-6 bg-[#00BDB0]' : 'w-2 bg-[var(--border-color)]'}"
            ></button>
          {/each}
        </div>
      </div>

    </div>
  </div>
</section>
