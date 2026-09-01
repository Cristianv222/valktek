<script>
  import { Calculator, CheckCircle2, Zap, ArrowRight, ShieldCheck, DollarSign, Clock } from 'lucide-svelte';
  import { onMount } from 'svelte';
  import { animate } from 'animejs';

  // State
  let selectedProjectType = $state('webapp');
  let selectedModules = $state(['auth', 'dashboard']);
  let selectedSpeed = $state('standard');

  // Animated displayed numbers
  let animatedTotal = $state(970);
  let animatedTraditional = $state(2425);

  const projectTypes = [
    { id: 'webapp', name: 'Web App / SaaS', basePrice: 750, weeks: 3 },
    { id: 'erp', name: 'ERP / CRM a Medida', basePrice: 1100, weeks: 4 },
    { id: 'mobile', name: 'App Móvil PWA', basePrice: 900, weeks: 3 },
    { id: 'bot', name: 'Bot de Automatización', basePrice: 450, weeks: 1.5 }
  ];

  const availableModules = [
    { id: 'auth', name: 'Autenticación & Roles', price: 100 },
    { id: 'payments', name: 'Pasarela de Pagos', price: 150 },
    { id: 'dashboard', name: 'Tablero & Gráficos', price: 120 },
    { id: 'reports', name: 'Exportación PDF/Excel', price: 80 },
    { id: 'api', name: 'Integración API Externa', price: 140 },
    { id: 'whatsapp', name: 'Notificaciones WhatsApp/SMS', price: 110 }
  ];

  const speedOptions = [
    { id: 'standard', name: 'Estándar', multiplier: 1, text: 'Ritmo recomendado' },
    { id: 'express', name: 'Express Agilizado', multiplier: 1.25, text: 'Prioridad máxima de desarrollo' }
  ];

  function toggleModule(id) {
    if (selectedModules.includes(id)) {
      selectedModules = selectedModules.filter(m => m !== id);
    } else {
      selectedModules = [...selectedModules, id];
    }
  }

  // Derived targets
  let currentTypeObj = $derived(projectTypes.find(p => p.id === selectedProjectType) || projectTypes[0]);
  let modulesCost = $derived(selectedModules.reduce((acc, modId) => {
    const mod = availableModules.find(m => m.id === modId);
    return acc + (mod ? mod.price : 0);
  }, 0));

  let speedObj = $derived(speedOptions.find(s => s.id === selectedSpeed) || speedOptions[0]);

  let targetEstimatedTotal = $derived(Math.round((currentTypeObj.basePrice + modulesCost) * speedObj.multiplier));
  let targetTraditionalAgencyCost = $derived(Math.round(targetEstimatedTotal * 2.5));
  let estimatedWeeks = $derived(
    selectedSpeed === 'express' 
      ? Math.max(1, Math.round(currentTypeObj.weeks * 0.75))
      : currentTypeObj.weeks
  );

  // Trigger Anime.js transition whenever total target changes
  $effect(() => {
    const targetVal = targetEstimatedTotal;
    const tradVal = targetTraditionalAgencyCost;

    let obj = { val: animatedTotal, trad: animatedTraditional };
    try {
      animate(obj, {
        val: targetVal,
        trad: tradVal,
        duration: 650,
        easing: 'outCubic',
        onUpdate: () => {
          animatedTotal = Math.round(obj.val);
          animatedTraditional = Math.round(obj.trad);
        }
      });
    } catch (err) {
      animatedTotal = targetVal;
      animatedTraditional = tradVal;
    }
  });
</script>

