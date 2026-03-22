'use strict';
/* BuroTech SA — Dashboard Logistique T6 — script.js */

/* ════════════════════════════════════════════════════
   DATA
   ════════════════════════════════════════════════════ */
var D = {
  usines: [
    {n:'Strasbourg',ca:1030.84,qty:1120919},{n:'Lyon',ca:270.44,qty:677580},
    {n:'Nantes',ca:94.12,qty:177545},{n:'Munich',ca:166.29,qty:367624},
    {n:'Hanovre',ca:541.54,qty:514162},{n:'Madrid',ca:177.42,qty:256841},
    {n:'Porto',ca:140.96,qty:243366},{n:'Chine',ca:110.01,qty:667814}
  ],
  pays: [
    {n:'France',ca:449.97},{n:'Allemagne',ca:340.17},{n:'Espagne',ca:204.60},
    {n:'Italie',ca:213.36},{n:'Belgique',ca:163.14},{n:'Portugal',ca:113.33},
    {n:'Irlande',ca:319.05},{n:'Pays-Bas',ca:144.76},{n:'Autres',ca:382.92}
  ],
  gammes: [
    {n:'Sièges - Pleasure',ca:388.37,f:'Sièges'},{n:"Sièges - Let'sGo",ca:260.10,f:'Sièges'},
    {n:'Sièges - DoIt',ca:215.62,f:'Sièges'},{n:'Rgt - UniCurtain',ca:218.67,f:'Rangements'},
    {n:'Rgt - UniPedestal',ca:234.63,f:'Rangements'},{n:'Rgt - UniDoor',ca:115.50,f:'Rangements'},
    {n:'Bur - BeHappy',ca:294.19,f:'Bureaux'},{n:'Bur - FlexFrame',ca:249.13,f:'Bureaux'},
    {n:'Bur - Fusion',ca:190.31,f:'Bureaux'},{n:'Pan - ShareOne',ca:163.59,f:'Panneaux'},
    {n:'Pan - ShareAll',ca:90.20,f:'Panneaux'},{n:'Acc - 1Screen',ca:37.44,f:'Accessoires'},
    {n:'Acc - 2Screens',ca:28.58,f:'Accessoires'},{n:'Acc - FixBoard',ca:14.81,f:'Accessoires'},
    {n:'Acc - MoveBoard',ca:18.94,f:'Accessoires'},{n:'Acc - DeskLight',ca:5.87,f:'Accessoires'},
    {n:'Acc - AtmoLight',ca:4.37,f:'Accessoires'},{n:'Tech - S-App',ca:8.82,f:'Technologies'},
    {n:'Tech - L-App',ca:5.92,f:'Technologies'}
  ],
  /* Coûts T3 v3 mis à jour */
  couts: [
    {label:'Ordo. transports amont',     str:44.64,  lyo:3.70,   nan:null,   mun:null,   han:null,    mad:null,   por:3.86,   opt:36.60,  tot:88.80,    pct:0.0210, cat:'amont'},
    {label:'Transports amont',           str:755.85, lyo:63.90,  nan:null,   mun:null,   han:null,    mad:null,   por:469.37, opt:null,   tot:1289.12,  pct:0.3056, cat:'amont'},
    {label:'Réception mat. & composants',str:302.20, lyo:99.44,  nan:34.82,  mun:81.67,  han:137.08,  mad:47.71,  por:31.03,  opt:null,   tot:733.94,   pct:0.1740, cat:'amont'},
    {label:'Stockage mat. & composants', str:224.81, lyo:78.35,  nan:27.66,  mun:67.21,  han:92.05,   mad:50.67,  por:70.24,  opt:null,   tot:611.00,   pct:0.1448, cat:'amont'},
    {label:'Distribution mat. en usine', str:251.76, lyo:48.29,  nan:19.72,  mun:46.31,  han:78.80,   mad:24.27,  por:16.89,  opt:null,   tot:486.05,   pct:0.1152, cat:'amont'},
    {label:'NC fournisseurs',            str:288.44, lyo:75.67,  nan:26.34,  mun:59.68,  han:194.36,  mad:203.33, por:161.54, opt:null,   tot:1009.36,  pct:0.2393, cat:'amont'},
    {label:'SOUS-TOTAL AMONT',           str:1867.71,lyo:369.35, nan:108.54, mun:254.88, han:502.29,  mad:325.98, por:752.94, opt:36.60,  tot:4218.28,  pct:null,   isSub:true},
    {label:'Réception produits finis',   str:411.01, lyo:117.85, nan:53.39,  mun:156.08, han:159.15,  mad:70.45,  por:48.55,  opt:182.88, tot:1199.35,  pct:null,   cat:'aval'},
    {label:'Stockage produits finis',    str:430.93, lyo:73.88,  nan:56.72,  mun:150.92, han:208.85,  mad:76.13,  por:80.41,  opt:758.84, tot:1836.67,  pct:null,   cat:'aval'},
    {label:'Préparation de commandes',   str:328.65, lyo:97.67,  nan:42.50,  mun:124.39, han:126.99,  mad:56.33,  por:39.39,  opt:1181.30,tot:1997.22,  pct:null,   cat:'aval'},
    {label:'Ordo. transports aval',      str:177.60, lyo:93.60,  nan:46.80,  mun:103.20, han:98.40,   mad:81.60,  por:38.40,  opt:119.22, tot:758.82,   pct:null,   cat:'aval'},
    {label:'Distribution réseaux',       str:null,   lyo:null,   nan:null,   mun:null,   han:null,    mad:null,   por:null,   opt:null,   tot:null,     pct:null,   cat:'aval'},
    {label:'NC clients',                 str:306.67, lyo:209.19, nan:207.20, mun:158.31, han:386.66,  mad:158.35, por:301.94, opt:0,      tot:1728.32,  pct:null,   cat:'aval'},
    {label:'SOUS-TOTAL AVAL',            str:null,   lyo:null,   nan:null,   mun:null,   han:null,    mad:null,   por:null,   opt:null,   tot:null,     pct:null,   isSub:true},
    {label:'TOTAL DES COÛTS',            str:null,   lyo:null,   nan:null,   mun:null,   han:null,    mad:null,   por:null,   opt:null,   tot:null,     pct:null,   isGrd:true}
  ],
  optilog: [
    {produit:'Sièges - DoIt',       france:20943,allemagne:10357,espagne:2330,irlande:7069,total_qty:40699, ca:26.63,pvu:654.75},
    {produit:"Sièges - Let'sGo",    france:7647, allemagne:6210, espagne:2413,irlande:4445,total_qty:20715, ca:17.38,pvu:839.97},
    {produit:'Rgt - UniCurtain',    france:21435,allemagne:23447,espagne:4652,irlande:7176,total_qty:56710, ca:31.50,pvu:555.68},
    {produit:'Rgt - UniPedestal',   france:11815,allemagne:11015,espagne:6193,irlande:9236,total_qty:38259, ca:13.83,pvu:361.84},
    {produit:'Bureaux - Fusion',    france:3035, allemagne:1470, espagne:942, irlande:1414,total_qty:6861,  ca:11.38,pvu:1667.03},
    {produit:'Bureaux - FlexFrame', france:2595, allemagne:1738, espagne:0,   irlande:994, total_qty:5327,  ca:6.81, pvu:1283.65},
    {produit:'Pan - ShareOne',      france:6191, allemagne:9933, espagne:6891,irlande:3025,total_qty:26040, ca:7.73, pvu:297.22},
    {produit:'Pan - ShareAll',      france:283,  allemagne:679,  espagne:0,   irlande:268, total_qty:1230,  ca:1.17, pvu:964.89}
  ],
  scoring: [
    {c:'CAPEX initial',       p:0.15,s1n:7,s1s:1.05,s2n:9,s2s:1.35,s3n:2,s3s:0.30},
    {c:'OPEX annuel',         p:0.15,s1n:7,s1s:1.05,s2n:9,s2s:1.35,s3n:2,s3s:0.30},
    {c:'ETP total 2 hubs',    p:0.05,s1n:6,s1s:0.30,s2n:7,s2s:0.35,s3n:9,s3s:0.45},
    {c:'ETP supprimés vs S1', p:0.05,s1n:5,s1s:0.25,s2n:5,s2s:0.25,s3n:9,s3s:0.45},
    {c:'Économie RH / an',    p:0.13,s1n:2,s1s:0.26,s2n:7,s2s:0.91,s3n:9,s3s:1.17},
    {c:'Gains annuels réels', p:0.12,s1n:4,s1s:0.48,s2n:7,s2s:0.84,s3n:9,s3s:1.08},
    {c:'ROI (années)',        p:0.10,s1n:3,s1s:0.30,s2n:8,s2s:0.80,s3n:8,s3s:0.80},
    {c:'FIFO garanti',        p:0.05,s1n:5,s1s:0.25,s2n:9,s2s:0.45,s3n:9,s3s:0.45},
    {c:'Risque opérationnel', p:0.10,s1n:8,s1s:0.80,s2n:8,s2s:0.80,s3n:5,s3s:0.50},
    {c:'Évolutivité AGV',     p:0.10,s1n:9,s1s:0.90,s2n:7,s2s:0.70,s3n:6,s3s:0.60}
  ],
  perf: [
    {id:'otd', label:'OTD',        sub:'Taux de service',    val:98.5, target:98.5, max:100, inv:false},
    {id:'trs', label:'TRS',        sub:'Rendement usines',   val:85,   target:90,   max:100, inv:false},
    {id:'ncc', label:'NC Clients', sub:'Cible < 1 %',         val:3.7,  target:1.0,  max:5,   inv:true },
    {id:'sap', label:'SAP WM',     sub:'Couverture SI',       val:100,  target:100,  max:100, inv:false},
    {id:'rf',  label:'RF',         sub:'Traçabilité S2',      val:100,  target:100,  max:100, inv:false},
    {id:'ncf', label:'NC Fourn.',  sub:'Cible < 1,5 %',       val:3.5,  target:1.5,  max:5,   inv:true }
  ],
  /* ROI mis à jour — T3 v3 */
  roi: {
    capex: {s1:1415.5,  s2:1136.3,  s3:1617.9},
    opex:  {s1:302.8,   s2:251.0,   s3:208.9},
    etp:   {s1:95.95,   s2:77.76,   s3:36.83},
    gains: {s1:130.0,   s2:871.5,   s3:2966.4},
    roi:   {s1:10.89,   s2:1.30,    s3:0.55},
    ecoRH: {s1:0,       s2:689.7,   s3:2241.5}
  }
};

