/* Cómic 77Rentals: 5 claves para propietarios que van a publicar su apartamento turístico.
   Estilo 'comic'. Guion reescrito y aprobado por Claudia el 2026-12-06: cada escena lleva a la
   siguiente (precio, fotos, publicar, primeras reservas, reseñas) y cierra ofreciendo la asesoría.
   Sin cifras que no podamos comprobar. */
import type {Historia} from './tipos';

export const comicClaves: Historia = {
  id: 'comic-claves',
  estilo: 'comic',
  escenas: [
    {escena: 'portada', texto: '¿Tienes un apartamento turístico o para rentas cortas y no sabes cómo gestionarlo? Aquí van 5 claves para arrancar bien.', dicho: '¿Tienes un apartamento turístico o para rentas cortas y no sabes cómo gestionarlo? Aquí van cinco claves para arrancar bien.'},
    {escena: 'emocion', texto: 'Te lo acaban de entregar y quieres subirlo hoy mismo. ¡Qué emoción! Pero espérate tantico, que lo que hagas al comienzo pesa mucho.'},
    {escena: 'clave4', texto: 'Antes de ponerle precio, entra como huésped y mira los anuncios mejor ubicados cerca de ti: qué ofrecen, cómo se ven y cuánto cobran. El precio lo pone el mercado.'},
    {escena: 'clave3', texto: 'Ya sabes contra quién compites. Ahora contrata un fotógrafo profesional y dirígelo tú: él sabe de luz y tú sabes qué busca el huésped. Que se vean todos los espacios y la vista.'},
    {escena: 'clave1', texto: 'Publica solo cuando todo esté listo. Apenas sales, la plataforma te compara con tus vecinos, y si abres a medias y luego cierras para arreglar, pierdes visibilidad.'},
    {escena: 'clave2', texto: 'Airbnb te deja dar un 20% de descuento a tus 3 primeras reservas: aprovéchalo para arrancar. Eso sí, antes sube el precio de la temporada alta para no regalarla.', dicho: 'Airbnb te deja dar un veinte por ciento de descuento a tus tres primeras reservas: aprovéchalo para arrancar. Eso sí, antes sube el precio de la temporada alta para no regalarla.'},
    {escena: 'clave5', texto: 'Con esas reservas llegan las primeras reseñas. Si son de 5 estrellas y sacas buenas notas en limpieza, comunicación, ubicación y calidad-precio, puedes ganar la insignia Favorito entre huéspedes.', dicho: 'Con esas reservas llegan las primeras reseñas. Si son de cinco estrellas y sacas buenas notas en limpieza, comunicación, ubicación y calidad precio, puedes ganar la insignia Favorito entre huéspedes.'},
    {escena: 'cierre', texto: '¿Prefieres no hacerlo solo? Te ofrecemos asesoría personalizada a un precio cómodo: te guiamos paso a paso para publicar y gestionar tu apartamento en Airbnb, Booking, Despegar y Expedia.'},
    {escena: 'firma', texto: 'Con mucho cariño, Claudia Moreno. ¡Mucho éxito con tu apartamento!'},
  ],
};
