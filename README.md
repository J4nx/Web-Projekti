<div align="center">
<h1>PentFin – Static Offensive Security Site</h1>
<p><strong>Kevyt, saavutettava ja SEO-optimoitu staattinen sivusto penetration testing & kyberturva -palveluille.</strong></p>
</div>

## 1. Yleiskuva
Ei buildia, ei bundleria: puhdas HTML + yksi CSS + muutama kohdennettu vanilla JS -tiedosto. Bootstrapia käytetään vain layout / grid -kerroksena. Dynaaminen artikkeleiden renderöinti ja palvelupaneelit ovat progressiivista parannusta – sivu toimii ilman JavaScriptiä (fallback sisältö tai tyylikäs “ladataan” -tila).

## 2. Rakenne / Sivut
| Tiedosto | Sisältö |
|----------|---------|
| `index.html` | Hero, arvolupaus, fokusalueet, uusimmat artikkelit |
| `services.html` | Palvelukortit + lähestymistapa (dynamic inject + fallback) |
| `aboutus.html` | Missio, toimintamalli, erot, arvot, CTA |
| `articles.html` | Kaikki artikkelit listattuna (JS generoi) |
| `article.html` | Yksittäinen artikkeli (slug → sisältö + meta + JSON-LD) |
| `contact.html` | Yhteydenottolomake + vasteajat & disclosure-ohje |
| `articles-data.js` | `window.ARTICLES` + shared util `PF_UTIL.escapeHTML` |
| `article.js` | Artikkelin dynaaminen renderöinti + meta/SEO & JSON-LD |
| `articles-list.js` | Koko artikkelilista (newest first) |
| `home-articles.js` | Etusivun 2 uusinta artikkelia |
| `components.js` | Home + services paneelien luonti |
| `nav.js` | Navigaatio + mobiilivalikon hallinta |
| `footer.js` | Yhtenäinen footer injektio |
| `script.js` | Lomakkeen kevyet validoinnit |
| `styles.css` | Design tokenit, komponentit, util-luokat |

## 3. Data Flow (Artikkelit)
1. `articles-data.js` määrittelee taulukon (slug, title, date, summary, tags, body HTML).
2. `articles.html` → `articles-list.js` lukee `window.ARTICLES`, järjestää & luo listan.
3. `index.html` → `home-articles.js` näyttää 2 uusinta (fallback-item poistetaan kun valmis).
4. `article.html` → `article.js` hakee `?slug=...`, renderöi sisällön, päivittää `<title>`, meta-tagit ja lisää `BlogPosting` JSON-LD.
5. Virhe / puuttuva slug → ystävällinen “ei löytynyt” + `robots=noindex`.

## 4. SEO & Metadata
- Sivukohtaiset: Title + Meta Description + Canonical + OG + Twitter jokaisella ydin sivulla.
- Dynaaminen artikkeli: description derivaatio (summary → body strip) max ~155 merkkiä.
- JSON-LD: `Organization`, `FAQPage` (etusivu), `ItemList` (palvelut), `AboutPage`, `ContactPage`, `BlogPosting` per artikkeli.
- Canonical parametriselle artikkelille muodossa `article.html?slug=...` (riittää staattisessa mallissa).

## 5. Saavutettavuus
- Yksi `<h1>` per sivu; artikkelien body alkaa `<h2>`-tasolta.
- Skip link, selkeät focus-ringit (`:focus-visible`).
- `time` tagi päivämäärille; `aria-labelledby` paneeleissa & artikkeleissa.
- Fallbackit ilman JS: palvelujen staattiset paneelit (poistetaan skriptillä), artikkelilistassa “Ladataan…” item.
- `prefers-reduced-motion` huomioitu CSS:ssä (animaatiot minimiin).

