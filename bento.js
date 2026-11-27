if (window.top !== window.self) { try { window.top.location = window.self.location; } catch (e) { document.documentElement.style.display = 'none'; } }
(function(){
var de=document.documentElement.lang==='de';
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}

/* kanban */
var kb=document.getElementById('kb'),cols=kb.children,cards=[],C=['#6a3cff','#ff6a4d','#43b3ff','#c4f04a'],nr=4021;
function mk(i){var c=el('div','card');c.style.setProperty('--c',C[i%4]);c.appendChild(el('i'));c.appendChild(document.createTextNode('#'+(nr++)));c._col=0;c._row=i;kb.appendChild(c);cards.push(c);return c}
function place(){var r0=kb.getBoundingClientRect();cards.forEach(function(c){var col=cols[c._col].getBoundingClientRect();c.style.left=(col.left-r0.left+5)+'px';c.style.width=(col.width-10)+'px';c.style.transform='translateY('+(18+c._row*24)+'px)';})}
for(var i=0;i<3;i++){var c=mk(i);c._col=i%3;c._row=0}
cards[0]._row=0;cards[1]._col=0;cards[1]._row=1;cards[2]._col=1;cards[2]._row=0;
place();addEventListener('resize',place);
if(!reduce)setInterval(function(){
  var mv=cards.filter(function(c){return c._col<2});var c=mv[Math.floor(Math.random()*mv.length)];if(!c)return;
  c._col++;
  [0,1,2].forEach(function(k){var inCol=cards.filter(function(x){return x._col===k});inCol.forEach(function(x,j){x._row=j})});
  var done=cards.filter(function(x){return x._col===2});if(done.length>3){var o=done[0];o.style.opacity=0;setTimeout(function(){o.remove()},500);cards.splice(cards.indexOf(o),1);var n=mk(0);n._col=0;n.style.opacity=0;setTimeout(function(){n.style.opacity=1},30)}
  [0,1,2].forEach(function(k){cards.filter(function(x){return x._col===k}).forEach(function(x,j){x._row=Math.min(j,2)})});
  place();
},1300);

/* n8n packets */
var paths=['f1','f2','f3','f4'].map(function(id){return document.getElementById(id)}),pk=['k1','k2','k3','k4'].map(function(id){return document.getElementById(id)});
var L=paths.map(function(p){return p.getTotalLength()});
function n8n(t){var s=(t/1600)%2;pk.forEach(function(k,i){var first=i<2,ph=first?s:s-1;if(ph<0||ph>1){k.setAttribute('opacity',0);return}var pt=paths[i].getPointAtLength(L[i]*ph);k.setAttribute('cx',pt.x);k.setAttribute('cy',pt.y);k.setAttribute('opacity',1)});}

/* skeletons */
function setup(id){var cv=document.getElementById(id),ctx=cv.getContext('2d');function sz(){var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);cv._w=r.width;cv._h=r.height}sz();addEventListener('resize',sz);return {cv:cv,ctx:ctx}}
var K=setup('cv-kal'),T=setup('cv-trf');
function bone(ctx,a,b){ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
function fig(ctx,cx,base,s,ang,col,dot){
  /* ang: [armL, armR, legL, legR, lean] radians */
  var hip=[cx+Math.sin(ang[4])*0,base-40*s],neck=[hip[0]+Math.sin(ang[4])*34*s,hip[1]-34*s*Math.cos(ang[4])],head=[neck[0]+Math.sin(ang[4])*9*s,neck[1]-9*s];
  function limb(o,a,l){return [o[0]+Math.sin(a)*l*s,o[1]+Math.cos(a)*l*s]}
  var el1=limb(neck,ang[0],15),h1=limb(el1,ang[0]*1.1,14),el2=limb(neck,ang[1],15),h2=limb(el2,ang[1]*1.1,14);
  var k1=limb(hip,ang[2],20),f1=limb(k1,ang[2]*.4,20),k2=limb(hip,ang[3],20),f2=limb(k2,ang[3]*.4,20);
  ctx.strokeStyle=col;ctx.lineWidth=3*s;ctx.lineCap='round';
  [[neck,hip],[neck,el1],[el1,h1],[neck,el2],[el2,h2],[hip,k1],[k1,f1],[hip,k2],[k2,f2]].forEach(function(b){bone(ctx,b[0],b[1])});
  ctx.beginPath();ctx.arc(head[0],head[1],7*s,0,7);ctx.stroke();
  ctx.fillStyle=dot;[neck,el1,h1,el2,h2,hip,k1,f1,k2,f2].forEach(function(p){ctx.beginPath();ctx.arc(p[0],p[1],2.6*s,0,7);ctx.fill()});
  return {h2:h2,el2:el2};
}
var ks=document.getElementById('kal-s'),ts=document.getElementById('trf-s'),trail=[];
function kal(t){var c=K.ctx,w=K.cv._w,h=K.cv._h;c.clearRect(0,0,w,h);var q=(Math.sin(t/900)+1)/2;
  var ang=[Math.PI-.3-q*2.4,-(Math.PI-.3-q*2.4),.18,-.18,(q-.5)*.25];
  c.strokeStyle='#e3e5de';c.lineWidth=1;for(var x=10;x<w;x+=18){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}
  fig(c,w/2,h-4,1.05,ang,'#16171a','#6a3cff');
  var good=Math.abs(ang[4])<.09;ks.textContent=good?(de?'Haltung ✓':'Posture ✓'):(de?'Rücken gerade':'Straighten back');ks.style.color=good?'#2f8a12':'#ff6a4d';}
function trf(t){var c=T.ctx,w=T.cv._w,h=T.cv._h;c.clearRect(0,0,w,h);var q=(t/1600)%1,sw=q<.6?q/.6:1-(q-.6)/.4;
  var a=-2.6+sw*4.2;
  /* reference arc */
  c.setLineDash([4,5]);c.strokeStyle='#3d4a1280';c.lineWidth=1.5;c.beginPath();c.arc(w/2+4,h-64,34,-2.9,1.4);c.stroke();c.setLineDash([]);
  var r=fig(c,w/2,h-4,1.05,[.5,a,.3,-.3,.05],'#16171a','#16171a');
  var rx=r.h2[0]+Math.sin(a)*14,ry=r.h2[1]+Math.cos(a)*14;c.strokeStyle='#16171a';c.lineWidth=2.5;bone(c,r.h2,[rx,ry]);c.beginPath();c.ellipse(rx+Math.sin(a)*7,ry+Math.cos(a)*7,6,9,-a,0,7);c.stroke();
  trail.push([r.h2[0],r.h2[1]]);if(trail.length>22)trail.shift();
  c.strokeStyle='#6a3cff';c.lineWidth=2.5;c.beginPath();trail.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.stroke();
  if(q<.02)ts.textContent=(de?'Treffer ':'Match ')+(86+Math.floor(Math.random()*12))+' %';}
function loop(t){n8n(t);kal(t);trf(t);if(!reduce)requestAnimationFrame(loop)}
requestAnimationFrame(loop);

/* magnetic chips */
var chips=[].slice.call(document.querySelectorAll('#chips span'));
document.getElementById('chips').addEventListener('mousemove',function(e){chips.forEach(function(s){var r=s.getBoundingClientRect(),dx=(r.left+r.width/2)-e.clientX,dy=(r.top+r.height/2)-e.clientY,d=Math.hypot(dx,dy);if(d<90&&!reduce){var f=(90-d)/90*14;s.style.transform='translate('+(dx/d*f)+'px,'+(dy/d*f)+'px)'}else s.style.transform=''})});
document.getElementById('chips').addEventListener('mouseleave',function(){chips.forEach(function(s){s.style.transform=''})});

/* clock */
var clk=document.getElementById('clock');function tick(){try{clk.firstChild.nodeValue=new Intl.DateTimeFormat(de?'de-DE':'en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Europe/Berlin'}).format(new Date())}catch(e){}}tick();setInterval(tick,1000);

