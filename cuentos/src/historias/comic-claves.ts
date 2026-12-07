/* Cómic 77Rentals: 5 claves para propietarios que van a publicar su apartamento turístico.
   Estilo 'comic'. Guion reescrito con Claudia el 2026-12-06 (versión corta): cada escena lleva a la
   siguiente (precio, fotos, publicar, primeras reservas, reseñas) y cierra ofreciendo la asesoría.
   Sin cifras que no podamos comprobar. */
import type {Historia} from './tipos';

export const comicClaves: Historia = {
  id: 'comic-claves',
  estilo: 'comic',
  escenas: [
    {escena: 'portada', texto: '¿Cuentas con una o más propiedades para rentas cortas y no sabes cómo iniciar en el negocio? Aquí tienes 5 claves.', dicho: '¿Cuentas con una o más propiedades para rentas cortas y no sabes cómo iniciar en el negocio? Aquí tienes cinco claves.'},
    {escena: 'emocion', texto: 'Es normal querer publicarla de inmediato, pero lo que hagas al comienzo marca la diferencia.'},
    {escena: 'clave4', texto: 'Revisa los anuncios mejor ubicados cerca de ti: qué ofrecen, cómo se ven y cuánto cobran.'},
    {escena: 'clave3', texto: 'Invierte en fotos profesionales que muestren cada espacio y la vista.'},
    {escena: 'clave1', texto: 'Abre solo cuando todo esté listo. Cerrar después para arreglar te hace perder visibilidad.'},
    {escena: 'clave2', texto: 'Airbnb te permite dar 20% de descuento en tus 3 primeras reservas. Antes, ajusta tus precios de temporada alta.', dicho: 'Airbnb te permite dar veinte por ciento de descuento en tus tres primeras reservas. Antes, ajusta tus precios de temporada alta.'},
    {escena: 'clave5', texto: 'Cuida cada detalle para lograr reseñas de 5 estrellas y ganar la insignia Favorito entre huéspedes.', dicho: 'Cuida cada detalle para lograr reseñas de cinco estrellas y ganar la insignia Favorito entre huéspedes.'},
    {escena: 'cierre', texto: '¿Quieres hacerlo bien desde el inicio? Te asesoramos para que publiques tus propiedades en Booking y Airbnb, a un precio cómodo.'},
    {escena: 'firma', texto: 'Con mucho cariño, Clau Moreno. ¡Éxitos en tu nuevo negocio!'},
  ],
};
