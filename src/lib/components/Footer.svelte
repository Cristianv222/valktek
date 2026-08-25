<script>
  import { ArrowUp } from 'lucide-svelte';
  import { onMount } from 'svelte';

  let footerElement;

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

    if (footerElement) {
      const reveals = footerElement.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
      reveals.forEach(el => observer.observe(el));
    }
  });

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }

  function scrollToSection(e, targetId) {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      if (window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  }

  const currentYear = new Date().getFullYear();
</script>

<footer bind:this={footerElement} class="py-12 relative bg-[var(--bg-primary)] border-t border-[var(--border-color)] transition-colors duration-250">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div class="flex flex-col md:flex-row items-center justify-between gap-6 reveal-up">
      
      <!-- Brand & Description -->
      <div class="flex items-center gap-3">
        <img 
          src="/logo-transparent.png" 
          alt="Valktek Logo" 
          class="h-8 w-auto object-contain dark:brightness-100 invert dark:invert-0" 
        />
        <span class="text-xs font-mono text-[var(--text-secondary)]">
          © {currentYear} Valktek. Desarrollo de Software & Alojamiento Administrado.
        </span>
      </div>

      <!-- Quick Nav Links -->
      <div class="flex items-center gap-6 text-xs font-mono text-[var(--text-secondary)]">
        <a href="#hero" onclick={(e) => scrollToSection(e, '#hero')} class="hover:text-[#00BDB0] transition-colors">INICIO</a>
        <a href="#producto-estrella" onclick={(e) => scrollToSection(e, '#producto-estrella')} class="hover:text-[#00BDB0] transition-colors">SISTEMAS</a>
        <a href="#servicios" onclick={(e) => scrollToSection(e, '#servicios')} class="hover:text-[#00BDB0] transition-colors">SERVICIOS</a>
        <a href="#contacto" onclick={(e) => scrollToSection(e, '#contacto')} class="hover:text-[#00BDB0] transition-colors">CONTACTO</a>
      </div>

      <!-- Scroll to Top Button -->
      <button 
        onclick={scrollToTop}
        type="button"
        aria-label="Volver Arriba"
        class="p-3 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] hover:text-[#00BDB0] border border-[var(--border-color)] hover:border-[#00BDB0] transition-all cursor-pointer shadow-sm"
      >
        <ArrowUp class="w-4 h-4" />
      </button>

    </div>

  </div>
</footer>