/* ════════════════════════════════════════════════════
   CHART.JS DEFAULTS
   ════════════════════════════════════════════════════ */
Chart.defaults.color = '#94A3B8';
Chart.defaults.borderColor = '#E2E8F0';
Chart.defaults.font.family = "'Inter',sans-serif";
Chart.defaults.font.size = 11;
Chart.defaults.plugins.legend.labels.boxWidth = 10;
Chart.defaults.plugins.legend.labels.padding = 12;
Chart.defaults.plugins.tooltip.backgroundColor = '#1E293B';
Chart.defaults.plugins.tooltip.titleColor = '#F1F5F9';
Chart.defaults.plugins.tooltip.bodyColor = '#CBD5E1';
Chart.defaults.plugins.tooltip.borderColor = '#334155';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.cornerRadius = 6;

var PAL = ['#2D9CDB','#F72585','#0CC0B4','#F59E0B','#8B5CF6','#10B981','#60A5FA','#F472B6','#34D399','#FBBF24'];
var FC = {Sièges:'#2D9CDB',Rangements:'#F72585',Bureaux:'#0CC0B4',Panneaux:'#8B5CF6',Accessoires:'#F59E0B',Technologies:'#10B981'};
var CHS = {};
function mkC(id, cfg) {
  if (CHS[id]) { CHS[id].destroy(); }
  var el = document.getElementById(id);
  if (!el) return;
  CHS[id] = new Chart(el.getContext('2d'), cfg);
}

/* ════════════════════════════════════════════════════
   NAVIGATION
   ════════════════════════════════════════════════════ */
var pageLabels = {overview:'Vue d\'ensemble',couts:'Coûts logistiques',scenarios:'Scénarios & ROI',optilog:'OptiLog 3PL',import:'Import Excel'};
function goPage(name) {
  document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('active'); });
  document.querySelectorAll('.ib[data-p]').forEach(function(b){ b.classList.toggle('active', b.dataset.p === name); });
  document.querySelectorAll('.tt').forEach(function(t){ t.classList.toggle('active', t.dataset.p === name); });
  var pg = document.getElementById('page-' + name);
  if (pg) pg.classList.add('active');
  document.getElementById('tn-lbl').textContent = pageLabels[name] || name;
}
document.querySelectorAll('.ib[data-p]').forEach(function(b){ b.addEventListener('click', function(){ goPage(this.dataset.p); }); });
document.querySelectorAll('.tt').forEach(function(t){ t.addEventListener('click', function(){ goPage(this.dataset.p); }); });
document.getElementById('tn-date').textContent = new Date().toLocaleDateString('fr-FR',{weekday:'short',day:'2-digit',month:'short',year:'numeric'});

/* ════════════════════════════════════════════════════
   PERFORMANCE OPÉRATIONNELLE
   1 jauge + liste déroulante (comme CA par Gamme)
   ════════════════════════════════════════════════════ */
