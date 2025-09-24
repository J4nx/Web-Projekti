"use strict";
// Article metadata & content. In real use, could be generated.
// Each article: slug, title, date (YYYY-MM-DD), summary, body (HTML string), tags.
window.ARTICLES = [
  {
    slug: 'priorisointi-vs-volyymi',
    title: 'Priorisointi > Volyymi',
    date: '2025-09-01',
    summary: 'Miksi kohdennettu syvätestaus tuottaa enemmän arvoa kuin laaja pinnallinen skannaus.',
    tags: ['risk', 'strategy'],
    body: `
      <p>Laaja mutta matala testaus tuottaa usein listoja löydöksiä ilman kontekstia. Priorisoitu syvätestaus keskittyy hyökkäysketjuihin (exploit chain) ja liiketoimintavaikutukseen.</p>
      <h2>Lähestymistapa</h2>
      <p>Sen sijaan että kerätään kymmeniä matalan vakavuuden huomioita, rakennetaan polku kriittiseen dataan tai toiminnallisuuteen.</p>
      <ul>
        <li>Contextual mapping</li>
        <li>Exploit chain rakentaminen</li>
        <li>Korjausten vaikutus</li>
      </ul>
      <p>Lopputulos: lyhyempi korjausaika ja pienempi kohina.</p>
    `
  },
  {
    slug: 'pipeline-ketjun-haavoittuvuudet',
    title: 'Pipeline-ketjun Haavoittuvuudet',
    date: '2025-08-12',
    summary: 'CI/CD supply chain -poikkeamat mahdollistavat privilege escalationin ja artifact-manipulaation.',
    tags: ['cicd', 'supply-chain'],
    body: `
      <p>Pipeline on usein vähemmän suojattu kuin tuotantoympäristö, vaikka se käsittelee kriittisiä salaisuuksia ja julkaistavaa koodia.</p>
      <h2>Tyypilliset riskit</h2>
      <ol>
        <li>Liian laajat ajooikeudet build agentialla</li>
        <li>Salaisuuksien vuoto lokien kautta</li>
        <li>Dependency chain manipulointi</li>
      </ol>
      <p>Rakentamalla vähiten oikeuksien periaatteella ja eristämällä kriittiset vaiheet voidaan pienentää hyökkäyspintaa merkittävästi.</p>
    `
  },
  {
    slug: 'exploit-chain-ajattelumalli',
    title: 'Exploit Chain -ajattelumalli',
    date: '2025-07-21',
    summary: 'Yksittäinen löydös harvoin riittää – ketjutus ratkaisee vaikutuksen.',
    tags: ['exploit', 'model'],
    body: `
      <p>Moderni puolustus perustuu oletukseen, että yksittäisiä haavoittuvuuksia löytyy. Vaikutus syntyy, kun ne yhdistetään ketjuksi.</p>
      <h2>Ketjun rakentaminen</h2>
      <p>Etsitään alkupiste (entry), sivuttaisliike (lateral) ja kohde (objective). Tämä määrittää priorisoinnin.</p>
      <p>Tämä lähestymistapa välttää irrallisten CVE-merkintöjen ylikorostamisen.</p>
    `
  }
  ,{
    slug: 'tekoaly-ja-kyberturva',
    title: 'Tekoäly & Kyberturva',
    date: '2025-09-25',
    summary: 'Miten tekoäly tehostaa puolustusta ja hyökkäystä sekä mitä hallittavia riskejä syntyy.',
    tags: ['ai','defense','offensive','automation'],
    body: `
      <p>Tekoäly (AI) ja koneoppiminen ovat kiihdyttäneet sekä puolustuksen että hyökkäyksen tahtia. Organisaatiot hyödyntävät AI:ta lokien korrelaatioon ja anomaliatunnistukseen, samalla kun hyökkääjät automatisoivat reconia, phishing‑sisältöä ja exploit‑ketjujen generointia. Oikein rajattuna AI vähentää kohinaa ja vapauttaa asiantuntijat korkeamman tason analyysiin.</p>
      <h2>Keskeiset hyödyt</h2>
      <ul>
        <li>Automaattinen pattern- ja anomalialuokittelu</li>
        <li>Priorisointi: signaali vs kohina lokimassasta</li>
        <li>Generatiivinen tuki uhkamallinnukseen (hypoteesit)</li>
        <li>Nopeampi triage ja ensivaste</li>
      </ul>
      <h2>Uudet riskit</h2>
      <p>AI-mallit voivat vuotaa prompt-datassa sensitiivisiä arkkitehtuuri- tai tunnistetietoja. Hallitsemattomat integraatiot (shadow AI) kiertävät valvontaa. Lisäksi hallusinointi voi johtaa virheelliseen priorisointiin, jos ihmisen tarkistus puuttuu.</p>
      <h2>Hallintakeinot</h2>
      <p>Rajoita koulutuksessa ja prompttauksessa käytettävä data minimiin, lisää sisäinen hyväksymisprosessi uusille AI-työkaluille ja logita kutsut auditointia varten. Sovi periaatteet: mitä ei koskaan syötetä mallille. Ihmisen validointi säilyy kriittisenä, erityisesti exploit‑todennuksissa.</p>
      <p>Lopputulos: AI vahvistaa kyberturvaa kun se kytketään kuratoituun dataan, selkeään riskimalliin ja ihmisen tekemään viimeiseen arvioon – ilman että päätöksiä delegoidaan mustalle laatikolle.</p>
    `
  }
];

// Shared lightweight escaping utility (used by listing & teaser scripts)
// Attach once; idempotent if this file reloads.
window.PF_UTIL = window.PF_UTIL || {};
if(!window.PF_UTIL.escapeHTML){
  window.PF_UTIL.escapeHTML = function(str){
    return String(str).replace(/[&<>"']/g, function(c){
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]);
    });
  };
}
