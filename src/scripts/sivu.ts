const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* Yläpalkki ja valikko */
const palkki = $<HTMLElement>('[data-palkki]')!;
const valikko = $<HTMLElement>('[data-valikko]')!;
const valikkonappi = $<HTMLButtonElement>('[data-valikkonappi]')!;

function avaaValikko(auki: boolean) {
  valikko.hidden = !auki;
  valikkonappi.setAttribute('aria-expanded', String(auki));
  $('[data-teksti]', valikkonappi)!.textContent = auki ? 'Sulje' : 'Valikko';
  document.documentElement.style.overflow = auki ? 'hidden' : '';
}
valikkonappi.addEventListener('click', () => avaaValikko(valikko.hidden !== false));
valikko.addEventListener('click', (e) => (e.target as Element).closest('a') && avaaValikko(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !valikko.hidden) {
    avaaValikko(false);
    valikkonappi.focus();
  }
});
matchMedia('(min-width: 1081px)').addEventListener('change', () => avaaValikko(false));

const vieritys = () => palkki.classList.toggle('on-vieritetty', scrollY > 8);
addEventListener('scroll', vieritys, { passive: true });
vieritys();

/* Kuvien telanveto */
const vedot = new IntersectionObserver(
  (kohteet) => {
    for (const k of kohteet) {
      if (!k.isIntersecting) continue;
      vedot.unobserve(k.target);
      // Veto alkaa vasta, kun kuva on ladattu. Muuten paljastuisi tyhjä pinta.
      const nayta = () => k.target.classList.add('on-nakyvissa');
      const img = $<HTMLImageElement>('img', k.target);
      if (!img || img.complete) nayta();
      else ['load', 'error'].forEach((t) => img.addEventListener(t, nayta, { once: true }));
    }
  },
  { rootMargin: '0px 0px -8% 0px' },
);
// Selain ei lataa loading="lazy" -kuvaa, joka on rajattu kokonaan piiloon,
// joten lataus käynnistetään tässä hieman ennen kuin kuva tulee näkyviin.
const lataukset = new IntersectionObserver(
  (kohteet) => {
    for (const k of kohteet) {
      if (!k.isIntersecting) continue;
      $<HTMLImageElement>('img', k.target)!.loading = 'eager';
      lataukset.unobserve(k.target);
    }
  },
  { rootMargin: '900px 0px' },
);
$$('[data-veto]').forEach((el) => {
  lataukset.observe(el);
  vedot.observe(el);
});

/* Mobiilin pikapalkki: näkyy heron jälkeen, väistyy yhteystietojen kohdalla */
const pika = $('[data-pika]');
const hero = $('.hero');
const yhteys = $('#yhteystiedot');
if (pika && hero && yhteys) {
  const nakyy = new Map<Element, boolean>([[hero, true]]);
  const io = new IntersectionObserver((kohteet) => {
    kohteet.forEach((k) => nakyy.set(k.target, k.isIntersecting));
    pika.classList.toggle('on-esilla', !nakyy.get(hero) && !nakyy.get(yhteys));
  });
  io.observe(hero);
  io.observe(yhteys);
}

/* Galleria */
const valo = $<HTMLDialogElement>('[data-valo]');
if (valo) {
  const linkit = $$<HTMLAnchorElement>('[data-suurenna]');
  const kuva = $<HTMLImageElement>('[data-valo-kuva]', valo)!;
  const teksti = $<HTMLElement>('[data-valo-teksti]', valo)!;
  let nyt = 0;

  const nayta = (i: number) => {
    nyt = (i + linkit.length) % linkit.length;
    const l = linkit[nyt];
    kuva.src = l.href;
    kuva.width = Number(l.dataset.w);
    kuva.height = Number(l.dataset.h);
    kuva.alt = $('img', l)!.getAttribute('alt') ?? '';
    teksti.textContent = l.dataset.teksti ?? '';
  };
  linkit.forEach((l, i) =>
    l.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      nayta(i);
      valo.showModal();
      document.documentElement.style.overflow = 'hidden';
    }),
  );
  $('[data-sulje]', valo)!.addEventListener('click', () => valo.close());
  $('[data-edellinen]', valo)!.addEventListener('click', () => nayta(nyt - 1));
  $('[data-seuraava]', valo)!.addEventListener('click', () => nayta(nyt + 1));
  valo.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') nayta(nyt - 1);
    if (e.key === 'ArrowRight') nayta(nyt + 1);
  });
  valo.addEventListener('click', (e) => e.target instanceof HTMLElement && e.target.tagName === 'FIGURE' && valo.close());
  valo.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    linkit[nyt].focus();
  });
  let alku = 0;
  valo.addEventListener('touchstart', (e) => (alku = e.changedTouches[0].clientX), { passive: true });
  valo.addEventListener('touchend', (e) => {
    const ero = e.changedTouches[0].clientX - alku;
    if (Math.abs(ero) > 50) nayta(nyt + (ero < 0 ? 1 : -1));
  });
}