<section id="cotizador" class="py-20 md:py-28 relative bg-[#08101D] bg-cyber-grid">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Section Header -->
    <div class="text-center max-w-3xl mx-auto space-y-4">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-[#00BDB0]/40 text-xs font-mono text-[#00BDB0]">
        <Calculator class="w-3.5 h-3.5" />
        <span>ESTIMADOR DE PRESUPUESTO EN LÍNEA</span>
      </div>
      <h2 class="font-title text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
        Calcula el Costo de <span class="text-[#00BDB0]">Tu Proyecto en Segundos</span>
      </h2>
      <p class="text-slate-300 text-base sm:text-lg">
        Transparencia total en precios. Selecciona las características de tu software y obtén un estimado inmediato sin sorpresas.
      </p>
    </div>

    <!-- Calculator Grid -->
    <div class="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      <!-- Left Configurator Options -->
      <div class="lg:col-span-7 space-y-8 glass-card rounded-2xl p-6 sm:p-8 border border-[#1E2E45]">
        
        <!-- Step 1: Project Type -->
        <div class="space-y-3">
          <div class="block text-xs font-mono uppercase text-[#00BDB0] tracking-wider font-semibold">
            1. Tipo de Proyecto Principal
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {#each projectTypes as type}
              <button
                type="button"
                onclick={() => selectedProjectType = type.id}
                class="p-4 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between {selectedProjectType === type.id ? 'bg-[#00BDB0]/20 border-[#00BDB0] text-white shadow-md shadow-[#00BDB0]/10' : 'bg-[#0F1C2E] border-[#1E2E45] text-slate-300 hover:border-slate-600'}"
              >
                <div class="font-title font-bold text-sm">{type.name}</div>
                <div class="text-xs text-slate-400 mt-2 font-mono">Desde ${type.basePrice} USD</div>
              </button>
            {/each}
          </div>
        </div>

        <!-- Step 2: Modules & Features -->
        <div class="space-y-3 pt-4 border-t border-[#1E2E45]">
          <div class="block text-xs font-mono uppercase text-[#00BDB0] tracking-wider font-semibold">
            2. Módulos & Funcionalidades Requeridas
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {#each availableModules as mod}
              <button
                type="button"
                onclick={() => toggleModule(mod.id)}
                class="p-3 rounded-xl text-left border text-xs font-medium transition-all cursor-pointer flex items-center justify-between {selectedModules.includes(mod.id) ? 'bg-[#00BDB0]/25 border-[#00BDB0] text-white' : 'bg-[#0F1C2E] border-[#1E2E45] text-slate-400 hover:text-slate-200'}"
              >
                <span class="flex items-center gap-2">
                  <CheckCircle2 class="w-4 h-4 {selectedModules.includes(mod.id) ? 'text-[#00BDB0]' : 'text-slate-600'}" />
                  <span>{mod.name}</span>
                </span>
                <span class="font-mono text-[11px] text-[#00BDB0]">+${mod.price}</span>
              </button>
            {/each}
          </div>
        </div>

        <!-- Step 3: Speed -->
        <div class="space-y-3 pt-4 border-t border-[#1E2E45]">
          <div class="block text-xs font-mono uppercase text-[#00BDB0] tracking-wider font-semibold">
            3. Prioridad de Entrega
          </div>
          <div class="grid grid-cols-2 gap-3">
            {#each speedOptions as speed}
              <button
                type="button"
                onclick={() => selectedSpeed = speed.id}
                class="p-3.5 rounded-xl text-left border text-xs transition-all cursor-pointer {selectedSpeed === speed.id ? 'bg-[#00BDB0]/25 border-[#00BDB0] text-white' : 'bg-[#0F1C2E] border-[#1E2E45] text-slate-400'}"
              >
                <div class="font-bold font-title text-sm">{speed.name}</div>
                <div class="text-[11px] text-slate-400 mt-1">{speed.text}</div>
              </button>
            {/each}
          </div>
        </div>

      </div>

      <!-- Right Summary Panel -->
      <div class="lg:col-span-5 sticky top-28">
        <div class="glass-card rounded-2xl p-6 sm:p-8 border border-[#00BDB0]/40 space-y-6 shadow-2xl bg-[#08101D] cyan-glow-box">
          
          <div class="border-b border-[#1E2E45] pb-4">
            <span class="text-xs font-mono text-[#00BDB0] uppercase tracking-wider font-semibold">RESUMEN DE ESTIMACIÓN</span>
            <h3 class="font-title text-2xl font-bold text-white mt-1">Tu Proyecto Valktek</h3>
          </div>

          <div class="space-y-3 font-mono text-xs text-slate-300">
            <div class="flex justify-between">
              <span class="text-slate-400">Tipo:</span>
              <span class="text-white font-bold">{currentTypeObj.name}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Módulos seleccionados:</span>
              <span class="text-[#00BDB0] font-bold">{selectedModules.length} activos</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Tiempo de desarrollo:</span>
              <span class="text-white font-bold">~{estimatedWeeks} Semanas</span>
            </div>
          </div>

          <!-- Total Price Big Display with Smooth Anime.js Counter -->
          <div class="p-5 rounded-xl bg-[#0F1C2E] border border-[#1E2E45] text-center space-y-2">
            <div class="text-xs text-slate-400 font-mono uppercase">Inversión Estimada Valktek</div>
            <div class="font-title text-4xl sm:text-5xl font-bold text-[#00BDB0] tracking-tight">
              ${animatedTotal} <span class="text-xs font-normal text-slate-400">USD</span>
            </div>
            <div class="text-[11px] text-slate-400 line-through">
              Costo en agencia tradicional: ~${animatedTraditional} USD
            </div>
          </div>

          <div class="p-3 rounded-lg bg-[#00BDB0]/10 border border-[#00BDB0]/20 text-xs text-slate-300 flex items-center gap-2">
            <ShieldCheck class="w-4 h-4 text-[#00BDB0] shrink-0" />
            <span>Incluye código fuente completo y contenedor Docker listo.</span>
          </div>

          <a 
            href="#contacto" 
            class="w-full flex items-center justify-center px-6 py-4 rounded-xl bg-[#00BDB0] hover:bg-[#00D8C9] text-slate-950 font-bold text-sm transition-all shadow-lg shadow-[#00BDB0]/20 hover:scale-[1.02]"
          >
            <span>Confirmar Esta Cotización</span>
            <ArrowRight class="w-4 h-4 ml-2" />
          </a>

        </div>
      </div>

    </div>

  </div>
</section>
