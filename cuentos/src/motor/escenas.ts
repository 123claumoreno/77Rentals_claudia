/* The scene library. Each story is a list of these scenes, in any order.
   min  = shortest the scene may last (frames, 30 fps), because its animation needs that long
   lead = frames before the story card appears (the balcony waits for its door to open) */
import React from 'react';
import {S1Door, S2Arrival, S3Delventto, S4Balcony, S5Pool, S6Sunset, S7Night, S8Close} from '../cuento/Scenes';
import {S9Run, S10Closed, S11Clock, S12Bags, S13Bay} from '../cuento/Ironman';

export type EscenaId = 'puerta' | 'llegada' | 'edificio' | 'balcon' | 'piscina' | 'atardecer' | 'noche' | 'cierre' | 'carrera' | 'cerradas' | 'reloj' | 'maletas' | 'bahia';

export const ESCENAS: Record<EscenaId, {comp: React.FC; min: number; lead: number; que: string; sonido?: 'mar' | 'chapuzon' | 'noche'}> = {
  puerta: {comp: S1Door, min: 150, lead: 22, que: 'A storybook door with a golden glow; the family peeks in. Good opening.'},
  llegada: {comp: S2Arrival, min: 210, lead: 24, que: 'A plane flies over the Caribbean and the family arrives by taxi with suitcases.'},
  edificio: {comp: S3Delventto, min: 190, lead: 24, que: 'The Delventto tower in Santa Marta, palms, the family walking in. (This scene is the Delventto building.)'},
  balcon: {comp: S4Balcony, min: 280, lead: 72, que: 'Mom opens the balcony door; breeze, sea and sky. Plays the sea sound.', sonido: 'mar'},
  piscina: {comp: S5Pool, min: 215, lead: 24, que: 'Pool afternoon: the kids jump in, splash. (With a toddler in the cast it becomes a calm splash.)', sonido: 'chapuzon'},
  atardecer: {comp: S6Sunset, min: 180, lead: 24, que: 'Purple sky at sunset from the rooftop; nobody wants to go down.'},
  noche: {comp: S7Night, min: 190, lead: 24, que: 'The family sleeping well at night, stars. Plays soft night sounds.', sonido: 'noche'},
  carrera: {comp: S9Run, min: 190, lead: 24, que: 'Race day: the family in running clothes and race numbers runs along the old city wall by the sea (Cartagena), the dog too.'},
  cerradas: {comp: S10Closed, min: 200, lead: 24, que: 'A striped VÍA CERRADA barrier and cones in front of the city wall; runners pass behind it and a taxi waits.'},
  reloj: {comp: S11Clock, min: 210, lead: 24, que: 'Cartagena Clock Tower gate; the clock hands run until 4 o\'clock while the family runs by.'},
  maletas: {comp: S12Bags, min: 200, lead: 24, que: 'Check-in / check-out day: Mom points at the wall clock, then the family heads out with suitcases.'},
  bahia: {comp: S13Bay, min: 180, lead: 24, que: 'Sunrise over the bay: swimmers with colored caps start the race; the family cheers from the dock in running clothes. Good race-day opening.'},
  cierre: {comp: S8Close, min: 210, lead: 34, que: 'Closing card: the title from the cast, logo, 77rentals.com, WhatsApp, "Claudia · tu anfitriona".'},
};