function buildPerf() {
  var wrap = document.getElementById('perf-wrap');
  if (!wrap) return;

  /* ── Géométrie demi-cercle ──
     ViewBox 220×130, CX=110 CY=115, R=90
     180°=gauche(0%), 0°=droite(100%)
  */
  var W=220, H=130, CX=110, CY=115, R=90, SW=16;

  function rad(d)    { return d * Math.PI / 180; }
  function ptXY(r,d) { return {x:+(CX+r*Math.cos(rad(d))).toFixed(2), y:+(CY+r*Math.sin(rad(d))).toFixed(2)}; }
  function arcStr(r,d1,d2) {
    var a=ptXY(r,d1), b=ptXY(r,d2);
    return 'M'+a.x+','+a.y+' A'+r+','+r+' 0 '+(Math.abs(d2-d1)>180?1:0)+' 1 '+b.x+','+b.y;
  }

  /* Ticks de graduation — arc supérieur (180°→360° en montant) */
  function mkTicks() {
    var out = '';
    for (var i=0; i<=10; i++) {
      var deg = 180 + 18*i;          /* 180→198→...→360 = arc du haut */
      var maj = (i%5===0);
      var r1  = R + SW*0.5 + (maj?2:1);
      var r2  = R + SW*0.5 + (maj?9:6);
      var p1  = ptXY(r1, deg), p2 = ptXY(r2, deg);
      out += '<line x1="'+p1.x+'" y1="'+p1.y+'" x2="'+p2.x+'" y2="'+p2.y+'" stroke="'+(maj?'#94A3B8':'#CBD5E1')+'" stroke-width="'+(maj?'1.5':'0.8')+'"/>';
    }
    return out;
  }

  /* Construit le SVG pour un indicateur donné */
  function makeSVG(g) {
    var ratio  = g.inv ? Math.max(0.02, Math.min(0.98, 1-g.val/g.max))    : Math.max(0.02, Math.min(0.98, g.val/g.max));
    var tRatio = g.inv ? Math.max(0.02, Math.min(0.98, 1-g.target/g.max)) : Math.max(0.02, Math.min(0.98, g.target/g.max));

    /* Couleur selon zone */
    var col;
    if (g.inv) col = ratio < 0.33 ? '#10B981' : ratio < 0.67 ? '#F59E0B' : '#EF4444';
    else       col = ratio < 0.33 ? '#EF4444' : ratio < 0.67 ? '#F59E0B' : '#10B981';

    /* Couleurs des 3 zones */
    var z1 = g.inv ? '#10B981' : '#EF4444';
    var z2 = '#F59E0B';
    var z3 = g.inv ? '#EF4444' : '#10B981';

    var dv = (g.val%1===0 ? g.val.toFixed(0) : g.val.toFixed(1)) + '%';

    /* Tick cible — sur l'arc supérieur */
    var tDeg = 180 + 180*tRatio;
    var tp1  = ptXY(R-SW*0.5-3, tDeg), tp2 = ptXY(R+SW*0.5+4, tDeg);

    /* Arc longueur pour animation */
    var full = +(Math.PI*R).toFixed(2);
    var gap  = +(full*(1-ratio)).toFixed(2);

    /* Labels % extérieurs — sur l'arc supérieur */
    var LR = R + SW*0.5 + 14;
    var pcts = [[0,'0%'],[0.25,'25%'],[0.5,'50%'],[0.75,'75%'],[1,'100%']];
    var pctHtml = '';
    for (var pi=0; pi<pcts.length; pi++) {
      var pd  = 180 + 180*pcts[pi][0];   /* 180→270→360 */
      var tp  = ptXY(LR, pd);
      var anc = pi===0?'end':pi===4?'start':'middle';
      pctHtml += '<text x="'+tp.x+'" y="'+(tp.y+1)+'" text-anchor="'+anc+'" dominant-baseline="middle" font-family="IBM Plex Mono,monospace" font-size="8" fill="#64748B">'+pcts[pi][1]+'</text>';
    }

    /* Labels dans les zones — centrés sur l'arc supérieur */
    var zl = [
      {d:210, t: g.inv?'OK':'Faible'},
      {d:270, t:'Moyen'},
      {d:330, t: g.inv?'Élevé':'Élevé'}
    ];
    var zlHtml = '';
    for (var zi=0; zi<zl.length; zi++) {
      var zp = ptXY(R, zl[zi].d);
      zlHtml += '<text x="'+zp.x+'" y="'+(zp.y+1)+'" text-anchor="middle" dominant-baseline="middle" font-family="Inter,sans-serif" font-weight="800" font-size="8" fill="white">'+zl[zi].t+'</text>';
    }

    /* Aiguille — rotation POSITIVE = sens horaire = gauche→haut→droite ✓ */
    var tip = ptXY(R-SW-6, 180);
    var bl  = ptXY(5, 270), br = ptXY(5, 90);
    var ndl = 'M'+tip.x+','+tip.y+' L'+bl.x+','+bl.y+' L'+br.x+','+br.y+' Z';
    var rot = +(180*ratio);   /* +0°=gauche(0%), +90°=haut(50%), +180°=droite(100%) */

    /* Séparateurs blancs entre zones — sur l'arc supérieur */
    var sp1a=ptXY(R-SW*0.5-2,240), sp1b=ptXY(R+SW*0.5+3,240);
    var sp2a=ptXY(R-SW*0.5-2,300), sp2b=ptXY(R+SW*0.5+3,300);

    var s = [];
    s.push('<svg viewBox="0 0 '+W+' 155" xmlns="http://www.w3.org/2000/svg">');
    s.push('<defs><filter id="pf"><feDropShadow dx="0" dy="1" stdDeviation="2" flood-color="'+col+'" flood-opacity="0.3"/></filter></defs>');

    /* Fond gris — arc supérieur */
    s.push('<path d="'+arcStr(R,180,0)+'" fill="none" stroke="#EEF2F8" stroke-width="'+(SW+6)+'" stroke-linecap="round"/>');

    /* Zones colorées sur l'arc supérieur :
       Zone 1 : 180→240 (gauche→haut-gauche)
       Zone 2 : 240→300 (haut-gauche→haut-droite)
       Zone 3 : 300→360 (haut-droite→droite)   */
    s.push('<path d="'+arcStr(R,180,240)+'" fill="none" stroke="'+z1+'" stroke-width="'+SW+'" opacity="0.85" stroke-linecap="round"/>');
    s.push('<path d="'+arcStr(R,240,300)+'" fill="none" stroke="'+z2+'" stroke-width="'+SW+'" opacity="0.85"/>');
    s.push('<path d="'+arcStr(R,300,360)+'" fill="none" stroke="'+z3+'" stroke-width="'+SW+'" opacity="0.85" stroke-linecap="round"/>');

    /* Séparateurs */
    s.push('<line x1="'+sp1a.x+'" y1="'+sp1a.y+'" x2="'+sp1b.x+'" y2="'+sp1b.y+'" stroke="white" stroke-width="3"/>');
    s.push('<line x1="'+sp2a.x+'" y1="'+sp2a.y+'" x2="'+sp2b.x+'" y2="'+sp2b.y+'" stroke="white" stroke-width="3"/>');

    /* Arc valeur animé — même chemin que le fond, monte vers le haut */
    s.push('<path d="'+arcStr(R,180,0)+'" fill="none" stroke="'+col+'" stroke-width="'+SW+'" stroke-linecap="round" filter="url(#pf)"');
    s.push(' class="parc" data-gap="'+gap+'" style="stroke-dasharray:'+full+';stroke-dashoffset:'+full+';transition:stroke-dashoffset 1.4s cubic-bezier(0.34,1.05,0.64,1);"/>');

    /* Labels zones */
    s.push(zlHtml);

    /* Ticks + % */
    s.push(mkTicks());
    s.push(pctHtml);

    /* Tick cible */
    s.push('<line x1="'+tp1.x+'" y1="'+tp1.y+'" x2="'+tp2.x+'" y2="'+tp2.y+'" stroke="#1E293B" stroke-width="2" stroke-linecap="round" stroke-dasharray="3,2" opacity="0.5"/>');

    /* Aiguille */
    s.push('<g class="pndl" style="transform-origin:'+CX+'px '+CY+'px;transition:transform 1.5s cubic-bezier(0.34,1.05,0.64,1);" data-rot="'+rot+'">');
    s.push('<path d="'+ndl+'" fill="#1E293B" opacity="0.9"/>');
    s.push('</g>');

    /* Hub */
    s.push('<circle cx="'+CX+'" cy="'+CY+'" r="9" fill="white" stroke="#D1D5DB" stroke-width="2"/>');
    s.push('<circle cx="'+CX+'" cy="'+CY+'" r="4.5" fill="'+col+'"/>');

    /* Valeur — placée SOUS le hub, hors de la zone aiguille */
    s.push('<text x="'+CX+'" y="'+(CY+30)+'" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="28" fill="'+col+'">'+dv+'</text>');

    /* Cible */
    s.push('<text x="'+CX+'" y="'+(CY+44)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="9" fill="#94A3B8">Cible : '+(g.inv?'<':'≥')+' '+(g.target%1===0?g.target.toFixed(0):g.target.toFixed(1))+'%</text>');

    s.push('</svg>');
    return s.join('');
  }

  /* Anime l'arc + aiguille */
  function animate() {
    var arc = wrap.querySelector('.parc');
    var ndl = wrap.querySelector('.pndl');
    if (arc) arc.style.strokeDashoffset = arc.dataset.gap;
    if (ndl) { setTimeout(function(){ ndl.style.transform='rotate('+ndl.dataset.rot+'deg)'; }, 50); }
  }

  /* Rendu initial */
  var sel = document.getElementById('sel-perf');
  function render() {
    var idx = sel ? parseInt(sel.value, 10) : 0;
    var g   = D.perf[idx];
    var svgEl = wrap.querySelector('.perf-svg-wrap');
    if (svgEl) {
      svgEl.innerHTML = makeSVG(g);
    }
    /* Reset puis animate */
    var arc = wrap.querySelector('.parc');
    if (arc) { arc.style.transition='none'; arc.style.strokeDashoffset = arc.dataset.gap; }
    requestAnimationFrame(function(){
      setTimeout(function(){
        var arc2 = wrap.querySelector('.parc');
        var ndl2 = wrap.querySelector('.pndl');
        if (arc2) { arc2.style.transition='stroke-dashoffset 1.4s cubic-bezier(0.34,1.05,0.64,1)'; arc2.style.strokeDashoffset = arc2.dataset.gap; }
        if (ndl2) { ndl2.style.transition='transform 1.5s cubic-bezier(0.34,1.05,0.64,1)'; ndl2.style.transform='rotate('+ndl2.dataset.rot+'deg)'; }
      }, 60);
    });
  }

  wrap.innerHTML = '<div class="perf-svg-wrap">' + makeSVG(D.perf[0]) + '</div>';
  if (sel) { sel.addEventListener('change', render); }
  setTimeout(animate, 100);
}


/* ════════════════════════════════════════════════════
   CHARTS
   ════════════════════════════════════════════════════ */
function buildUsines() {
  var data = D.usines;
  mkC('ch-usines', {
    type: 'bar',
    data: {
      labels: data.map(function(u){ return u.n; }),
      datasets: [{
        label: 'CA (M€)', data: data.map(function(u){ return u.ca; }),
        backgroundColor: data.map(function(_,i){ return PAL[i % PAL.length] + 'BB'; }),
        borderColor: data.map(function(_,i){ return PAL[i % PAL.length]; }),
        borderWidth: 1.5, borderRadius: 5,
        hoverBackgroundColor: data.map(function(_,i){ return PAL[i % PAL.length]; })
      }]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins: { legend:{display:false},
        tooltip:{callbacks:{label:function(c){ return ' CA : ' + c.parsed.y.toFixed(2) + ' M€'; },
          afterLabel:function(c){ return ' QTY : ' + data[c.dataIndex].qty.toLocaleString('fr-FR') + ' UVC'; }}}
      },
      scales: {
        x:{grid:{display:false},ticks:{font:{size:10}}},
        y:{grid:{color:'#F1F5F9'},ticks:{callback:function(v){ return v + ' M€'; }}}
      }
    }
  });
}

function buildPays() {
  mkC('ch-pays', {
    type: 'doughnut',
    data: {
      labels: D.pays.map(function(p){ return p.n; }),
      datasets: [{data:D.pays.map(function(p){ return p.ca; }),
        backgroundColor:PAL.map(function(c){ return c+'CC'; }),
        borderColor:'#FFFFFF', borderWidth:2, hoverOffset:6}]
    },
    options:{responsive:true,maintainAspectRatio:false,cutout:'68%',
      plugins:{legend:{position:'bottom',labels:{font:{size:10},padding:8}},
        tooltip:{callbacks:{label:function(c){
          var tot = D.pays.reduce(function(s,p){ return s+p.ca; },0);
          return ' ' + c.label + ' : ' + c.parsed.toFixed(2) + ' M€ (' + (c.parsed/tot*100).toFixed(1) + '%)';
        }}}}}
  });
}

function buildAmontAval(id) {
  mkC(id, {
    type:'doughnut',
    data:{labels:['Logistique Amont','Logistique Aval'],
      datasets:[{data:[4218,47623],
        backgroundColor:['#2D9CDB'+'CC','#F72585'+'CC'],
        borderColor:'#FFFFFF',borderWidth:2,hoverOffset:6}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:'68%',
      plugins:{legend:{position:'bottom',labels:{font:{size:10}}},
        tooltip:{callbacks:{label:function(c){ return ' ' + c.label + ' : ' + c.parsed.toLocaleString('fr-FR') + ' K€ (' + (c.parsed/51741*100).toFixed(1) + '%)'; }}}}}
  });
}

function buildGammes(filter) {
  var data = filter === 'all' ? D.gammes : D.gammes.filter(function(g){ return g.f === filter; });
  mkC('ch-gammes', {
    type:'bar',
    data:{labels:data.map(function(g){ return g.n; }),
      datasets:[{label:'CA (M€)',data:data.map(function(g){ return g.ca; }),
        backgroundColor:data.map(function(g){ return (FC[g.f]||'#2D9CDB')+'99'; }),
        borderColor:data.map(function(g){ return FC[g.f]||'#2D9CDB'; }),
        borderWidth:1.5,borderRadius:4,
        hoverBackgroundColor:data.map(function(g){ return FC[g.f]||'#2D9CDB'; })}]},
    options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false},tooltip:{callbacks:{label:function(c){ return ' ' + c.parsed.x.toFixed(2) + ' M€'; }}}},
      scales:{x:{grid:{color:'#F1F5F9'},ticks:{callback:function(v){ return v + ' M€'; }}},y:{grid:{display:false},ticks:{font:{size:10}}}}}
  });
}
document.getElementById('sel-gamme').addEventListener('change', function(){ buildGammes(this.value); });

