// Kaikki yrityksen perustiedot yhdessä paikassa.
export const yritys = {
  nimi: 'Maalausliike Pojat Oy',
  lyhyt: 'Maalausliike Pojat',
  ytunnus: '1704238-9',
  perustettu: 2001,
  puhelin: '050 323 4782',
  puhelinLinkki: 'tel:+358503234782',
  sahkoposti: 'pojat.oy@gmail.com',
  katu: 'Vuokkolantie 13',
  postinumero: '82200',
  paikka: 'Hammaslahti',
} as const;

const osoite = `${yritys.katu}, ${yritys.postinumero} ${yritys.paikka}`;
const haku = encodeURIComponent(`${osoite}, Finland`);

export const kartta = {
  osoite,
  linkki: `https://www.google.com/maps/search/?api=1&query=${haku}`,
  upotus: `https://www.google.com/maps?q=${haku}&hl=fi&z=13&output=embed`,
};

export const navigaatio = [
  { nimi: 'Yritys', kohde: '/#yritys' },
  { nimi: 'Palvelut', kohde: '/#palvelut' },
  { nimi: 'Miksi me', kohde: '/#miksi' },
  { nimi: 'Kuvat', kohde: '/#kuvat' },
  { nimi: 'Yhteystiedot', kohde: '/#yhteystiedot' },
];
