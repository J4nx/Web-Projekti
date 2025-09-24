// Dynamic panels for home + services
(function(){
  'use strict';
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k,v] of Object.entries(attrs)) {
      if (v === null || v === undefined) continue;
      if (k === 'class') node.className = v; else if (k === 'html') node.innerHTML = v; else node.setAttribute(k,v);
    }
    children.forEach(c => {
      if (typeof c === 'string') node.appendChild(document.createTextNode(c));
      else if (c) node.appendChild(c);
    });
    return node;
  }

  // Home feature panels
  const homePanels = [
    {
      id: 'why-heading',
      title: 'Miksi me?',
      body: 'Keskitymme löydöksiin, jotka todella vaikuttavat liiketoimintaasi.',
      list: [
        'Priorisoidut korjaussuositukset',
        'Läpinäkyvä metodologia',
        'Nopeat syklit & dev-integraatio'
      ]
    },
    {
      title: 'Metodi',
      body: 'OWASP, MITRE ATT&CK ja reaaliaikainen TTP-seuranta yhdistettynä käytännön hyökkäyssimulaatioon.',
      cta: { href: 'services.html#approach-heading', label: 'Näe prosessi', variant: 'outline' }
    },
    {
      title: 'Tulos',
      body: 'Selkeä raportti, tekniset exploit-detaljit ja liiketoimintavaikutus yhdessä – jotta korjaus etenee.',
      cta: { href: 'contact.html', label: 'Ota yhteyttä', variant: 'outline' }
    }
  ];

  // Service panels
  const servicesPanels = [
    {
      id:'svc-web', title:'Web & API Pentest',
      body:'Kohdennettu hyökkäysanalyysi OWASP Top 10+, liiketoimintalogiikka ja permission bypass.',
      list:['Auth & session','Access control','Business logic','API fuzz & schema'],
      cta:{href:'contact.html',label:'Pyydä tarjous',variant:'outline'}
    },
    {
      id:'svc-cloud', title:'Cloud Security Review',
      body:'IAM-riskit, verkkoeristys, salauspolitiikat ja exposed-resurssit AWS/Azure/GCP.',
      list:['Principle of Least Privilege','Misconfig scanning','Network segmentation','Secrets & storage'],
      cta:{href:'contact.html',label:'Kysy arvio',variant:'outline'}
    },
    {
      id:'svc-internal', title:'Internal Attack Simulation',
      body:'Lateraalinen liike, privilege escalation ja datapolkujen eksfiltraatio realistisilla TTP:illä.',
      list:['AD & identity','Persistence techniques','Privilege escalation','Data exfil paths'],
      cta:{href:'contact.html',label:'Aikatauluta',variant:'outline'}
    },
    {
      id:'svc-cicd', title:'CI/CD Security',
      body:'Pipeline supply chain -riskit, salaisuuksien suojaus ja build integrity.',
      list:['Runner & agent -riskit','Secrets management','Dependency exposure','Artifact integrity'],
      cta:{href:'contact.html',label:'Arvioi pipeline',variant:'outline'}
    },
    {
      id:'svc-retest', title:'Focused Retest',
      body:'Korjausten validointi ja regressioriskien tarkistus. Kevyt ja nopea.',
      list:['Exploit re-run','Patch validation','Regression scan','Status summary'],
      cta:{href:'contact.html',label:'Tilaa retest',variant:'outline'}
    },
    {
      id:'svc-advisory', title:'Security Advisory',
      body:'Ad-hoc tuki arkkitehtuuriin, design review ja roadmapin turvaan.',
      list:['Threat modeling','Design review','Risk workshop','Roadmap maturity'],
      cta:{href:'contact.html',label:'Varaa aika',variant:'outline'}
    }
  ];

  function buildFeatureList(items){
    if(!items) return null;
    const ul = el('ul', { class:'feature-list' });
    items.forEach(text => ul.appendChild(el('li', {}, [text])));
    return ul;
  }

  function buildCTA(cta){
    if(!cta) return null;
    const cls = cta.variant === 'outline' ? 'btn btn-outline-accent btn-sm mt-2' : 'btn btn-accent btn-sm mt-2';
    return el('p', { class:'mb-0' }, [ el('a', { href:cta.href, class:cls }, [cta.label]) ]);
  }

  function buildPanel(panel){
    const container = el('div', { class:'col-md-4' });
    const panelDiv = el('div', { class:'panel h-100', ...(panel.id ? { 'aria-labelledby': panel.id } : {}) });
    const headingTag = 'h3';
    const h = el(headingTag, panel.id ? { id: panel.id } : {}, [panel.title]);
    panelDiv.appendChild(h);
    if(panel.body) panelDiv.appendChild(el('p', { class:'text-soft' }, [panel.body]));
    if(panel.list) panelDiv.appendChild(buildFeatureList(panel.list));
    if(panel.cta) panelDiv.appendChild(buildCTA(panel.cta));
    container.appendChild(panelDiv);
    return container;
  }

  function mountHomePanels(){
    const row = document.querySelector('[data-home-panels]');
    if(!row) return;
    homePanels.forEach(p => row.appendChild(buildPanel(p)));
  }

  function buildServicePanel(p){
    const col = el('div', { class:'col-md-6 col-lg-4' });
    const section = el('section', { class:'panel h-100', 'aria-labelledby': p.id });
    section.appendChild(el('h2', { id:p.id, class:'h4' }, [p.title]));
    section.appendChild(el('p', { class:'text-soft' }, [p.body]));
    if(p.list) section.appendChild(buildFeatureList(p.list));
  if(p.cta) section.appendChild(el('p', { class:'mt-auto mb-0 panel-cta' }, [ el('a', { href:p.cta.href, class:'btn btn-outline-accent btn-sm' }, [p.cta.label]) ]));
    col.appendChild(section);
    return col;
  }

  function mountServicePanels(){
    const container = document.getElementById('services-list');
    if(!container) return;
  // Remove static fallback panels then inject dynamic list
    const fallbacks = container.querySelectorAll('.js-fallback-panel');
    fallbacks.forEach(fb => fb.remove());
  // Defensive clear of residual panels
    container.querySelectorAll('section.panel').forEach(sec => {
      if(!sec.closest('.js-fallback-panel')) sec.remove();
    });
    servicesPanels.forEach(p => container.appendChild(buildServicePanel(p)));
  }

  // Defer until DOM ready
  if(document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { mountHomePanels(); mountServicePanels(); });
  } else {
    mountHomePanels();
    mountServicePanels();
  }
})();
