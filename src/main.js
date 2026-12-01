import './style.css'
import { gimnasios, colorAforo } from './gimnasios.js'

// 1. Pintar las tarjetas de aforo a partir de los datos
const lista = document.querySelector('#lista-gimnasios')

lista.innerHTML = gimnasios
  .map(
    (gym) => `
    <li class="rounded-tarjeta bg-white p-5 shadow-sm dark:bg-pavo-900">
      <div class="flex flex-wrap items-center justify-between gap-x-2">
        <h3 class="font-titulo font-semibold">${gym.nombre}</h3>
        <span class="text-sm text-slate-500 dark:text-pavo-100">${gym.barrio}</span>
      </div>
      <div class="mt-4 h-3 rounded-full bg-pavo-50 dark:bg-noche">
        <div class="h-3 rounded-full ${colorAforo(gym.aforo)}" style="width: ${gym.aforo}%"></div>
      </div>
      <p class="mt-2 text-sm">${gym.aforo} % de aforo</p>
    </li>`
  )
  .join('')

// 2. Menú del móvil: abrir y cerrar
const botonMenu = document.querySelector('#boton-menu')
const menu = document.querySelector('#menu')

botonMenu.addEventListener('click', () => {
  menu.classList.toggle('hidden')
})

// 3. Modo oscuro: pone o quita la clase .dark en <html> y lo recuerda
const botonTema = document.querySelector('#boton-tema')

if (localStorage.getItem('tema') === 'oscuro') {
  document.documentElement.classList.add('dark')
}

botonTema.addEventListener('click', () => {
  const oscuro = document.documentElement.classList.toggle('dark')
  localStorage.setItem('tema', oscuro ? 'oscuro' : 'claro')
})
