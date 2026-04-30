/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  url: string;
}

export const SONGS: Song[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'Synthwave AI',
    cover: 'https://picsum.photos/seed/neo1/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Digital Echo',
    cover: 'https://picsum.photos/seed/cyber2/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: '3',
    title: 'Electric Rain',
    artist: 'Midnight Rider',
    cover: 'https://picsum.photos/seed/rain3/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

export const GAME_SPEED = 100;
export const GRID_SIZE = 20;