function buildScores() {
  mkC('ch-scores', {
    type:'bar',
    data:{labels:['S1 Manuel','S2 Performant','S3 Excellence'],
      datasets:[{label:'Score /10',data:[5.64,7.80,6.10],
        backgroundColor:['#94A3B8'+'99','#10B981'+'CC','#F59E0B'+'99'],
        borderColor:['#94A3B8','#10B981','#F59E0B'],
        borderWidth:1.5,borderRadius:6}]},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false},tooltip:{callbacks:{label:function(c){ return ' Score : ' + c.parsed.y.toFixed(2) + ' / 10'; }}}},
      scales:{x:{grid:{display:false}},y:{min:0,max:10,grid:{color:'#F1F5F9'},ticks:{stepSize:2}}}}
  });
}

function buildETP() {
  mkC('ch-etp', {
    type:'bar',
    data:{labels:['S1 Manuel','S2 Performant','S3 Excellence'],
      datasets:[
        {label:'ETP total',data:[95.9,82.3,68.7],
          backgroundColor:['#2D9CDB'+'99','#10B981'+'CC','#0CC0B4'+'99'],
          borderColor:['#2D9CDB','#10B981','#0CC0B4'],borderWidth:1.5,borderRadius:4},
        {label:'ETP supprimés vs S1',data:[0,13.6,27.3],
          backgroundColor:['#94A3B8'+'44','#F72585'+'88','#F72585'+'CC'],
          borderColor:['#94A3B8','#F72585','#F72585'],borderWidth:1.5,borderRadius:4}
      ]},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{position:'bottom',labels:{font:{size:10}}}},
      scales:{x:{grid:{display:false}},y:{grid:{color:'#F1F5F9'}}}}
  });
}

