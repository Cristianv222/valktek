// Guion de voz. Cada línea = un capítulo.
// Genera cada audio en ElevenLabs y guárdalo en static/audio/<file>
export const slogan = 'Tecnología que trabaja por ti.';

// Voz de la animación del logo (se reproduce al pulsar "Entrar con sonido")
export const intro = { file: 'voz-0.mp3', voice: 'Valktek. Tecnología que trabaja por ti.' };

export const chapters = [
  { id: 'inicio', label: 'Inicio', file: 'voz-1.mp3',
    voice: 'Bienvenido a Valktek. Creamos software a medida y lo dejamos funcionando en nuestra nube. Y no te dejamos solo: nos convertimos en tu departamento de tecnología, para que tú solo te ocupes de hacer crecer tu negocio.' },
  { id: 'servicios', label: 'Servicios', file: 'voz-2.mp3',
    voice: 'Sitios web y tiendas en línea. Aplicaciones móviles. Automatización de tareas. Y conexión entre todos tus sistemas. Todo hecho a la medida de tu empresa.' },
  { id: 'sistemas', label: 'Sistemas', file: 'voz-3.mp3',
    voice: 'Estos son sistemas reales, funcionando hoy. Open Motors para talleres mecánicos. AgroTotal para el sector agropecuario. Aurora para restaurantes, comida rápida y hoteles. La tienda en línea de VP Motos, conectada a su inventario. Y un sistema a medida para la Cooperativa Tulcán. Puedes probar el demo de Open Motors ahora mismo.' },
  { id: 'nube', label: 'Nube', file: 'voz-4.mp3',
    voice: 'Nosotros ponemos los servidores, los respaldos y la seguridad. Tu sistema en tu propio dominio, con cero mantenimiento técnico.' },
  { id: 'soporte', label: 'Soporte TI', file: 'voz-6.mp3',
    voice: 'Un sistema no termina el día que se instala. Nos quedamos contigo: soporte técnico, correo corporativo, compra de equipos, seguridad y respaldos. Tu departamento de tecnología, sin tener que contratarlo.' },
  { id: 'contacto', label: 'Contacto', file: 'voz-5.mp3',
    voice: '¿Hablamos? Ya sea un sistema nuevo o soporte para tu empresa, escríbenos por WhatsApp y empezamos hoy.' }
];
