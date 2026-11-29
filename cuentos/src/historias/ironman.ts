/* Ironman 70.3 Cartagena, domingo 29 de noviembre de 2026: aviso para huéspedes.
   Datos de cierres: El Universal y PrimerTiempo (27 y 28 de noviembre de 2026). Centro Histórico cerrado hasta las 4:00 p. m. */
import {LOOKS} from '../story/kit';
import type {Historia} from './tipos';

export const ironman: Historia = {
  id: 'ironman',
  reparto: {
    kids: [{look: LOOKS.girl, s: 1}, {look: LOOKS.boy, s: 1}],
    dog: true,
    title: 'Ironman Cartagena',
    checkin: 'Domingo 29 de noviembre',
    deportivo: true, // the whole family in running clothes, closing card included
  },
  adorno: 'confeti',
  escenas: [
    {escena: 'bahia', texto: 'Hoy Cartagena amaneció nadando, pedaleando y corriendo.'},
    {escena: 'carrera', texto: 'La familia se puso los tenis: ¡hoy es el Ironman!', dicho: 'La familia se puso los tenis: ¡hoy es el Áironman!'},
    {escena: 'cerradas', texto: 'Desde muy temprano, varias calles amanecieron cerradas.'},
    {escena: 'reloj', texto: 'El Centro Histórico sigue cerrado hasta las 4 de la tarde.', dicho: 'El Centro Histórico sigue cerrado hasta las cuatro de la tarde.'},
    {escena: 'maletas', texto: '¿Check-in o check-out hoy? Sal con tiempo de sobra.', dicho: '¿Chek-in o chek-áut hoy? Sal con tiempo de sobra.'},
    {escena: 'llegada', texto: '¿Vas o vienes del aeropuerto? Escríbenos y te ayudamos con la ruta.'},
    {escena: 'cierre', texto: '¡Mucho ánimo a quienes corren hoy!'},
  ],
};