/* tilt */
document.querySelectorAll('.t.click').forEach(function(t){if(reduce)return;t.addEventListener('mousemove',function(e){var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform='perspective(900px) rotateX('+(-y*5)+'deg) rotateY('+(x*6)+'deg) translateY(-4px)'});t.addEventListener('mouseleave',function(){t.style.transform=''})});

/* details */
var P=de?[
 ['Elvinci · 2023–2026 · Tech Lead','B2B-Handelsplattform für Retouren','Ein Multi-Rollen-Order-Management-System für den Ein- und Verkauf von Kundenretouren (Weiße Ware, Elektronik) im Großhandel.',['Multi-Rollen-Portalplattform in React + TypeScript mit granularem RBAC für Admin, Vertrieb, Backoffice, Lieferanten, Käufer und Lager','Django REST APIs inkl. automatisierter B2B-Rechnungen auf PostgreSQL','CI/CD mit GitHub Actions und Docker bis in die Produktion','Mentoring eines Junior-Entwicklers'],'Eine Plattform für den ganzen Auftragsprozess statt getrennter Tools.'],
 ['Elvinci · konzipiert und umgesetzt','Workflow-Automatisierung','n8n-Pipelines, die MS Teams, Jira, E-Mail und die Auftragsdatenbank verbinden.',['Meldungen in Teams werden automatisch Jira-Tickets mit Priorität','Lieferanten-XLSX aus E-Mail oder Teams werden bereinigt in die DB geschrieben','Die zuständige Abteilung wird automatisch informiert'],'Manuelle Abstimmung zwischen Lager, Vertrieb und IT entfällt.'],
 ['Drop Solutions · 2021–2022 · technische Leitung','Kalanit Rehab','CE-zertifizierte Medizinprodukt-App der Klasse I (iOS und Android) für Rücken- und Nackenreha, vertrieben von Chiesi Italia.',['Echtzeit-Ganzkörper-Posenerkennung mit TensorFlow.js und MediaPipe','Arzt-Dashboard mit Tagebuch, VAS-Schmerzskala und Fortschritt','Node.js REST API, React Native, Storybook'],'Ministerielle Zulassung 2023. Zugleich meine Masterarbeit an der Sapienza.'],
 ['Freelance · mit einem Mitgründer','Trainify Tennis','KI-gestützte Leistungsanalyse für Tennisspieler: Vorhand, Rückhand und Aufschlag per Video.',['React-Native-Frontend für iOS und Android aufgebaut','Ganzkörper-Posenerkennung während des Schlags','Vergleich der Armbewegung mit der Referenztechnik'],'Live-Produkt im Abo auf trainifytennis.com.'],
 ['Alfabolt · Fintech für Familien','Denaio','Plattform für Finanzbildung und Ausgabenverwaltung für Kinder, mit Prepaid-Karten und elterlicher Aufsicht.',['Anforderungen, Architektur und Stakeholder-Kommunikation','Node.js-Backend','Zahlungen mit Stripe und PayPal, End-to-End getestet'],'Von der Idee bis zu getesteten Zahlungen geleitet.']
]:[
 ['Elvinci · 2023–2026 · tech lead','B2B returns trading platform','A multi-role order management system for buying and selling customer returns of white goods and electronics at wholesale scale.',['Multi-role portal platform in React + TypeScript with granular RBAC for admin, sales, back office, suppliers, buyers and warehouse','Django REST APIs incl. automated B2B invoicing on PostgreSQL','CI/CD with GitHub Actions and Docker through to production','Mentored a junior developer'],'One platform for the whole order lifecycle instead of separate tools.'],
 ['Elvinci · designed and built','Workflow automation','n8n pipelines that connect MS Teams, Jira, email and the order database.',['Issue reports in Teams become prioritised Jira tickets automatically','Supplier XLSX files from email or Teams are cleaned and written to the database','The responsible department is notified automatically'],'Manual coordination between warehouse, sales and IT removed.'],
 ['Drop Solutions · 2021–2022 · technical lead','Kalanit Rehab','A CE-certified Class I medical device app (iOS and Android) for back and neck rehabilitation, distributed by Chiesi Italia.',['Real-time full-body pose detection with TensorFlow.js and MediaPipe','Doctor dashboard with clinical diary, VAS pain scale and progress tracking','Node.js REST API, React Native, Storybook'],'Ministerial authorisation in 2023. Also my M.Sc. thesis at Sapienza.'],
 ['Freelance · with a co-founder','Trainify Tennis','An AI-enabled performance analysis app for tennis players: forehand, backhand and serve from video.',['Set up the React Native frontend for iOS and Android','Full-body pose detection during the stroke','Arm-movement comparison against the reference technique'],'A live product, offered by subscription at trainifytennis.com.'],
 ['Alfabolt · fintech for families','Denaio','A financial literacy and spend-management platform for children, with prepaid cards and parental supervision.',['Requirements, architecture and stakeholder communication','Node.js backend','Payments with Stripe and PayPal, tested end to end'],'Led from idea to tested payments.']
];
var dlg=document.getElementById('dlg'),dc=document.getElementById('dc');
function openP(i){var p=P[i];dc.textContent='';dc.appendChild(el('div','k',p[0]));dc.appendChild(el('h3',null,p[1]));dc.appendChild(el('p',null,p[2]));var ul=el('ul');p[3].forEach(function(x){ul.appendChild(el('li',null,x))});dc.appendChild(ul);dc.appendChild(el('p','out','→ '+p[4]));dlg.showModal()}
document.querySelectorAll('[data-p]').forEach(function(t){t.addEventListener('click',function(){openP(+t.dataset.p)});t.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openP(+t.dataset.p)}})});
document.getElementById('ph-btn').addEventListener('click',function(){dc.textContent='';var im=el('img');im.src='/salman-kazmi-large.jpg';im.alt=de?'Porträt von Syed Salman Haider Kazmi':'Portrait of Syed Salman Haider Kazmi';dc.appendChild(im);dlg.showModal()});
document.getElementById('x').addEventListener('click',function(){dlg.close()});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});

var cp=document.getElementById('copy');
cp.addEventListener('click',function(){var m=document.getElementById('mail');function done(){cp.textContent=de?'Kopiert ✓':'Copied ✓';setTimeout(function(){cp.textContent=de?'E-Mail kopieren':'Copy email'},1600)}function fb(){var r=document.createRange();r.selectNodeContents(m);var s=getSelection();s.removeAllRanges();s.addRange(r);cp.textContent=de?'Markiert, Strg+C drücken':'Selected, press Ctrl+C'}try{navigator.clipboard.writeText(m.textContent).then(done,fb)}catch(e){fb()}});
})();
