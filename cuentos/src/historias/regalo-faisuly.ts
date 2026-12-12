/* "Un regalo para papá y mamá" in Estilo Cómic: Faisuly and her husband give her parents, hard-working
   people from the countryside of the coffee region, their first trip, to see the sea in Cartagena
   (stay with a sea view, arriving 15 January). Story told by Claudia (2026-12-12). Video: Comic-regalo-faisuly. */
import type {Historia} from './tipos';

export const regaloFaisuly: Historia = {
  id: 'regalo-faisuly',
  estilo: 'comic',
  cabecera: 'corazon',
  escenas: [
    {escena: 'regaloPortada', texto: 'Esta es la historia de un regalo muy especial.'},
    {escena: 'campo', titulo: 'Una vida en el campo', texto: 'En el campo del Eje Cafetero, papá y mamá trabajaron toda la vida, de sol a sol.'},
    {escena: 'pensando', titulo: 'Siempre pensando en sus hijos', texto: 'Siempre pensaron en sus hijos y, con mucho esfuerzo, les dieron lo mejor.'},
    {escena: 'momento', titulo: '¡Llegó el momento!', texto: 'Hoy es el turno de Faisuly: quiere devolverles un poquito de lo mucho que hicieron.'},
    {escena: 'reservaRegalo', titulo: 'Un regalo con vista al mar', texto: 'Junto a su esposo, les regaló un hospedaje en Cartagena con vista al mar.'},
    {escena: 'sorpresa', titulo: '¡La gran sorpresa!', texto: 'Cuando les dio la noticia, no lo podían creer: ¡su primer viaje, y al mar!'},
    {escena: 'rumbo', titulo: 'Rumbo al mar', texto: 'Maletas listas: el 15 de enero llegan desde las montañas hasta el mar Caribe.', dicho: 'Maletas listas: el quince de enero llegan desde las montañas hasta el mar Caribe.'},
    {escena: 'vistaMar', titulo: '¡Bienvenidos a Cartagena!', texto: 'Allí los espera su hospedaje, con el mar justo frente a la ventana.'},
    {escena: 'elMar', titulo: '¡Por fin, el mar!', texto: 'Y ahí estaba, inmenso y azul: el mar, por primera vez en sus vidas.'},
    {escena: 'gracias', titulo: 'Gracias, papá y mamá', texto: 'Gracias por tanto, papá y mamá. Este viaje es para ustedes.'},
    {escena: 'cierre', texto: 'Nos encanta ser parte de momentos como este.'},
  ],
};