function buildOptSplit(id) {
  mkC(id, {
    type:'doughnut',
    data:{labels:['Manufacturés Internet','Accessoires (tous canaux)'],
      datasets:[{data:[195841,667814],
        backgroundColor:['#2D9CDB'+'CC','#F72585'+'CC'],
        borderColor:'#FFFFFF',borderWidth:2,hoverOffset:6}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:'68%',
      plugins:{legend:{position:'bottom',labels:{font:{size:10}}},
        tooltip:{callbacks:{label:function(c){ return ' ' + c.label + ' : ' + c.parsed.toLocaleString('fr-FR') + ' UVC'; }}}}}
  });
}

function buildCouts() {
  var rows = D.couts.filter(function(r){ return !r.isSub && !r.isGrd; });
  mkC('ch-couts', {
    type:'bar',
    data:{labels:rows.map(function(r){ return r.label.length>38?r.label.slice(0,38)+'…':r.label; }),
      datasets:[{label:'K€',data:rows.map(function(r){ return r.tot; }),
        backgroundColor:rows.map(function(r){ return r.tot>10000?'#F72585BB':r.tot>1000?'#8B5CF699':'#2D9CDB99'; }),
        borderColor:rows.map(function(r){ return r.tot>10000?'#F72585':r.tot>1000?'#8B5CF6':'#2D9CDB'; }),
        borderWidth:1.5,borderRadius:3}]},
    options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false},tooltip:{callbacks:{label:function(c){ return ' ' + c.parsed.x.toLocaleString('fr-FR',{minimumFractionDigits:2}) + ' K€'; }}}},
      scales:{x:{grid:{color:'#F1F5F9'},ticks:{callback:function(v){ return v>=1000?(v/1000).toFixed(0)+'M':v; }}},y:{grid:{display:false},ticks:{font:{size:9.5}}}}}
  });
}

function buildScenarios() {
  mkC('ch-scen', {
    type:'bar',
    data:{labels:['CAPEX (K€)','OPEX/an (K€)','Personnel (K€/an)','Gains réels/an (K€)'],
      datasets:[
        {label:'S1 Manuel',      data:[D.roi.capex.s1,D.roi.opex.s1,D.roi.etp.s1*38.6,D.roi.gains.s1], backgroundColor:'#94A3B899',borderColor:'#94A3B8',borderWidth:1.5,borderRadius:3},
        {label:'S2 Performant ★',data:[D.roi.capex.s2,D.roi.opex.s2,D.roi.etp.s2*38.6,D.roi.gains.s2], backgroundColor:'#2D9CDBCC',borderColor:'#2D9CDB',borderWidth:2,borderRadius:3},
        {label:'S3 Excellence',  data:[D.roi.capex.s3,D.roi.opex.s3,D.roi.etp.s3*38.6,D.roi.gains.s3], backgroundColor:'#F72585BB',borderColor:'#F72585',borderWidth:1.5,borderRadius:3}
      ]},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{position:'top',labels:{color:'#475569',font:{size:11}}}},
      scales:{x:{grid:{display:false},ticks:{color:'#94A3B8'}},
        y:{grid:{color:'#F1F5F9'},ticks:{color:'#94A3B8',callback:function(v){ return v.toLocaleString('fr-FR'); }}}}}
  });
}

function buildRadar() {
  var labs = D.scoring.map(function(s){ return s.c.length>14?s.c.slice(0,14)+'…':s.c; });
  mkC('ch-radar', {
    type:'radar',
    data:{labels:labs,datasets:[
      {label:'S1',data:D.scoring.map(function(s){ return s.s1n; }),borderColor:'#94A3B8CC',backgroundColor:'#94A3B818',pointBackgroundColor:'#94A3B8',borderWidth:1.5,pointRadius:3},
      {label:'S2 ★',data:D.scoring.map(function(s){ return s.s2n; }),borderColor:'#2D9CDB',backgroundColor:'#2D9CDB22',pointBackgroundColor:'#2D9CDB',borderWidth:2.5,pointRadius:4},
      {label:'S3',data:D.scoring.map(function(s){ return s.s3n; }),borderColor:'#F72585CC',backgroundColor:'#F7258518',pointBackgroundColor:'#F72585',borderWidth:1.5,pointRadius:3}
    ]},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{position:'bottom',labels:{color:'#475569',font:{size:10}}}},
      scales:{r:{min:0,max:10,grid:{color:'#E2E8F0'},ticks:{stepSize:2,color:'#94A3B8',backdropColor:'transparent',font:{size:8}},pointLabels:{color:'#64748B',font:{size:9}}}}}
  });
}

function buildOptManuf() {
  mkC('ch-optm', {
    type:'bar',
    data:{labels:D.optilog.map(function(d){ return d.produit; }),
      datasets:[{label:'UVC',data:D.optilog.map(function(d){ return d.total_qty; }),
        backgroundColor:PAL.map(function(c){ return c+'BB'; }),borderColor:PAL,borderWidth:1.5,borderRadius:4}]},
    options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false},tooltip:{callbacks:{label:function(c){ return ' ' + c.parsed.x.toLocaleString('fr-FR') + ' UVC'; },afterLabel:function(c){ return 'CA : ' + D.optilog[c.dataIndex].ca.toFixed(2) + ' M€'; }}}},
      scales:{x:{grid:{color:'#F1F5F9'},ticks:{callback:function(v){ return v>=1000?(v/1000).toFixed(0)+'k':v; }}},y:{grid:{display:false},ticks:{font:{size:10}}}}}
  });
}

