// Estado compartido de la experiencia (reactivo para la UI, mutable para el loop de animación)
export const ui = $state({
  entered: false,
  sound: false,
  subtitle: '',
  chapter: 0,
  auto: true
});

// No reactivo: se actualiza cada frame
export const exp = {
  y: 0,
  sy: 0,
  vh: 800,
  cf: 0, // capítulo en coma flotante (0..4)
  mx: 0,
  my: 0,
  burst: 0,
  away: false, // true cuando el visitante salió de la pestaña o ventana
  pc: [0, 0, 0, 0, 0, 0] // progreso (0..1) dentro de cada capítulo
};
