import type { ImageMetadata } from 'astro';
import k1 from '../assets/kuvat/galleria-1.jpg';
import k2 from '../assets/kuvat/galleria-2.jpg';
import k3 from '../assets/kuvat/galleria-3.jpg';
import k4 from '../assets/kuvat/galleria-4.jpg';
import k5 from '../assets/kuvat/galleria-5.jpg';
import k6 from '../assets/kuvat/galleria-6.jpg';
import k7 from '../assets/kuvat/galleria-7.jpg';
import k8 from '../assets/kuvat/galleria-8.jpg';

// Kun yritykseltä saadaan omia kohdekuvia: vaihda kuvat tähän
// ja aseta `omiaKuvia` arvoon true, jolloin kuvituskuvahuomautus poistuu.
export const omiaKuvia = false;

export interface GalleriaKuva {
  kuva: ImageMetadata;
  alt: string;
  teksti: string;
  koko: 'levea' | 'pysty' | 'vaaka' | 'taysi';
}

export const galleria: GalleriaKuva[] = [
  {
    kuva: k1,
    alt: 'Käsi maalaa vaaleaa seinää telalla',
    teksti: 'Vaalean seinän maalausta telalla',
    koko: 'levea',
  },
  {
    kuva: k2,
    alt: 'Maalari seisoo tikkailla ja telaa seinään ruosteenpunaista maalia',
    teksti: 'Lämmin punaruskea sävy seinään',
    koko: 'pysty',
  },
  {
    kuva: k3,
    alt: 'Teloja ja siveltimiä tummalla puupöydällä',
    teksti: 'Telat ja siveltimet',
    koko: 'vaaka',
  },
  {
    kuva: k4,
    alt: 'Puutikkaat, suojapaperit ja maalaustarvikkeet vaalean seinän edessä',
    teksti: 'Huone suojattuna ennen maalausta',
    koko: 'vaaka',
  },
  {
    kuva: k5,
    alt: 'Auringonvaloa valkoiseksi maalatun huoneen nurkassa, punaruskea kaari-ikkuna',
    teksti: 'Valkoiset seinät ja punaruskea ikkuna',
    koko: 'pysty',
  },
  {
    kuva: k6,
    alt: 'Keltaisen puutalon pääty, valkoiset räystäslaudat ja ikkunanpielet',
    teksti: 'Keltainen pääty ja valkoinen ikkuna',
    koko: 'levea',
  },
  {
    kuva: k7,
    alt: 'Keltainen puutalo puutarhan keskellä punaisen puuaidan takana',
    teksti: 'Keltainen talo ja punainen aita',
    koko: 'pysty',
  },
  {
    kuva: k8,
    alt: 'Porvoon vanhan kaupungin värikkäitä puutaloja talvella',
    teksti: 'Porvoon vanhan kaupungin puutaloja',
    koko: 'taysi',
  },
];