/* ════════════════════════════════════════════════════
   TABLES
   ════════════════════════════════════════════════════ */
function fmt(v) {
  if (v == null) return '<span class="nil">—</span>';
  return v.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
}

/* Costs table */
var cSort = {f:'tot',d:-1}, cQ = '';
function renderCosts() {
  var tbody = document.getElementById('tb-costs');
  if (!tbody) return;
  var rows = D.couts.filter(function(r){ return !r.isSub && !r.isGrd; });
  var subs = D.couts.filter(function(r){ return r.isSub; });
  var grds = D.couts.filter(function(r){ return r.isGrd; });
  if (cQ) rows = rows.filter(function(r){ return r.label.toLowerCase().indexOf(cQ.toLowerCase()) >= 0; });
  rows.sort(function(a,b){
    var av = a[cSort.f] != null ? a[cSort.f] : -Infinity;
    var bv = b[cSort.f] != null ? b[cSort.f] : -Infinity;
    return typeof av === 'string' ? cSort.d * av.localeCompare(bv) : cSort.d * (av - bv);
  });
  function mkRow(r, cls) {
    return '<tr class="' + (cls||'') + '">' +
      '<td class="lbl">' + r.label + '</td>' +
      '<td class="num">' + fmt(r.str) + '</td><td class="num">' + fmt(r.lyo) + '</td>' +
      '<td class="num">' + fmt(r.nan) + '</td><td class="num">' + fmt(r.mun) + '</td>' +
      '<td class="num">' + fmt(r.han) + '</td><td class="num">' + fmt(r.mad) + '</td>' +
      '<td class="num">' + fmt(r.por) + '</td><td class="num">' + fmt(r.opt) + '</td>' +
      '<td class="num hl">' + fmt(r.tot) + '</td>' +
      '<td class="num">' + (r.pct != null ? (r.pct*100).toFixed(2) + ' %' : '<span class="nil">—</span>') + '</td>' +
      '</tr>';
  }
  tbody.innerHTML = rows.map(function(r){ return mkRow(r); }).join('') +
    subs.map(function(r){ return mkRow(r,'tr-sub'); }).join('') +
    grds.map(function(r){ return mkRow(r,'tr-grd'); }).join('');
}
document.querySelectorAll('#tbl-costs th.srt').forEach(function(th){
  th.addEventListener('click', function(){
    var m = {label:'label',str:'str',lyo:'lyo',nan:'nan',mun:'mun',han:'han',mad:'mad',por:'por',opt:'opt',tot:'tot',pct:'pct'};
    var f = m[this.dataset.s] || this.dataset.s;
    if (cSort.f === f) cSort.d *= -1; else { cSort.f = f; cSort.d = -1; }
    document.querySelectorAll('#tbl-costs th').forEach(function(h){ h.classList.remove('sa','sd'); });
    this.classList.add(cSort.d === 1 ? 'sa' : 'sd');
    renderCosts();
  });
});
document.getElementById('s-costs').addEventListener('input', function(){ cQ = this.value; renderCosts(); });

/* OptiLog table */
var oSort = {f:'total_qty',d:-1}, oQ = '';
function renderOpt() {
  var tbody = document.getElementById('tb-opt');
  if (!tbody) return;
  var rows = D.optilog.slice();
  if (oQ) rows = rows.filter(function(r){ return r.produit.toLowerCase().indexOf(oQ.toLowerCase()) >= 0; });
  rows.sort(function(a,b){
    var av = a[oSort.f], bv = b[oSort.f];
    return typeof av === 'string' ? oSort.d * av.localeCompare(bv) : oSort.d * (av - bv);
  });
  var tot = D.optilog.reduce(function(s,r){ return s + r.total_qty; }, 0);
  tbody.innerHTML = rows.map(function(r){
    return '<tr><td class="lbl">' + r.produit + '</td>' +
      '<td class="num">' + r.france.toLocaleString('fr-FR') + '</td>' +
      '<td class="num">' + r.allemagne.toLocaleString('fr-FR') + '</td>' +
      '<td class="num">' + r.espagne.toLocaleString('fr-FR') + '</td>' +
      '<td class="num">' + r.irlande.toLocaleString('fr-FR') + '</td>' +
      '<td class="num hl">' + r.total_qty.toLocaleString('fr-FR') + '</td>' +
      '<td class="num">' + r.ca.toFixed(2) + '</td>' +
      '<td class="num">' + r.pvu.toLocaleString('fr-FR',{minimumFractionDigits:2}) + '</td></tr>';
  }).join('') +
  '<tr class="tr-sub"><td class="lbl">TOTAL MANUFACTURÉS INTERNET</td><td class="num" colspan="4"></td>' +
  '<td class="num hl">' + tot.toLocaleString('fr-FR') + '</td><td class="num">116.43</td><td class="num">—</td></tr>';
}
document.querySelectorAll('#tbl-opt th.srt').forEach(function(th){
  th.addEventListener('click', function(){
    var f = this.dataset.s;
    if (oSort.f === f) oSort.d *= -1; else { oSort.f = f; oSort.d = -1; }
    document.querySelectorAll('#tbl-opt th').forEach(function(h){ h.classList.remove('sa','sd'); });
    this.classList.add(oSort.d === 1 ? 'sa' : 'sd');
    renderOpt();
  });
});
document.getElementById('s-opt').addEventListener('input', function(){ oQ = this.value; renderOpt(); });

/* Scoring table */
function renderScoring() {
  var tbody = document.getElementById('tb-scoring');
  if (!tbody) return;
  var t1=0,t2=0,t3=0;
  D.scoring.forEach(function(s){ t1+=s.s1s; t2+=s.s2s; t3+=s.s3s; });
  tbody.innerHTML = D.scoring.map(function(s){
    return '<tr><td class="lbl">' + s.c + '</td>' +
      '<td class="num">' + (s.p*100).toFixed(0) + ' %</td>' +
      '<td class="num">' + s.s1n + '</td><td class="num">' + s.s1s.toFixed(2) + '</td>' +
      '<td class="num s2col">' + s.s2n + '</td><td class="num s2col">' + s.s2s.toFixed(2) + '</td>' +
      '<td class="num">' + s.s3n + '</td><td class="num">' + s.s3s.toFixed(2) + '</td></tr>';
  }).join('') +
  '<tr class="tr-sub tr-tot"><td class="lbl">TOTAL GÉNÉRAL</td><td class="num">100 %</td>' +
  '<td class="num">—</td><td class="num">' + t1.toFixed(2) + '</td>' +
  '<td class="num s2col">—</td><td class="num s2col"><strong>' + t2.toFixed(2) + ' ★</strong></td>' +
  '<td class="num">—</td><td class="num">' + t3.toFixed(2) + '</td></tr>' +
  '<tr class="tr-sub"><td class="lbl">CLASSEMENT</td><td class="num">—</td>' +
  '<td class="num">3e/3</td><td class="num">—</td>' +
  '<td class="num s2col">1er/3 ★</td><td class="num s2col">—</td>' +
  '<td class="num">2e/3</td><td class="num">—</td></tr>';
}

/* ════════════════════════════════════════════════════
   IMPORT EXCEL
   ════════════════════════════════════════════════════ */
