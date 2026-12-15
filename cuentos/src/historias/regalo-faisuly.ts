/* "Un regalo para papá y mamá" in Estilo Cómic. Faisuly, their only daughter, tells her parents
   (hard-working people from the countryside of the coffee region) that she and her husband are taking
   them to see the sea for the first time: a stay with a sea view in Cartagena, arriving 15 January.
   Claudia gives this video to Faisuly so she can share the news. Told by Claudia on 2026-12-12
   (shown on 24 Dec: 22 days to go). Video: Comic-regalo-faisuly. */
import type {Historia} from './tipos';

export const regaloFaisuly: Historia = {
  id: 'regalo-faisuly',
  estilo: 'comic',
  cabecera: 'corazon',
  escenas: [
    {escena: 'regaloPortada', texto: 'Papá, mamá: esta historia es para ustedes.', dicho: 'Papá... mamá... esta historia es para ustedes.'},
    {escena: 'campo', titulo: 'Una vida en el campo', texto: 'En el campo del Eje Cafetero, ustedes trabajaron toda la vida, de sol a sol.'},
    {escena: 'pensando', titulo: 'Siempre pensando en mí', texto: 'Siempre pensaron en mí y, con mucho esfuerzo y amor, me dieron lo mejor.'},
    {escena: 'momento', titulo: '¡Llegó el momento!', texto: 'Hoy quiero devolverles un poquito de lo mucho que hicieron por mí.', dicho: 'Y hoy... quiero devolverles un poquito de todo lo que hicieron por mí.'},
    {escena: 'reservaRegalo', titulo: 'Un regalo con vista al mar', texto: 'Por eso les reservé un hospedaje en Cartagena con vista al mar.'},
    {escena: 'sorpresa', titulo: 'Un regalo para ustedes', texto: 'Sí, leyeron bien: ¡nos vamos juntos a conocer el mar!', dicho: 'Sí, sí, leyeron bien... ¡nos vamos juntos a conocer el mar!'},
    {escena: 'cuenta', titulo: 'Cuenta regresiva', texto: 'Su primer viaje ya tiene fecha: ¡faltan 22 días!', dicho: 'Su primer viaje ya tiene fecha: ¡faltan veintidós días!'},
    {escena: 'rumbo', titulo: 'Rumbo al mar', texto: 'El 15 de enero, con las maletas listas, iremos de las montañas al mar Caribe.', dicho: 'El quince de enero, con las maletas listas, iremos de las montañas al mar Caribe.'},
    {escena: 'vistaMar', titulo: '¡Nos espera Cartagena!', texto: 'Allá nos espera nuestro hospedaje, con el mar justo frente a la ventana.'},
    {escena: 'elMar', titulo: '¡Por fin, el mar!', texto: 'Juntos conocerán la costa colombiana, en el primero de los muchos viajes que haremos de aquí en adelante.'},
    {escena: 'gracias', titulo: 'Gracias, papá y mamá', texto: 'Gracias por tanto, papá y mamá. Este viaje es para ustedes.', dicho: 'Gracias por tanto, papá y mamá. Este viaje... es para ustedes.'},
    {escena: 'cierre', texto: 'Nos encanta ser parte de momentos como este.'},
  ],
};
