/* "¿Cómo reservar con 77Rentals?" in Estilo Cómic: Claudia's 10 steps, one comic page each.
   The texts are Claudia's own (2026-12-11). Video name: Comic-como-reservar. */
import type {Historia} from './tipos';

export const comoReservar: Historia = {
  id: 'como-reservar',
  estilo: 'comic',
  escenas: [
    {escena: 'portada', texto: '¡Reservar tu próximo hospedaje es muy fácil y seguro! Sigue estos 10 pasos.', dicho: '¡Reservar tu próximo hospedaje es muy fácil y seguro! Sigue estos diez pasos.'},
    {escena: 'planea', titulo: 'Planea tu viaje', texto: '¿Ya tienes pensadas las fechas de tus próximas vacaciones? ¡Ese es el primer paso!'},
    {escena: 'vuelos', titulo: 'Busca tus vuelos', texto: 'Compara tarifas en Google Flights o Skyscanner y realiza tu compra directamente con la aerolínea.'},
    {escena: 'contacto', titulo: '¡Contáctanos!', texto: 'Escríbenos y cuéntanos tus fechas de viaje, destino y número de huéspedes.'},
    {escena: 'opciones', titulo: 'Conoce nuestras opciones', texto: 'Te compartiremos disponibilidad, alternativas y tarifas para que elijas el hospedaje ideal.'},
    {escena: 'confirma', titulo: '¡Confirma tu reserva!', texto: 'Una vez elijas tu alojamiento, puedes separar con el 20% del valor total de la reserva.', dicho: 'Una vez elijas tu alojamiento, puedes separar con el veinte por ciento del valor total de la reserva.'},
    {escena: 'correo', titulo: 'Recibe tu confirmación', texto: 'Te enviaremos al correo electrónico toda la información y los detalles de tu reserva.'},
    {escena: 'llegada', titulo: 'Preparamos tu llegada', texto: 'Un día antes de tu check-in nos comunicaremos contigo para coordinar todos los detalles.'},
    {escena: 'granDia', titulo: '¡Llegó el gran día!', texto: 'Al llegar al edificio, realizarás tu self check-in. ¡Te guiaremos paso a paso! Es muy fácil.'},
    {escena: 'disfruta', titulo: '¡Disfruta tu estadía!', texto: 'Durante todo tu hospedaje estaremos atentos para acompañarte y ayudarte con cualquier necesidad.'},
    {escena: 'ayuda', titulo: '¡Estamos para ayudarte!', texto: '¿Tienes dudas o quieres realizar una reserva? ¡Contáctanos!'},
    {escena: 'cierre', texto: 'Tu tranquilidad comienza desde el momento en que reservas.'},
  ],
};
