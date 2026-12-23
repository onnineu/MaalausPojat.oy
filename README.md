# Maalausliike Pojat Oy – verkkosivusto

Staattinen, suomenkielinen sivusto (Astro). Ei tietokantaa eikä ylläpidettävää palvelinta.

## Käyttö

```bash
npm install
npm run dev      # kehitys osoitteessa http://localhost:4321
npm run build    # valmis sivusto kansioon dist/
```

Ensimmäinen `build` kestää noin 1–2 minuuttia, koska kuvat pakataan AVIF- ja WebP-muotoon.

## Julkaisu

`netlify.toml` on valmiina Netlifytä varten. Netlifyssä pitää tehdä kaksi asiaa, jotta tarjouspyynnöt tulevat perille:

1. Ota lomakkeiden tunnistus käyttöön: **Forms → Enable form detection**, ja julkaise sivusto uudelleen.
2. Lisää lomakkeelle `tarjouspyynto` sähköposti-ilmoitus osoitteeseen pojat.oy@gmail.com.

Jos lomakkeen lähetys ei onnistu, kävijälle näytetään valmiiksi täytetty sähköpostilinkki ja puhelinnumero.

Muualla kuin Netlifyssä anna sivuston osoite muuttujassa `SITE_URL` (esim. `SITE_URL=https://www.oma-osoite.fi npm run build`),
jolloin canonical-linkki, sivukartta ja jakokuva toimivat. Lomake tarvitsee silloin oman vastaanottajan.

## Mistä mitäkin muokataan

| Mitä | Tiedosto |
| --- | --- |
| Puhelin, sähköposti, osoite, Y-tunnus, valikko | `src/data/yritys.ts` |
| Palveluiden tekstit ja kuvat | `src/data/palvelut.ts` |
| Galleria | `src/data/galleria.ts` |
| Värit ja yleiset tyylit | `src/styles/perus.css` |
| Muut tekstit | `src/components/` |

## Omien kohdekuvien lisääminen

Vaihda kuvat kansioon `src/assets/kuvat/`, päivitä tekstit tiedostoon `src/data/galleria.ts` ja aseta siellä
`omiaKuvia = true`, jolloin gallerian kuvituskuvahuomautus poistuu. Poista myös alatunnisteen maininta
(`src/components/Alatunniste.astro`), kun kaikki kuvat ovat omia. Nykyisten kuvien lähteet ovat tiedostossa `KUVAT.md`.