## 6. Turvallisuus / Trust Boundary
| Alue | Käytäntö |
|------|----------|
| Artikkelin runko (`article.body`) | Luotettu sisäinen HTML → asetetaan suoraan `innerHTML`. Kommentoitu lähdekoodissa. |
| Otsikot, yhteenvedot, tagit | Käytetään `textContent` tai `PF_UTIL.escapeHTML`. |
| Slug käsittely | `URLSearchParams` → `find` → 404 fallback. |
| Linkkien generointi | `encodeURIComponent(slug)` aina. |
| Ei user input -tallennusta | Lomake vain client-pään validointi (ei lähetystä tässä prototyyppissä). |

Jos artikkelien lähde myöhemmin muuttuu käyttäjäsyötetystä datasta tulevaksi → lisää HTML-sanitointi (esim. DOMPurify) kohtaan missä `article.body` asetetaan.

## 7. Yhteinen Util
```
window.PF_UTIL.escapeHTML(str)
```
Pieni nopea funktio joka korvaa merkit & < > " ' niiden entiteeteiksi. Käyttö: vain kun muodostetaan HTML-stringejä (ei tarvita jos käytetään `textContent`).

## 8. Suorituskyky
- Yksi CSS + minimaaliset JS-tiedostot (ei bundlausta → nopea cold load). 
- `preconnect` CDN:ään ja `preload` hero-kuvaan. 
- Ei raskaita fonttijonoja: yksi display-fontti (logo) + järjestelmäfonttipino teksteille.
- Dynaamiset listat generoidaan vasta `DOMContentLoaded` → kriittinen renderöinti ei esty.

## 9. Koodityyli
- IIFE + `'use strict'` (lisätty kaikkiin pääskripteihin). 
- Ei uusia globaaleja paitsi: `window.ARTICLES`, `window.PF_UTIL`. 
- Lyhyet, yksitarkoituksiset funktiot (buildPanel, formatDate, render, init). 
- Ei riippuvuuksia jQueryyn (vaikka sallittu) – puhdas vanilla.

## 10. Lisääminen / Muokkaaminen
### Uusi artikkeli
Lisää objekti `articles-data.js` taulukon loppuun:
```
{
	slug: 'kebab-case',
	title: 'Selkeä otsikko',
	date: 'YYYY-MM-DD',
	summary: 'Lyhyt tiivistelmä.',
	tags: ['a','b'],
	body: `\n  <p>Intro...</p>\n  <h2>Ensimmäinen osa</h2>\n  <p>...</p>\n`
}
```
Varmista:
- `slug` uniikki
- `date` validi (ISO)
- Body alkaa `<h2>` (ei `<h1>`)
- Ei HTML:ää `summary`ssa

### Uusi palvelu
Lisää objekti `servicesPanels` taulukkoon `components.js` tiedostossa (säilytä id, title, body, list, cta -rakenne).

## 11. Kehitysohjeita
| Toiminto | Mitä teet |
|----------|----------|
| Lisää artikkeli | Muokkaa `articles-data.js` → avaa `articles.html` tarkista listaus |
| Testaa artikkelimetat | Avaa `article.html?slug=...` → tarkista `<head>` devtoolsilla |
| Muuta värejä | Päivitä `:root` tokenit `styles.css` alusta |
| Päivitä navigaatio | Muokkaa `NAV_ITEMS` `nav.js` |

## 12. Mahdolliset Seuraavat Iteraatiot
- Hakutoiminto (client-side filter `ARTICLES` datasta; lisää live region screen readerille).
- Tagien filtteröinti URL-hashilla (esim. `#tag=ai`).
- Teematoggle (light/dark) + tallennus `localStorage`.
- Offline-cache (Service Worker) – harkiten payload pienuuden vuoksi.
- CSP ja turvallisuusheaderit (palvelinpuolen konfig). 

## 13. Lisenssi / Käyttö
Opetusesimerkki / harjoitus. Ei sisällä tuotantokäyttöön tarkoitettua backend-logiikkaa tai lomakedataa käsittelevää koodia.

---

