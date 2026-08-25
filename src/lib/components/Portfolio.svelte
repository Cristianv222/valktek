<script>
  import { X, Zap, ExternalLink } from 'lucide-svelte';
  import { onMount } from 'svelte';

  let activeModalProject = $state(null);
  let activeAuroraImageModal = $state('mesas');
  let activeAgroImageModal = $state('quintales');
  let activeVpMotosImageModal = $state('tienda');

  let sectionElement;
  let carouselContainer;
  let activeIndex = $state(0);
  let isPaused = $state(false);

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

    const interval = setInterval(() => {
      if (!isPaused && window.innerWidth < 768 && carouselContainer) {
        activeIndex = (activeIndex + 1) % projects.length;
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

  const vpMotosScreenshotsModal = [
    { id: 'tienda', title: 'Tienda Online (+3,871 productos)', img: '/vpmotos-tienda.png' },
    { id: 'hero', title: 'Sitio Web Corporativo', img: '/vpmotos-hero.png' }
  ];

  const auroraScreenshotsModal = [
    { id: 'mesas', title: 'Mapa de Mesas', img: '/aurora-mesas.png' },
    { id: 'pagos', title: 'Cuentas Separadas', img: '/aurora-pagos.png' },
    { id: 'pos', title: 'Punto de Venta POS', img: '/aurora-pos.png' }
  ];

  const agroScreenshotsModal = [
    { id: 'quintales', title: 'Manejo de Quintales', img: '/agro-quintales.png' },
    { id: 'pos', title: 'Punto de Venta POS', img: '/agro-pos.png' },
    { id: 'sri', title: 'Facturación Electrónica SRI', img: '/agro-sri.png' },
    { id: 'dashboard', title: 'Dashboard & Gráficos', img: '/agro-dashboard.png' }
  ];

  const projects = [
    {
      id: 'openmotors',
      title: 'Open Motors',
      tag: 'Talleres Mecánicos',
      metric: 'Gestión de Técnicos & SRI',
      summary: 'Gestión de órdenes de trabajo (OT), módulo de asignación y comisiones para Gestión de Técnicos & Mecánicos, repuestos y Facturación SRI.',
      demoUrl: 'https://demo-taller.valktek.com/',
      hasScreenshots: false
    },
    {
      id: 'vpmotos',
      title: 'VP Motos E-Commerce',
      tag: 'Sitio Web & Tienda Online',
      metric: '+3,870 Repuestos en Tiempo Real',
      summary: 'Sitio web corporativo a medida y tienda virtual e-commerce conectada directamente al inventario del sistema ERP en tiempo real.',
      demoUrl: null,
      hasScreenshots: true
    },
    {
      id: 'agro',
      title: 'AgroTotal',
      tag: 'Agropecuario',
      metric: 'Quintales & Facturación SRI',
      summary: 'Punto de venta e inventario agrícola con manejo de quintales, sacos, insumos, facturación SRI y pagos al contado/crédito.',
      demoUrl: null,
      hasScreenshots: true
    },
    {
      id: 'aurora',
      title: 'Aurora System',
      tag: 'Restaurantes, Fast Food & Hoteles',
      metric: 'Mesas, Cuentas Separadas & Hoteles',
      summary: 'Mapa interactivo de mesas en vivo, comandas a cocina, cuentas separadas, pagos parciales, módulo de hoteles (habitaciones/reservas) y SRI.',
      demoUrl: null,
      hasScreenshots: true
    }
  ];

  function openModal(project) {
    activeModalProject = project;
    activeAuroraImageModal = 'mesas';
    activeAgroImageModal = 'quintales';
    activeVpMotosImageModal = 'tienda';
  }

  function closeModal() {
    activeModalProject = null;
  }

  const whatsappUrl = "https://wa.me/593961278095?text=Hola%20Valktek,%20deseo%20consultar%20sobre%20un%20sitio%20web%20o%20sistema%20con%20Facturaci%C3%B3n%20Electr%C3%B3nica%20SRI";
</script>

<section id="portafolio" bind:this={sectionElement} class="py-12 md:py-20 relative bg-[var(--bg-primary)] transition-colors duration-250">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Header -->
    <div class="text-left max-w-2xl space-y-2 reveal-left">
      <h2 class="font-title text-2xl sm:text-4xl font-extrabold uppercase tracking-wide text-[var(--text-primary)]">
        SISTEMAS & <span class="text-[#00BDB0]">WEB DESARROLLADOS</span>
      </h2>
      <p class="text-xs sm:text-sm text-[var(--text-secondary)] font-mono">Toca cualquier proyecto para probar su demo o ver capturas reales</p>
    </div>

    <!-- Auto Carousel Container -->
    <div 
      bind:this={carouselContainer}
      onscroll={handleScroll}
      onmouseenter={() => isPaused = true}
      onmouseleave={() => isPaused = false}
      ontouchstart={() => isPaused = true}
      ontouchend={() => isPaused = false}
      class="mt-8 flex sm:grid flex-nowrap sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto snap-x snap-mandatory gap-4 pb-3 sm:pb-0 scrollbar-none reveal-up w-full"
    >
      {#each projects as p, idx}
        <button 
          onclick={() => openModal(p)}
          type="button"
          class="w-full min-w-full sm:min-w-0 snap-start p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] hover:bg-[#00BDB0]/15 text-left transition-all cursor-pointer group flex flex-col justify-between space-y-3 shrink-0 sm:shrink"
        >
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-1 rounded-lg bg-[#00BDB0]/15 text-[#00BDB0] font-mono text-[11px] font-bold">
              {p.tag}
            </span>
            <Zap class="w-4 h-4 text-[#00BDB0]" />
          </div>

          <div class="font-title text-sm font-bold text-[var(--text-primary)] group-hover:text-[#00BDB0] transition-colors uppercase pt-1">
            {p.title}
          </div>

          <div class="text-xs font-mono text-[var(--text-secondary)]">
            {p.metric}
          </div>
        </button>
      {/each}
    </div>

    <!-- Mobile Dots Indicator -->
    <div class="flex sm:hidden items-center justify-center gap-2 pt-1">
      {#each projects as _, idx}
        <button 
          onclick={() => scrollToSlide(idx)}
          type="button"
          aria-label="Ir a proyecto {idx + 1}"
          class="h-2 rounded-full transition-all cursor-pointer {activeIndex === idx ? 'w-6 bg-[#00BDB0]' : 'w-2 bg-[var(--border-color)]'}"
        ></button>
      {/each}
    </div>

  </div>

  <!-- Detail Modal -->
  {#if activeModalProject}
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div class="glass-card max-w-2xl w-full rounded-3xl p-6 sm:p-8 bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-5 relative shadow-2xl max-h-[90vh] overflow-y-auto">
        
        <button 
          onclick={closeModal} 
          type="button" 
          aria-label="Cerrar modal"
          class="absolute top-4 right-4 p-2 rounded-xl text-[var(--text-secondary)] hover:text-[#00BDB0] bg-[var(--bg-surface)] cursor-pointer"
        >
          <X class="w-5 h-5" />
        </button>

        <div class="space-y-1">
          <span class="px-2.5 py-0.5 rounded-md bg-[#00BDB0]/20 text-[#00BDB0] font-mono text-xs font-bold">
            {activeModalProject.tag}
          </span>
          <h3 class="font-title text-xl font-bold text-[var(--text-primary)] uppercase pt-1">{activeModalProject.title}</h3>
        </div>

        <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{activeModalProject.summary}</p>

        <!-- VP Motos Screenshots inside Modal -->
        {#if activeModalProject.id === 'vpmotos'}
          <div class="space-y-3 pt-2 border-t border-[var(--border-color)]">
            <div class="text-xs font-title font-bold text-[var(--text-primary)] uppercase">Capturas Reales de VP Motos E-Commerce:</div>
            
            <div class="flex flex-wrap gap-2">
              {#each vpMotosScreenshotsModal as shot}
                <button
                  onclick={() => activeVpMotosImageModal = shot.id}
                  type="button"
                  class="px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer {activeVpMotosImageModal === shot.id ? 'bg-[#00BDB0] text-slate-950 font-bold' : 'bg-[var(--bg-surface)] text-[var(--text-secondary)]'}"
                >
                  {shot.title}
                </button>
              {/each}
            </div>

            <div class="rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-color)]">
              <img 
                src={vpMotosScreenshotsModal.find(s => s.id === activeVpMotosImageModal)?.img} 
                alt="VP Motos Screenshot" 
                class="w-full h-auto max-h-[350px] object-contain rounded-2xl"
              />
            </div>
          </div>
        {/if}

        <!-- Agro Screenshots inside Modal -->
        {#if activeModalProject.id === 'agro'}
          <div class="space-y-3 pt-2 border-t border-[var(--border-color)]">
            <div class="text-xs font-title font-bold text-[var(--text-primary)] uppercase">Capturas Reales de AgroTotal:</div>
            
            <div class="flex flex-wrap gap-2">
              {#each agroScreenshotsModal as shot}
                <button
                  onclick={() => activeAgroImageModal = shot.id}
                  type="button"
                  class="px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer {activeAgroImageModal === shot.id ? 'bg-[#00BDB0] text-slate-950 font-bold' : 'bg-[var(--bg-surface)] text-[var(--text-secondary)]'}"
                >
                  {shot.title}
                </button>
              {/each}
            </div>

            <div class="rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-color)]">
              <img 
                src={agroScreenshotsModal.find(s => s.id === activeAgroImageModal)?.img} 
                alt="AgroTotal Screenshot" 
                class="w-full h-auto max-h-[350px] object-contain rounded-2xl"
              />
            </div>
          </div>
        {/if}

        <!-- Aurora Screenshots inside Modal -->
        {#if activeModalProject.id === 'aurora'}
          <div class="space-y-3 pt-2 border-t border-[var(--border-color)]">
            <div class="text-xs font-title font-bold text-[var(--text-primary)] uppercase">Capturas Reales de Aurora System:</div>
            
            <div class="flex flex-wrap gap-2">
              {#each auroraScreenshotsModal as shot}
                <button
                  onclick={() => activeAuroraImageModal = shot.id}
                  type="button"
                  class="px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer {activeAuroraImageModal === shot.id ? 'bg-[#00BDB0] text-slate-950 font-bold' : 'bg-[var(--bg-surface)] text-[var(--text-secondary)]'}"
                >
                  {shot.title}
                </button>
              {/each}
            </div>

            <div class="rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-color)]">
              <img 
                src={auroraScreenshotsModal.find(s => s.id === activeAuroraImageModal)?.img} 
                alt="Aurora System Screenshot" 
                class="w-full h-auto max-h-[350px] object-contain rounded-2xl"
              />
            </div>
          </div>
        {/if}

        <div class="p-4 rounded-xl bg-[var(--bg-surface)] text-center">
          <div class="text-[10px] font-mono text-[var(--text-secondary)] uppercase">Característica Clave</div>
          <div class="font-title text-base font-bold text-[#00BDB0] mt-0.5">{activeModalProject.metric}</div>
        </div>

        {#if activeModalProject.demoUrl}
          <div class="pt-1 flex justify-start">
            <a 
              href={activeModalProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#00BDB0] text-slate-950 font-bold text-xs uppercase shadow-md cursor-pointer"
            >
              <span>Abrir Demo de Open Motors en Vivo</span>
              <ExternalLink class="w-4 h-4 ml-2" />
            </a>
          </div>
        {/if}

        <div class="pt-2 flex justify-start">
          <a 
            href="{whatsappUrl}%20({activeModalProject.title})" 
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase"
          >
            <svg class="w-4 h-4 mr-2 fill-current text-white" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.893 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-0.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
            </svg>
            <span>Consultar por WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  {/if}
</section>
