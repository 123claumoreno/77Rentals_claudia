/* Canales de contacto (post "mágico" de posters/contacto). Voz: Marcela.
   La voz dice solo los encabezados; los números, correo y redes van en pantalla. */
import type {Historia} from './tipos';

export const contacto: Historia = {
  id: 'contacto',
  estilo: 'magico',
  escenas: [
    {escena: 'portada', texto: 'Recuerda: tienes varias formas de comunicarte con nosotros.'},
    {escena: 'servicios', texto: '¿Buscas hospedaje, un tour o coaching personalizado? Aquí te ayudamos.'},
    {escena: 'whatsapp', texto: 'Escríbenos por WhatsApp o envíanos un correo.'},
    {escena: 'redes', texto: 'También nos encuentras en nuestra página web y en Instagram.'},
    {escena: 'ciudades', texto: 'Cartagena, Santa Marta y Bogotá te esperan.'},
    {escena: 'cierre', texto: 'Your host, Claudia Moreno.'},
  ],
};
