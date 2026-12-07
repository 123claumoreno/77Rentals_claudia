/* Cómic "La travesía de Marlon y Daniela", capítulo 1. Estilo 'comic'.
   Regalo de Claudia para Marlon y Daniela (huéspedes), aprobado el 2026-12-07.
   Diseño: docs/superpowers/specs/2026-12-07-travesia-marlon-daniela-design.md
   Solo hechos contados por Claudia; la residencia va sin nombre. */
import type {Historia} from './tipos';

export const travesiaMarlonDaniela: Historia = {
  id: 'travesia-marlon-daniela',
  estilo: 'comic',
  escenas: [
    {escena: 'salida', texto: 'Este domingo, Marlon y Daniela salieron de Ocaña, Norte de Santander, en su carro rojo. Destino: el Edificio Delventto, en Santa Marta, cerca de la playa.'},
    {escena: 'varada', texto: 'Iban felices por la carretera, hasta que en El Copey el carro dijo: hasta aquí llegué.'},
    {escena: 'mecanico', texto: 'El mecánico les dio la mala noticia: el repuesto no se conseguía.'},
    {escena: 'llamada', texto: 'Entonces Marlon llamó a Clau y le contó lo que les había pasado. Clau quedó en shock.'},
    {escena: 'tranquilos', texto: 'Pero enseguida le dijo: no te preocupes, Marlon, nosotros vamos a estar muy pendientes. Confíen en Dios, que todo va a salir bien.'},
    {escena: 'residencia', texto: 'Llegaron a una residencia sencilla, donde el personal les ayudó a conservar sus alimentos en las neveras.'},
    {escena: 'noticia', texto: 'Antes de dormir, el mecánico les avisó: ¡consiguieron el repuesto! Llega mañana en un bus directo a El Copey.'},
    {escena: 'descanso', texto: 'Luego se fueron a la cama a descansar, esperando que llegue mañana lunes para que les arreglen el carro.'},
    {escena: 'final', texto: 'Marlon y Daniela, ¡ánimo! Santa Marta los espera. Esta travesía apenas comienza…'},
  ],
};
