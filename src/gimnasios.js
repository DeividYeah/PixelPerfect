// Gimnasios de ejemplo para la sección "Aforo ahora mismo"
export const gimnasios = [
  { nombre: 'Forma Lavapiés', barrio: 'Lavapiés', aforo: 32 },
  { nombre: 'Gimnasio Chamberí', barrio: 'Chamberí', aforo: 64 },
  { nombre: 'Pulso Malasaña', barrio: 'Malasaña', aforo: 88 },
]

// Semáforo: verde < 50 %, amarillo 50-79 %, rojo >= 80 %
export function colorAforo(aforo) {
  if (aforo < 50) return 'bg-libre'
  if (aforo < 80) return 'bg-medio'
  return 'bg-lleno'
}
