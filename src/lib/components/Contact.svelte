<script>
  import { Send, CheckCircle2 } from 'lucide-svelte';
  import { onMount } from 'svelte';

  let name = $state('');
  let phone = $state('');
  let projectType = $state('Software a Medida');
  let isSubmitted = $state(false);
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

  const whatsappUrl = "https://wa.me/593961278095?text=Hola%20Valktek,%20deseo%20consultar%20sobre%20un%20proyecto%20de%20software";

  function handleSubmit(e) {
    e.preventDefault();
    if (name) {
      isSubmitted = true;
      setTimeout(() => {
        name = '';
        phone = '';
      }, 500);
    }
  }
</script>

<section id="contacto" bind:this={sectionElement} class="py-12 md:py-20 relative bg-[var(--bg-primary)] transition-colors duration-250">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      
      <!-- Left Column -->
      <div class="lg:col-span-5 space-y-5 text-left reveal-left">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00BDB0]/15 text-[#00BDB0] font-mono text-xs font-semibold">
          <span>RESPUESTA INMEDIATA</span>
        </div>

        <h2 class="font-title text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase leading-tight text-[var(--text-primary)]">
          HABLEMOS DE TU <br />
          <span class="text-[#00BDB0]">PRÓXIMO PROYECTO</span>
        </h2>

        <p class="text-xs sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-lg">
          ¿Tienes una idea o deseas automatizar tu empresa? Habla directamente con un ingeniero sin rodeos ni intermediarios.
        </p>

        <div class="pt-1">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs transition-all shadow-md hover:scale-105"
          >
            <svg class="w-4 h-4 mr-2.5 fill-current text-white" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-0.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
            </svg>
            <span>Chatear Directo por WhatsApp</span>
          </a>
        </div>
      </div>

      <!-- Right Column: Form -->
      <div class="lg:col-span-7 reveal-right">
        {#if isSubmitted}
          <div class="py-12 text-center space-y-3 animate-fadeIn">
            <div class="w-14 h-14 rounded-full bg-[#00BDB0]/20 text-[#00BDB0] mx-auto flex items-center justify-center">
              <CheckCircle2 class="w-7 h-7" />
            </div>
            <h3 class="font-title text-xl font-bold uppercase text-[var(--text-primary)]">¡Solicitud Recibida!</h3>
            <p class="text-sm text-[var(--text-secondary)] max-w-sm mx-auto">
              Te contactaremos vía WhatsApp o correo en menos de 2 horas.
            </p>
            <button 
              onclick={() => isSubmitted = false} 
              type="button" 
              class="px-6 py-2.5 rounded-xl bg-[#00BDB0] text-slate-950 font-bold text-xs"
            >
              Enviar Otra Consulta
            </button>
          </div>
        {:else}
          <form onsubmit={handleSubmit} class="space-y-4">
            <div class="font-title text-xs font-bold uppercase tracking-wider text-[#00BDB0]">O DÉJANOS TUS DATOS DE CONTACTO:</div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label for="contact-name" class="block text-xs font-mono text-[var(--text-secondary)]">Tu Nombre *</label>
                <input 
                  id="contact-name"
                  type="text" 
                  required 
                  bind:value={name}
                  placeholder="Ej. Carlos Mendoza" 
                  class="w-full px-4 py-3 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs focus:outline-none focus:ring-1 focus:ring-[#00BDB0] transition-colors border border-[var(--border-color)]"
                />
              </div>
              <div class="space-y-1.5">
                <label for="contact-phone" class="block text-xs font-mono text-[var(--text-secondary)]">WhatsApp / Teléfono *</label>
                <input 
                  id="contact-phone"
                  type="tel" 
                  required
                  bind:value={phone}
                  placeholder="Ej. +593 99 123 4567" 
                  class="w-full px-4 py-3 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs focus:outline-none focus:ring-1 focus:ring-[#00BDB0] transition-colors border border-[var(--border-color)]"
                />
              </div>
            </div>

            <div class="space-y-1.5">
              <label for="contact-type" class="block text-xs font-mono text-[var(--text-secondary)]">Tipo de Sistema o Desarrollo</label>
              <select 
                id="contact-type"
                bind:value={projectType}
                class="w-full px-4 py-3 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs focus:outline-none focus:ring-1 focus:ring-[#00BDB0] transition-colors border border-[var(--border-color)]"
              >
                <option value="Open Motors">1. Open Motors (Talleres & Mecánica)</option>
                <option value="AgroTotal">2. AgroTotal (Quintales & Agro)</option>
                <option value="Aurora System">3. Aurora System (Restaurantes, Fast Food & Hoteles)</option>
                <option value="VP Motos Web">4. Sitio Web & Tienda Virtual E-Commerce</option>
                <option value="Software a Medida">5. Software a Medida Personalizado</option>
              </select>
            </div>

            <div class="pt-1">
              <button 
                type="submit" 
                class="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#00BDB0] hover:bg-[#00D8C9] text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md"
              >
                <span>Enviar y Recibir Propuesta</span>
                <Send class="w-4 h-4 ml-2" />
              </button>
            </div>
          </form>
        {/if}
      </div>

    </div>

  </div>
</section>
