<script>
  import { Utensils, Wrench, Sprout, ExternalLink, CheckCircle2, FileCode2, CreditCard, LayoutGrid, Scale, FileSpreadsheet, BarChart3, ShoppingCart, ShoppingBag, Users } from 'lucide-svelte';
  import { onMount } from 'svelte';

  let activeTab = $state('openmotors');
  let activeAuroraImage = $state('mesas');
  let activeAgroImage = $state('quintales');
  let activeVpMotosImage = $state('tienda');

  const whatsappUrl = "https://wa.me/593961278095?text=Hola%20Valktek,%20deseo%20informaci%C3%B3n%20sobre%20sus%20sistemas%20y%20desarrollo%20web";

  let sectionElement;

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
  });

  const vpMotosScreenshots = [
    {
      id: 'tienda',
      title: 'Tienda Online (+3,871 Repuestos en Vivo)',
      icon: ShoppingBag,
      img: '/vpmotos-tienda.png',
      desc: 'Catálogo virtual e-commerce sincronizado en tiempo real con el stock de inventario del sistema ERP.'
    },
    {
      id: 'hero',
      title: 'Sitio Web Corporativo A Medida',
      icon: LayoutGrid,
      img: '/vpmotos-hero.png',
      desc: 'Diseño web corporativo de alto rendimiento con instalador de PWA para dispositivos móviles.'
    }
  ];

  const auroraScreenshots = [
    {
      id: 'mesas',
      title: 'Mapa de Mesas en Vivo',
      icon: LayoutGrid,
      img: '/aurora-mesas.png',
      desc: 'Control visual en tiempo real de mesas disponibles, ocupadas, barra y pedidos a domicilio.'
    },
    {
      id: 'pagos',
      title: 'Cuentas Separadas & Pagos Parciales',
      icon: CreditCard,
      img: '/aurora-pagos.png',
      desc: 'Cobro interactivo por comensal, división instantánea de cuentas y pagos parciales.'
    },
    {
      id: 'pos',
      title: 'Punto de Venta POS & Menú',
      icon: Utensils,
      img: '/aurora-pos.png',
      desc: 'Catálogo de menú táctil rápido por categorías y comanderas electrónicas directo a cocina.'
    }
  ];

  const agroScreenshots = [
    {
      id: 'quintales',
      title: 'Manejo de Quintales & Insumos',
      icon: Scale,
      img: '/agro-quintales.png',
      desc: 'Inventario especializado por quintales, sacos y libras para abonos, agroquímicos y balanceados.'
    },
    {
      id: 'pos',
      title: 'Punto de Venta POS & Cobro',
      icon: ShoppingCart,
      img: '/agro-pos.png',
      desc: 'Punto de venta directo con selección de tipo de venta (contado/crédito) y facturación SRI inmediata.'
    },
    {
      id: 'sri',
      title: 'Facturación Electrónica SRI',
      icon: FileSpreadsheet,
      img: '/agro-sri.png',
      desc: 'Centro de mando conectado al SRI en producción con emisión y autorización automática de RIDE/XML.'
    },
    {
      id: 'dashboard',
      title: 'Dashboard & Gráficos',
      icon: BarChart3,
      img: '/agro-dashboard.png',
      desc: 'Panel de control con métricas en vivo, tendencia de ventas de la semana y productos más vendidos.'
    }
  ];

  const systems = [
    {
      id: 'openmotors',
      name: 'Open Motors',
      badge: 'DEMO EN VIVO DISPONIBLE',
      icon: Wrench,
      title: 'OPEN MOTORS - TALLERES & GESTIÓN DE TÉCNICOS',
      description: 'Gestión de órdenes de trabajo (OT), repuestos, módulo especializado de Gestión de Técnicos & Mecánicos, seguimiento de vehículos y Facturación SRI.',
      tags: ['Órdenes de Trabajo (OT)', 'Gestión de Técnicos & Mecánicos', 'Control de Repuestos', 'Facturación Electrónica SRI'],
      demoUrl: 'https://demo-taller.valktek.com/',
      logo: '/open-motors-logo.png'
    },
    {
      id: 'vpmotos',
      name: 'VP Motos Web',
      badge: 'SITIO WEB & TIENDA E-COMMERCE',
      icon: ShoppingBag,
      title: 'VP MOTOS - SITIO WEB & E-COMMERCE EN TIEMPO REAL',
      description: 'Sitio web corporativo a medida y tienda virtual e-commerce conectada en tiempo real al inventario del sistema ERP (+3,870 repuestos sincronizados).',
      tags: ['Tienda Virtual E-Commerce', 'Sincronización de Inventario ERP', 'Sitio Web A Medida', 'Consola PWA Móvil'],
      demoUrl: null,
      logo: null
    },
    {
      id: 'agro',
      name: 'AgroTotal',
      badge: 'QUINTALES, POS & SRI',
      icon: Sprout,
      title: 'AGROTOTAL - POS AGROPECUARIO & QUINTALES',
      description: 'Punto de venta e inventario agrícola con manejo de quintales, sacos, insumos, crédito/contado y Facturación Electrónica SRI.',
      tags: ['Manejo de Quintales', 'POS Crédito / Contado', 'Facturación Electrónica SRI'],
      demoUrl: null,
      logo: null
    },
    {
      id: 'aurora',
      name: 'Aurora System',
      badge: 'RESTAURANTES, FAST FOOD & HOTELES',
      icon: Utensils,
      title: 'AURORA SYSTEM - RESTAURANTES, FAST FOOD & HOTELES',
      description: 'Mapa de mesas interactivo, cuentas separadas, pagos parciales, comandas a cocina, gestión hotelera (habitaciones/reservas) y Facturación SRI.',
      tags: ['Mapa de Mesas & Cuentas Separadas', 'Módulo de Hoteles & Habitaciones', 'Facturación Electrónica SRI'],
      demoUrl: null,
      logo: null
    }
  ];

  let currentSystem = $derived(systems.find(s => s.id === activeTab) || systems[0]);
  let currentAuroraImg = $derived(auroraScreenshots.find(img => img.id === activeAuroraImage) || auroraScreenshots[0]);
  let currentAgroImg = $derived(agroScreenshots.find(img => img.id === activeAgroImage) || agroScreenshots[0]);
  let currentVpMotosImg = $derived(vpMotosScreenshots.find(img => img.id === activeVpMotosImage) || vpMotosScreenshots[0]);
