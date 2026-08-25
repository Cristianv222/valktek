<script>
  import { Sun, Moon, Menu, X, ArrowRight } from 'lucide-svelte';
  import { onMount } from 'svelte';

  let isDark = $state(true);
  let isMobileMenuOpen = $state(false);

  onMount(() => {
    const savedTheme = localStorage.getItem('valktek_theme');
    if (savedTheme === 'light') {
      isDark = false;
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    } else {
      isDark = true;
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    }
  });

  function toggleTheme() {
    isDark = !isDark;
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('valktek_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('valktek_theme', 'light');
    }
  }

  function scrollToSection(e, targetId) {
    e.preventDefault();
    isMobileMenuOpen = false;
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      // Keep URL clean without #hash so browser reload always stays at Hero
      if (window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  }

  const whatsappUrl = "https://wa.me/593961278095?text=Hola%20Valktek,%20deseo%20informaci%C3%B3n%20sobre%20sus%20sistemas%20y%20desarrollos";
</script>

<header class="sticky top-0 z-50 w-full backdrop-blur-md bg-[var(--bg-primary)]/90 border-b border-[var(--border-color)] transition-colors duration-250">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
    
    <!-- Valktek Logo Switcher: /logo-transparent.png for Dark Mode, /logo.png for Light Mode -->
    <a href="#hero" onclick={(e) => scrollToSection(e, '#hero')} class="flex items-center gap-3 group">
      <img 
        src={isDark ? "/logo-transparent.png" : "/logo.png"} 
        alt="Valktek Logo" 
        class="h-10 w-auto object-contain group-hover:scale-105 transition-all" 
      />
    </a>

    <!-- Desktop Navigation Links (Smooth scroll without URL hash pollution) -->
    <nav class="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider font-semibold text-[var(--text-secondary)]">
      <a href="#hero" onclick={(e) => scrollToSection(e, '#hero')} class="hover:text-[#00BDB0] transition-colors">INICIO</a>
      <a href="#producto-estrella" onclick={(e) => scrollToSection(e, '#producto-estrella')} class="hover:text-[#00BDB0] transition-colors">SISTEMAS</a>
      <a href="#servicios" onclick={(e) => scrollToSection(e, '#servicios')} class="hover:text-[#00BDB0] transition-colors">SERVICIOS</a>
      <a href="#alojamiento" onclick={(e) => scrollToSection(e, '#alojamiento')} class="hover:text-[#00BDB0] transition-colors">ALOJAMIENTO</a>
      <a href="#contacto" onclick={(e) => scrollToSection(e, '#contacto')} class="hover:text-[#00BDB0] transition-colors">CONTACTO</a>
    </nav>

    <!-- Right Controls: Theme Switcher & WhatsApp CTA -->
    <div class="flex items-center gap-3">
      
      <!-- Theme Switcher Button -->
      <button 
        onclick={toggleTheme}
        type="button"
        aria-label="Cambiar a Tema Claro u Oscuro"
        class="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[#00BDB0]/40 hover:border-[#00BDB0] transition-all cursor-pointer shadow-sm"
      >
        {#if isDark}
          <Sun class="w-4 h-4 text-amber-400" />
          <span class="text-xs font-mono font-bold hidden sm:inline text-amber-400">Modo Claro</span>
        {:else}
          <Moon class="w-4 h-4 text-[#00BDB0]" />
          <span class="text-xs font-mono font-bold hidden sm:inline text-[#007A72]">Modo Oscuro</span>
        {/if}
      </button>

      <!-- Primary CTA -->
      <a 
        href={whatsappUrl} 
        target="_blank"
        rel="noopener noreferrer"
        class="hidden sm:inline-flex items-center px-4.5 py-2.5 rounded-xl bg-[#00BDB0] hover:bg-[#00D8C9] text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#00BDB0]/20"
      >
        <span>Solicitar Proyecto</span>
        <ArrowRight class="w-3.5 h-3.5 ml-1.5" />
      </a>

      <!-- Mobile Menu Toggle -->
      <button 
        onclick={() => isMobileMenuOpen = !isMobileMenuOpen}
        type="button"
        class="md:hidden p-2 rounded-xl text-[var(--text-primary)]"
        aria-label="Abrir Menú"
      >
        {#if isMobileMenuOpen}
          <X class="w-6 h-6" />
        {:else}
          <Menu class="w-6 h-6" />
        {/if}
      </button>
    </div>

  </div>

  <!-- Mobile Dropdown Navigation -->
  {#if isMobileMenuOpen}
    <div class="md:hidden px-4 pt-2 pb-6 space-y-3 bg-[var(--bg-primary)] border-b border-[var(--border-color)] text-xs font-mono">
      <a href="#hero" onclick={(e) => scrollToSection(e, '#hero')} class="block py-2 text-[var(--text-primary)] hover:text-[#00BDB0]">INICIO</a>
      <a href="#producto-estrella" onclick={(e) => scrollToSection(e, '#producto-estrella')} class="block py-2 text-[var(--text-primary)] hover:text-[#00BDB0]">SISTEMAS</a>
      <a href="#servicios" onclick={(e) => scrollToSection(e, '#servicios')} class="block py-2 text-[var(--text-primary)] hover:text-[#00BDB0]">SERVICIOS</a>
      <a href="#alojamiento" onclick={(e) => scrollToSection(e, '#alojamiento')} class="block py-2 text-[var(--text-primary)] hover:text-[#00BDB0]">ALOJAMIENTO</a>
      <a href="#contacto" onclick={(e) => scrollToSection(e, '#contacto')} class="block py-2 text-[var(--text-primary)] hover:text-[#00BDB0]">CONTACTO</a>

      <div class="pt-2">
        <a 
          href={whatsappUrl} 
          target="_blank"
          rel="noopener noreferrer"
          class="w-full flex items-center justify-center px-4 py-3 rounded-xl bg-[#25D366] text-white font-bold uppercase text-xs"
        >
          <span>Cotizar por WhatsApp</span>
        </a>
      </div>
    </div>
  {/if}
</header>