var impData = [], impPage = 1, impCharts = {};
var PS = 20;
var dropA = document.getElementById('drop-area');
var fInp  = document.getElementById('file-input');

document.getElementById('btn-import').addEventListener('click', function(){ fInp.click(); });
fInp.addEventListener('change', function(e){ doFile(e.target.files[0]); });
dropA.addEventListener('dragover', function(e){ e.preventDefault(); dropA.classList.add('drag-over'); });
dropA.addEventListener('dragleave', function(){ dropA.classList.remove('drag-over'); });
dropA.addEventListener('drop', function(e){ e.preventDefault(); dropA.classList.remove('drag-over'); doFile(e.dataTransfer.files[0]); });

function showErr(m){ var b=document.getElementById('bn-err'); document.getElementById('bn-etxt').textContent=m; b.hidden=false; setTimeout(function(){ b.hidden=true; },6000); }
function showOk(m) { var b=document.getElementById('bn-ok');  document.getElementById('bn-otxt').textContent=m; b.hidden=false; setTimeout(function(){ b.hidden=true; },5000); }

function doFile(file) {
  if (!file) return;
  if (!file.name.match(/\.(xlsx|xls)$/i)) { showErr('Format invalide — utilisez .xlsx ou .xls'); return; }
  document.getElementById('lmask').hidden = false;
  var r = new FileReader();
  r.onload = function(e) {
    try {
      var wb = XLSX.read(e.target.result, {type:'array',cellDates:true});
      var raw = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {raw:false,defval:''});
      if (!raw.length) throw new Error('Fichier vide');
      var data = raw.map(function(row){
        var n = {};
        Object.keys(row).forEach(function(k){
          var nk = k.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'_').replace(/[^a-z0-9_]/g,'');
          n[nk] = row[k];
        });
        return n;
      });
      impData = data;
      processImport(data);
      goPage('import');
      showOk(file.name + ' — ' + data.length + ' lignes chargées');
    } catch(err) { showErr('Erreur : ' + err.message); }
    finally { document.getElementById('lmask').hidden = true; }
  };
  r.onerror = function(){ showErr('Impossible de lire le fichier'); document.getElementById('lmask').hidden=true; };
  r.readAsArrayBuffer(file);
}

function col(data) {
  var args = Array.prototype.slice.call(arguments, 1);
  var keys = Object.keys(data[0] || {});
  for (var i=0; i<args.length; i++) {
    var found = keys.find(function(k){ return k.indexOf(args[i]) >= 0; });
    if (found) return found;
  }
  return null;
}
function pn(v){ return parseFloat((''+v).replace(/\s/g,'').replace(',','.')) || 0; }

function processImport(data) {
  var qC=col(data,'quantit','qty'), sC=col(data,'stock'), lC=col(data,'livr'),
      dC=col(data,'delai'), dtC=col(data,'date'), pC=col(data,'produit','product');
  var nb = data.length;
  var livres = lC ? data.filter(function(r){ var v=(''+r[lC]).toLowerCase(); return ['oui','yes','1','true'].indexOf(v)>=0; }).length : nb;
  var tSrv = livres/nb*100, tRup = 100-tSrv;
  var stocks = sC ? data.map(function(r){ return pn(r[sC]); }).filter(function(v){ return v>0; }) : [];
  var sMoy = stocks.length ? stocks.reduce(function(a,b){ return a+b; })/stocks.length : 0;
  var totQ = qC ? data.reduce(function(s,r){ return s+pn(r[qC]); },0) : nb;
  var rot = sMoy > 0 ? totQ/sMoy : 0;
  var delais = dC ? data.map(function(r){ return pn(r[dC]); }).filter(function(v){ return v>0; }) : [];
  var dMoy = delais.length ? delais.reduce(function(a,b){ return a+b; })/delais.length : 0;

  document.getElementById('i-srv').textContent = lC ? tSrv.toFixed(1)+'%' : '—';
  document.getElementById('i-rup').textContent = lC ? tRup.toFixed(1)+'%' : '—';
  document.getElementById('i-stk').textContent = sC ? Math.round(sMoy).toLocaleString('fr-FR') : '—';
  document.getElementById('i-rot').textContent = (sC&&qC) ? rot.toFixed(2)+'×' : '—';
  document.getElementById('i-del').textContent = dC ? dMoy.toFixed(1)+' j' : '—';
  document.getElementById('i-nb').textContent  = nb.toString();
  document.getElementById('imp-res').hidden = false;

  buildImpProd(data,pC,qC);
  buildImpTypes(data,pC);
  buildImpTime(data,dtC,qC,lC,pC);
  buildImpTable(data);

  if (pC) {
    var prods = [];
    data.forEach(function(r){ if (r[pC] && prods.indexOf(r[pC])<0) prods.push(r[pC]); });
    prods.sort();
    var sel = document.getElementById('i-sel');
    sel.innerHTML = '<option value="all">Tous produits</option>' + prods.map(function(p){ return '<option value="'+p+'">'+p+'</option>'; }).join('');
    sel.addEventListener('change', function(){ buildImpTime(data,dtC,qC,lC,pC); });
  }
  document.getElementById('i-from').addEventListener('change', function(){ buildImpTime(data,dtC,qC,lC,pC); });
  document.getElementById('i-to').addEventListener('change', function(){ buildImpTime(data,dtC,qC,lC,pC); });
}

