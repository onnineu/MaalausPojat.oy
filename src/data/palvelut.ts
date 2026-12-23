import type { ImageMetadata } from 'astro';
import sisa from '../assets/kuvat/sisamaalaus.jpg';
import ulko from '../assets/kuvat/ulkomaalaus.jpg';
import remontti from '../assets/kuvat/remontti.jpg';

export interface Palvelu {
  id: string;
  nimi: string;
  teksti: string[];
  linkki: string;
  viesti: string;
  kuva: ImageMetadata;
  alt: string;
}

export const palvelut: Palvelu[] = [
  {
    id: 'sisamaalaukset',
    nimi: 'Sisämaalaukset',
    teksti: [
      'Uusi maalipinta raikastaa huoneen ja antaa sille uuden ilmeen. Hyvä lopputulos alkaa pohjatöistä, joten pinnat käydään läpi ja valmistellaan ennen maalausta.',
      'Autamme mielellämme, jos mietit, mitä pinnoille kannattaisi tehdä.',
    ],
    linkki: 'Pyydä tarjous sisämaalauksesta',
    viesti: 'Hei! Pyydän tarjousta sisämaalauksesta. ',
    kuva: sisa,
    alt: 'Valoisa olohuone, jossa on vaaleanharmaiksi maalatut seinät ja valkoiset listat',
  },
  {
    id: 'ulkomaalaukset',
    nimi: 'Ulkomaalaukset',
    teksti: [
      'Pakkanen, kevätaurinko ja sade kuluttavat julkisivua joka vuosi. Huolella tehty ulkomaalaus suojaa pintaa ja pitää talon siistinä.',
      'Ulkona maalataan sään ehdoilla, joten kesän töistä kannattaa sopia hyvissä ajoin.',
    ],
    linkki: 'Pyydä tarjous ulkomaalauksesta',
    viesti: 'Hei! Pyydän tarjousta ulkomaalauksesta. ',
    kuva: ulko,
    alt: 'Punaiseksi maalattu puutalo, jossa on valkoiset nurkkalaudat ja ikkunanpielet',
  },
  {
    id: 'remontit',
    nimi: 'Remontit',
    teksti: [
      'Teemme maalausten lisäksi remonttitöitä. Jokainen kohde on erilainen, joten kerro, mistä on kyse ja mitä pitäisi tehdä.',
      'Katsotaan yhdessä, miten voimme auttaa.',
    ],
    linkki: 'Pyydä tarjous remontista',
    viesti: 'Hei! Pyydän tarjousta remontista. ',
    kuva: remontti,
    alt: 'Remontoitava huone, jossa seinät on tasoitettu ja tikkaat odottavat ikkunan vieressä',
  },
];