</script>

<section id="producto-estrella" bind:this={sectionElement} class="py-12 md:py-20 relative bg-[var(--bg-primary)] transition-colors duration-250">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Left Aligned Header -->
    <div class="text-left max-w-3xl space-y-3 reveal-left">
      <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00BDB0]/15 text-xs font-mono text-[var(--valk-cyan-text)] font-semibold">
        <FileCode2 class="w-3.5 h-3.5" />
        <span>SISTEMAS OFICIALES & SITIOS WEB CON CAPTURAS</span>
      </div>

      <h2 class="font-title text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-wide text-[var(--text-primary)]">
        SISTEMAS & WEB <span class="text-[#00BDB0]">VALKTEK</span>
      </h2>

      <p class="text-sm sm:text-base text-[var(--text-secondary)]">
        Plataformas y sitios web desarrollados por Valktek con Facturación SRI e inventarios sincronizados.
      </p>
    </div>

    <!-- System & Web Tabs -->
    <div class="mt-8 flex flex-wrap gap-3 reveal-up">
      {#each systems as sys, idx}
        {@const SysIcon = sys.icon}
        <button
          onclick={() => activeTab = sys.id}
          type="button"
          class="flex items-center gap-2.5 px-4.5 py-3 rounded-xl font-mono text-xs transition-all cursor-pointer border-none {activeTab === sys.id ? 'bg-[#00BDB0] text-slate-950 font-bold shadow-md' : 'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[#00BDB0]/15'}"
        >
          <span class="w-5 h-5 rounded-full bg-slate-800 dark:bg-slate-800 text-[#00BDB0] flex items-center justify-center text-[11px] font-bold">
            {idx + 1}
          </span>
          <SysIcon class="w-4 h-4 {activeTab === sys.id ? 'text-slate-950' : 'text-[#00BDB0]'}" />
          <span>{sys.name}</span>
        </button>
      {/each}
    </div>

    <!-- Active System / Web Content -->
    <div class="mt-8 space-y-7 reveal-up">
      
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[var(--border-color)] pb-5">
        <div class="flex items-center gap-4">
          {#if currentSystem.logo}
            <img src={currentSystem.logo} alt="Open Motors Logo" class="h-12 w-auto object-contain" />
          {/if}
          <div>
            <span class="text-xs font-mono text-[#00BDB0] uppercase tracking-wider font-bold">{currentSystem.badge}</span>
            <h3 class="font-title text-2xl sm:text-3xl font-bold uppercase mt-1 text-[var(--text-primary)]">{currentSystem.title}</h3>
          </div>
        </div>
        <span class="px-3.5 py-1.5 rounded-xl bg-[#25D366]/20 text-[#25D366] font-mono text-xs font-bold shrink-0">
          Valktek Software & Web
        </span>
      </div>

      <p class="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed max-w-4xl">
        {currentSystem.description}
      </p>

      <!-- Minimal Flat Feature List -->
      <div class="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
        {#each currentSystem.tags as tag}
          <div class="text-xs font-mono text-[var(--text-primary)] flex items-center gap-2">
            <CheckCircle2 class="w-4 h-4 text-[#00BDB0] shrink-0" />
            <span>{tag}</span>
          </div>
        {/each}
      </div>

      <!-- Open Motors Live Demo Action Button -->
      {#if activeTab === 'openmotors'}
        <div class="pt-3 flex flex-wrap items-center gap-4">
          <a 
            href={currentSystem.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#00BDB0] hover:bg-[#00D8C9] text-slate-950 font-bold text-xs uppercase shadow-md transition-all cursor-pointer"
          >
            <span>Probar Demo de Open Motors en Vivo</span>
            <ExternalLink class="w-4 h-4 ml-2" />
          </a>
        </div>
      {/if}

      <!-- VP Motos Real Screenshots Showcase -->
      {#if activeTab === 'vpmotos'}
        <div class="pt-4 space-y-4">
          <span class="text-xs font-title font-bold uppercase tracking-wider text-[#00BDB0]">Capturas Reales de VP Motos E-Commerce & Sitio Web:</span>

          <div class="flex flex-wrap gap-2">
            {#each vpMotosScreenshots as shot}
              {@const ShotIcon = shot.icon}
              <button
                onclick={() => activeVpMotosImage = shot.id}
                type="button"
                class="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono transition-all cursor-pointer {activeVpMotosImage === shot.id ? 'bg-[#00BDB0] text-slate-950 font-bold' : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[#00BDB0]'}"
              >
                <ShotIcon class="w-3.5 h-3.5" />
                <span>{shot.title}</span>
              </button>
            {/each}
          </div>

          <div class="space-y-2">
            <div class="relative w-full rounded-2xl overflow-hidden shadow-xl border border-[var(--border-color)]">
              <img 
                src={currentVpMotosImg.img} 
                alt={currentVpMotosImg.title}
                class="w-full h-auto max-h-[550px] object-contain object-top rounded-2xl"
              />
            </div>
            <p class="text-xs font-mono text-[var(--text-secondary)] text-center">{currentVpMotosImg.desc}</p>
          </div>
        </div>
      {/if}

      <!-- Real Screenshots Showcase for AgroTotal -->
      {#if activeTab === 'agro'}
        <div class="pt-4 space-y-4">
          <span class="text-xs font-title font-bold uppercase tracking-wider text-[#00BDB0]">Capturas Reales de AgroTotal:</span>

          <div class="flex flex-wrap gap-2">
            {#each agroScreenshots as shot}
              {@const ShotIcon = shot.icon}
              <button
                onclick={() => activeAgroImage = shot.id}
                type="button"
                class="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono transition-all cursor-pointer {activeAgroImage === shot.id ? 'bg-[#00BDB0] text-slate-950 font-bold' : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[#00BDB0]'}"
              >
                <ShotIcon class="w-3.5 h-3.5" />
                <span>{shot.title}</span>
              </button>
            {/each}
          </div>

          <div class="space-y-2">
            <div class="relative w-full rounded-2xl overflow-hidden shadow-xl border border-[var(--border-color)]">
              <img 
                src={currentAgroImg.img} 
                alt={currentAgroImg.title}
                class="w-full h-auto max-h-[550px] object-contain object-top rounded-2xl"
              />
            </div>
            <p class="text-xs font-mono text-[var(--text-secondary)] text-center">{currentAgroImg.desc}</p>
          </div>
        </div>
      {/if}

      <!-- Real Screenshots Showcase for Aurora System -->
      {#if activeTab === 'aurora'}
        <div class="pt-4 space-y-4">
          <span class="text-xs font-title font-bold uppercase tracking-wider text-[#00BDB0]">Capturas Reales de Aurora System:</span>

          <div class="flex flex-wrap gap-2">
            {#each auroraScreenshots as shot}
              {@const ShotIcon = shot.icon}
              <button
                onclick={() => activeAuroraImage = shot.id}
                type="button"
                class="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono transition-all cursor-pointer {activeAuroraImage === shot.id ? 'bg-[#00BDB0] text-slate-950 font-bold' : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[#00BDB0]'}"
              >
                <ShotIcon class="w-3.5 h-3.5" />
                <span>{shot.title}</span>
              </button>
            {/each}
          </div>

          <div class="space-y-2">
            <div class="relative w-full rounded-2xl overflow-hidden shadow-xl border border-[var(--border-color)]">
              <img 
                src={currentAuroraImg.img} 
                alt={currentAuroraImg.title}
                class="w-full h-auto max-h-[550px] object-contain object-top rounded-2xl"
              />
            </div>
            <p class="text-xs font-mono text-[var(--text-secondary)] text-center">{currentAuroraImg.desc}</p>
          </div>
        </div>
      {/if}

      <!-- Direct WhatsApp Action Button -->
      <div class="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[var(--border-color)]">
        <div class="text-xs text-[var(--text-secondary)] font-mono">
          ✔ Incluye Alojamiento y mantenimiento administrado Valktek.
        </div>

        <a 
          href="{whatsappUrl}%20({currentSystem.name})"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase shadow-md"
        >
          <svg class="w-4 h-4 mr-2.5 fill-current text-white" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-0.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
          <span>Cotizar {currentSystem.name} por WhatsApp</span>
        </a>
      </div>

    </div>

  </div>
</section>