function buildImpProd(data,pC,qC) {
  if (!pC) return;
  var agg = {};
  data.forEach(function(r){ var p=r[pC]||'?'; agg[p]=(agg[p]||0)+(qC?pn(r[qC]):1); });
  var sorted = Object.entries(agg).sort(function(a,b){ return b[1]-a[1]; }).slice(0,14);
  if (impCharts.prod) impCharts.prod.destroy();
  var el = document.getElementById('ch-iprod');
  if (!el) return;
  impCharts.prod = new Chart(el.getContext('2d'), {
    type:'bar',
    data:{labels:sorted.map(function(d){ return d[0]; }),
      datasets:[{label:qC?'Quantité':'Nb lignes',data:sorted.map(function(d){ return d[1]; }),
        backgroundColor:PAL.map(function(c){ return c+'BB'; }),borderColor:PAL,borderWidth:1.5,borderRadius:3}]},
    options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
      scales:{x:{grid:{color:'#F1F5F9'}},y:{grid:{display:false},ticks:{font:{size:10}}}}}
  });
}
function buildImpTypes(data,pC) {
  if (!pC) return;
  var agg = {};
  data.forEach(function(r){ var p=r[pC]||'?'; agg[p]=(agg[p]||0)+1; });
  var s = Object.entries(agg).sort(function(a,b){ return b[1]-a[1]; }).slice(0,8);
  if (impCharts.types) impCharts.types.destroy();
  var el = document.getElementById('ch-itypes');
  if (!el) return;
  impCharts.types = new Chart(el.getContext('2d'), {
    type:'doughnut',
    data:{labels:s.map(function(d){ return d[0]; }),
      datasets:[{data:s.map(function(d){ return d[1]; }),
        backgroundColor:PAL.map(function(c){ return c+'CC'; }),borderColor:'#fff',borderWidth:2,hoverOffset:5}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:'60%',
      plugins:{legend:{position:'bottom',labels:{font:{size:9},padding:7}},
        tooltip:{callbacks:{label:function(c){ return ' '+c.label+' : '+c.parsed+' lignes'; }}}}}
  });
}
function buildImpTime(data,dtC,qC,lC,pC) {
  if (!dtC) return;
  var fp = document.getElementById('i-sel') ? document.getElementById('i-sel').value : 'all';
  var ff = document.getElementById('i-from').value;
  var ft = document.getElementById('i-to').value;
  var filt = data.filter(function(r){
    if (fp !== 'all' && pC && r[pC] !== fp) return false;
    if (r[dtC]) { var d=new Date(r[dtC]); if (ff&&d<new Date(ff)) return false; if (ft&&d>new Date(ft)) return false; }
    return true;
  });
  var by = {};
  filt.forEach(function(r){
    if (!r[dtC]) return;
    var d=new Date(r[dtC]); if (isNaN(d)) return;
    var k=d.toISOString().split('T')[0];
    if (!by[k]) by[k]={t:0,l:0};
    by[k].t += (qC ? pn(r[qC]) : 1);
    if (lC) { var v=(''+r[lC]).toLowerCase(); if (['oui','yes','1','true'].indexOf(v)>=0) by[k].l++; }
  });
  var dates = Object.keys(by).sort();
  var ds = [{label:'Quantité',data:dates.map(function(d){ return by[d].t; }),borderColor:'#2D9CDB',backgroundColor:'#2D9CDB18',fill:true,tension:0.4,pointRadius:3}];
  if (lC) ds.push({label:'Livrées',data:dates.map(function(d){ return by[d].l; }),borderColor:'#10B981',fill:false,tension:0.4,pointRadius:3,yAxisID:'y2'});
  if (impCharts.time) impCharts.time.destroy();
  var el = document.getElementById('ch-itime');
  if (!el) return;
  var scalesObj = {x:{grid:{color:'#F1F5F9'},ticks:{maxTicksLimit:12,color:'#94A3B8'}},y:{grid:{color:'#F1F5F9'}}};
  if (lC) scalesObj.y2 = {position:'right',grid:{display:false}};
  impCharts.time = new Chart(el.getContext('2d'), {
    type:'line', data:{labels:dates,datasets:ds},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{position:'top',labels:{color:'#475569'}}},
      scales:scalesObj}
  });
}
function buildImpTable(data) {
  document.getElementById('i-lbl').textContent = '(' + data.length + ' lignes)';
  impPage = 1;
  document.getElementById('s-imp').oninput = function(){ impPage=1; renderImpTable(data); };
  renderImpTable(data);
}
function renderImpTable(data) {
  var q = document.getElementById('s-imp').value.toLowerCase();
  var cols = Object.keys(data[0] || {});
  var filt = q ? data.filter(function(r){ return Object.values(r).some(function(v){ return (''+v).toLowerCase().indexOf(q)>=0; }); }) : data;
  var tot = Math.max(1, Math.ceil(filt.length/PS));
  if (impPage > tot) impPage = tot;
  var pg = filt.slice((impPage-1)*PS, impPage*PS);
  document.getElementById('th-imp').innerHTML = '<tr>' + cols.map(function(c){ return '<th>'+c+'</th>'; }).join('') + '</tr>';
  document.getElementById('tb-imp').innerHTML = pg.map(function(r){ return '<tr>' + cols.map(function(c){ return '<td>'+(r[c]||'')+'</td>'; }).join('') + '</tr>'; }).join('');
  var pag = document.getElementById('i-pag');
  var b = [];
  if (tot > 1) {
    if (impPage > 1) b.push('<button onclick="iP('+(impPage-1)+')">‹</button>');
    for (var p=Math.max(1,impPage-2); p<=Math.min(tot,impPage+2); p++) b.push('<button class="'+(p===impPage?'act':'')+'" onclick="iP('+p+')">'+p+'</button>');
    if (impPage < tot) b.push('<button onclick="iP('+(impPage+1)+')">›</button>');
    b.push('<span>'+filt.length+' lignes · p'+impPage+'/'+tot+'</span>');
  }
  pag.innerHTML = b.join('');
}
window.iP = function(p){ impPage=p; renderImpTable(impData); };

/* ════════════════════════════════════════════════════
   EXPORT PDF
   ════════════════════════════════════════════════════ */
document.getElementById('btn-pdf').addEventListener('click', function(){
  var jsPDF = window.jspdf.jsPDF;
  var doc = new jsPDF({orientation:'landscape',unit:'mm',format:'a4'});
  doc.setFont('helvetica');
  doc.setFontSize(16); doc.setTextColor(45,156,219);
  doc.text('BuroTech SA — Dashboard Logistique · Travail 6 · Scénario S2 Retenu', 14, 16);
  doc.setFontSize(9); doc.setTextColor(100,130,150);
  doc.text('Projections 20yy+3 · Export ' + new Date().toLocaleDateString('fr-FR'), 14, 23);
  doc.autoTable({startY:28,
    head:[['KPI','Valeur T2','Cible S2','Objectif CDC']],
    body:[
      ['CA Total','—','2 531,6 M€','Projection 20yy+3'],
      ['Coût Logistique Amont','4 218 K€','3 925 K€','Réduction vs T2'],
      ['CAPEX S2','—','1 609,6 K€','< 2 000 K€'],
      ['OPEX S2 / an','—','433,1 K€/an','< S1 471,5 K€'],
      ['ROI réel S2','—','2,35 ans','< 3 ans'],
      ['Gains annuels S2','130 K€','685,7 K€/an','≥ 500 K€/an'],
      ['ETP supprimés S2','—','13,6 ETP','≥ 10 ETP'],
      ['OTD — Taux de service','92,4–99,5 %','≥ 98,5 %','OTIF ≥ 98,5 %'],
      ['TRS Usines moyen','82–89 %','≥ 90 %','≥ 90 %'],
      ['NC Fournisseurs','1,6–3,5 %','< 1,5 %','< 1 %'],
      ['NC Clients aval','0,5–3,7 %','< 1 %','< 1 %'],
      ['SAP WM Coverage','Partiel','100 %','100 % (CDC)'],
      ['Score multicritères S2','—','7,80/10','Rang 1/3']
    ],
    styles:{fontSize:8.5},headStyles:{fillColor:[45,100,150],textColor:[255,255,255]}
  });
  doc.save('BuroTech_Dashboard_T6_' + new Date().toLocaleDateString('fr-FR').replace(/\//g,'-') + '.pdf');
});

/* ════════════════════════════════════════════════════
   INIT
   ════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function(){
  buildPerf();
  buildUsines();
  buildPays();
  buildAmontAval('ch-amontaval');
  buildAmontAval('ch-amontaval2');
  buildGammes('all');
  buildScores();
  buildETP();
  buildOptSplit('ch-optsplit');
  buildOptSplit('ch-optd');
  buildCouts();
  buildScenarios();
  buildRadar();
  buildOptManuf();
  renderCosts();
  renderOpt();
  renderScoring();
});