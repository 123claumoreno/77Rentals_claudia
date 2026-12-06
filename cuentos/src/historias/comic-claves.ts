/* Cómic 77Rentals: 5 claves para propietarios que van a publicar su apartamento turístico.
   Estilo 'comic'. Guion reescrito con Claudia el 2026-12-06 (versión corta): cada escena lleva a la
   siguiente (precio, fotos, publicar, primeras reservas, reseñas) y cierra ofreciendo la asesoría.
   Sin cifras que no podamos comprobar. */
import type {Historia} from './tipos';

export const comicClaves: Historia = {
  id: 'comic-claves',
  estilo: 'comic',
  escenas: [
    {escena: 'portada', texto: '¿Tienes un apartamento para rentas cortas y no sabes cómo gestionarlo? Aquí van 5 claves.', dicho: '¿Tienes un apartamento para rentas cortas y no sabes cómo gestionarlo? Aquí van cinco claves.'},
    {escena: 'emocion', texto: '¿Te lo acaban de entregar y quieres subirlo ya? ¡Qué emoción! Pero espérate tantico.'},
    {escena: 'clave4', texto: 'Antes de ponerle precio, entra como huésped y mira los mejores anuncios cerca de ti: qué ofrecen y cuánto cobran.'},
    {escena: 'clave3', texto: 'Luego, contrata un fotógrafo profesional y dirígelo tú: que se vean todos los espacios y la vista.'},
    {escena: 'clave1', texto: 'Publica solo cuando todo esté listo. Si abres a medias y después cierras para arreglar, pierdes visibilidad.'},
    {escena: 'clave2', texto: 'Airbnb te deja dar un 20% de descuento a tus 3 primeras reservas. Aprovéchalo, pero antes sube el precio de la temporada alta.', dicho: 'Airbnb te deja dar un veinte por ciento de descuento a tus tres primeras reservas. Aprovéchalo, pero antes sube el precio de la temporada alta.'},
    {escena: 'clave5', texto: 'Con reseñas de 5 estrellas y buenas notas en limpieza, comunicación y ubicación, puedes ganar la insignia Favorito entre huéspedes.', dicho: 'Con reseñas de cinco estrellas y buenas notas en limpieza, comunicación y ubicación, puedes ganar la insignia Favorito entre huéspedes.'},
    {escena: 'cierre', texto: '¿Prefieres no hacerlo solo? Te asesoramos paso a paso para publicar tus propiedades en Booking y Airbnb, a un precio cómodo.'},
    {escena: 'firma', texto: 'Con mucho cariño, Clau Moreno. ¡Éxitos con tu apartamento!'},
  ],
};