/* Tarjouspyyntö */
const lomake = $<HTMLFormElement>('[data-lomake]');
if (lomake) {
  lomake.noValidate = true;
  const kentta = (n: string) => lomake.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement;
  const nimi = kentta('nimi');
  const puhelin = kentta('puhelin');
  const posti = kentta('sahkoposti') as HTMLInputElement;
  const viesti = kentta('viesti');
  const tulos = $<HTMLElement>('[data-tulos]', lomake)!;
  const lahetys = $<HTMLButtonElement>('button[type=submit]', lomake)!;

  // Palvelun linkki aloittaa viestin valmiiksi, jos kenttä on vielä koskematon.
  const aloitukset = $$<HTMLAnchorElement>('[data-viesti]');
  aloitukset.forEach((a) =>
    a.addEventListener('click', () => {
      const koskematon = !viesti.value || aloitukset.some((b) => b.dataset.viesti === viesti.value);
      if (koskematon) viesti.value = a.dataset.viesti ?? '';
    }),
  );

  const merkitse = (kentat: HTMLElement[], virheId: string, virhe: boolean) => {
    kentat.forEach((k) => (virhe ? k.setAttribute('aria-invalid', 'true') : k.removeAttribute('aria-invalid')));
    document.getElementById(virheId)!.hidden = !virhe;
    return virhe ? kentat[0] : null;
  };
  const tarkista = () => {
    const tyhja = (k: { value: string }) => !k.value.trim();
    const eiTapaa = tyhja(puhelin) && tyhja(posti);
    const virheet = [
      merkitse([nimi], 'nimi-virhe', tyhja(nimi)),
      merkitse([puhelin, posti], 'tapa-virhe', eiTapaa),
      eiTapaa ? merkitse([], 'posti-virhe', false) : merkitse([posti], 'posti-virhe', !tyhja(posti) && !posti.validity.valid),
      merkitse([viesti], 'viesti-virhe', tyhja(viesti)),
    ];
    return virheet.find(Boolean) ?? null;
  };

  let yritetty = false;
  lomake.addEventListener('input', () => yritetty && tarkista());
  lomake.addEventListener('submit', async (e) => {
    e.preventDefault();
    yritetty = true;
    tulos.textContent = '';
    const virhe = tarkista();
    if (virhe) return virhe.focus();

    lahetys.disabled = true;
    lahetys.textContent = 'Lähetetään…';
    try {
      const vastaus = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(lomake) as unknown as Record<string, string>).toString(),
      });
      if (!vastaus.ok) throw new Error(String(vastaus.status));
      lomake.reset();
      yritetty = false;
      tulos.textContent = 'Kiitos! Tarjouspyyntösi on lähetetty, ja otamme sinuun yhteyttä.';
    } catch {
      const runko = `${viesti.value}\n\n${nimi.value}\n${[puhelin.value, posti.value].filter(Boolean).join('\n')}`;
      const a = document.createElement('a');
      a.href = `mailto:${lomake.dataset.posti}?subject=${encodeURIComponent('Tarjouspyyntö')}&body=${encodeURIComponent(runko)}`;
      a.textContent = 'Lähetä sama viesti sähköpostilla';
      tulos.append('Lomakkeen lähetys ei onnistunut. ', a, ' tai soita 050 323 4782.');
    } finally {
      lahetys.disabled = false;
      lahetys.textContent = 'Lähetä tarjouspyyntö';
    }
  });
}

/* Kartta ladataan vasta pyynnöstä, jotta Google ei aseta evästeitä turhaan */
const kartta = $<HTMLElement>('[data-kartta]');
$('[data-nayta-kartta]')?.addEventListener('click', (e) => {
  const f = document.createElement('iframe');
  f.src = kartta!.dataset.upotus!;
  f.title = 'Kartta: Vuokkolantie 13, Hammaslahti';
  f.referrerPolicy = 'no-referrer-when-downgrade';
  kartta!.append(f);
  (e.currentTarget as HTMLElement).remove();
  $('.pieni', kartta!)?.remove();
});
