<script>
  import { Smartphone, Globe, Cpu, Database } from 'lucide-svelte';
  import { onMount } from 'svelte';
  import { animate, stagger } from 'animejs';

  const whatsappUrl = "https://wa.me/593961278095?text=Hola%20Valktek,%20necesito%20informaci%C3%B3n%20sobre%20sus%20servicios";

  let sectionElement;
  let carouselContainer;
  let activeIndex = $state(0);
  let isPaused = $state(false);

  const services = [
    {
      icon: Globe,
      title: 'SITIOS WEB & TIENDAS ONLINE E-COMMERCE',
      bullets: ['Sitios web corporativos a medida', 'Tiendas virtuales conectadas a inventario de sistema ERP', 'Interfaces ultra rápidas & catálogo en vivo']
    },
    {
      icon: Smartphone,
      title: 'APLICACIONES MÓVILES & PWA',
      bullets: ['Soporte para iOS y Android', 'Funcionamiento 100% offline', 'Notificaciones & Hardware']
    },
    {
      icon: Cpu,
      title: 'AUTOMATIZACIÓN & BOTS RPA',
      bullets: ['Eliminación de tareas manuales', 'Integración con WhatsApp/Email', 'Sincronización de inventarios']
    },
    {
      icon: Database,
      title: 'INTEGRACIÓN DE APIS & DATOS',
      bullets: ['Conexión entre CRMs y ERPs', 'Pasarelas de cobro bancarias', 'Bases de datos seguras']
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
              animate(sectionElement.querySelectorAll('.service-card-item'), {
                translateY: [40, 0],
                opacity: [0, 1],
                scale: [0.95, 1],
                delay: stagger(140),
                duration: 800,
                easing: 'outCubic'
              });
            } catch (err) {
              console.warn("Anime.js service stagger error:", err);
            }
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
      if (!isPaused && window.innerWidth < 1024 && carouselContainer) {
        activeIndex = (activeIndex + 1) % services.length;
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
    if (carouselContainer && window.innerWidth < 1024) {
      const slideWidth = carouselContainer.clientWidth;
      if (slideWidth > 0) {
        activeIndex = Math.round(carouselContainer.scrollLeft / slideWidth);
      }
    }
  }

  function handleCardMouseMove(e, cardEl) {
    if (window.innerWidth < 1024) return;
    const rect = cardEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 12;
    const rotateY = (centerX - x) / 12;

    try {
      animate(cardEl, {
        rotateX: rotateX,
        rotateY: rotateY,
        scale: 1.02,
        duration: 300,
        easing: 'outQuad'
      });
    } catch (err) {}
  }

  function handleCardMouseLeave(cardEl) {
    try {
      animate(cardEl, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 500,
        easing: 'outQuad'
      });
    } catch (err) {}
  }
</script>

<section id="servicios" bind:this={sectionElement} class="py-12 md:py-20 relative bg-[var(--bg-primary)] transition-colors duration-250">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Title -->
    <div class="text-left max-w-2xl space-y-2 reveal-left">
      <h2 class="font-title text-2xl sm:text-4xl font-extrabold uppercase tracking-wide text-[var(--text-primary)]">
        NUESTROS <span class="text-[#00BDB0]">SERVICIOS</span>
      </h2>
      <p class="text-xs sm:text-sm text-[var(--text-secondary)]">Desarrollo de software a medida, sitios web corporativos y tiendas virtuales sincronizadas.</p>
    </div>

    <!-- Auto Carousel Container (Full Width per Slide on Mobile) -->
    <div 
      bind:this={carouselContainer}
      onscroll={handleScroll}
      onmouseenter={() => isPaused = true}
      onmouseleave={() => isPaused = false}
      ontouchstart={() => isPaused = true}
      ontouchend={() => isPaused = false}
      class="mt-8 flex lg:grid flex-nowrap lg:grid-cols-4 overflow-x-auto snap-x snap-mandatory gap-4 pb-3 lg:pb-0 scrollbar-none reveal-up w-full perspective-1000"
    >
      {#each services as service, idx}
        {@const ServiceIcon = service.icon}
        <div 
          onmousemove={(e) => handleCardMouseMove(e, e.currentTarget)}
          onmouseleave={(e) => handleCardMouseLeave(e.currentTarget)}
          class="service-card-item w-full min-w-full lg:min-w-0 snap-start p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[#00BDB0]/50 shadow-md hover:shadow-xl hover:shadow-[#00BDB0]/10 flex flex-col justify-between space-y-4 transition-colors shrink-0 lg:shrink cursor-pointer"
        >
          
          <div class="space-y-3">
            <div class="w-10 h-10 rounded-xl bg-[#00BDB0]/15 flex items-center justify-center text-[#00BDB0] group-hover:scale-110 transition-transform">
              <ServiceIcon class="w-5 h-5" />
            </div>

            <h3 class="font-title text-xs sm:text-sm font-bold uppercase leading-snug tracking-wider text-[var(--text-primary)]">
              {service.title}
            </h3>

            <ul class="space-y-1.5 pt-1">
              {#each service.bullets as b}
                <li class="text-xs text-[var(--text-secondary)] flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#00BDB0] shrink-0"></span>
                  <span>{b}</span>
                </li>
              {/each}
            </ul>
          </div>

          <div class="pt-3 border-t border-[var(--border-color)]">
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              class="inline-flex items-center gap-2 text-xs font-mono text-[#00BDB0] font-bold hover:underline"
            >
              <span>Consultar por WhatsApp</span>
              <svg class="w-3.5 h-3.5 fill-current text-[#00BDB0]" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-0.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
            </a>
          </div>

        </div>
      {/each}
    </div>

    <!-- Mobile Dots Indicator -->
    <div class="flex lg:hidden items-center justify-center gap-2 pt-1">
      {#each services as _, idx}
        <button 
          onclick={() => scrollToSlide(idx)}
          type="button"
          aria-label="Ir a servicio {idx + 1}"
          class="h-2 rounded-full transition-all cursor-pointer {activeIndex === idx ? 'w-6 bg-[#00BDB0]' : 'w-2 bg-[var(--border-color)]'}"
        ></button>
      {/each}
    </div>

  </div>
</section>
