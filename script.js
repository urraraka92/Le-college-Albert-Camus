(function(){
var root=document.documentElement,nav=document.getElementById('nav');
try{var t=localStorage.getItem('theme');if(t)root.setAttribute('data-theme',t)}catch(e){}
document.getElementById('theme').onclick=function(){
var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme:dark)').matches);
var n=dark?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}};
document.getElementById('burger').onclick=function(){nav.classList.toggle('open')};
nav.addEventListener('click',function(e){if(e.target.tagName==='A')nav.classList.remove('open')});
var links=[].slice.call(nav.querySelectorAll('a'));
var io=new IntersectionObserver(function(es){es.forEach(function(e){
if(e.isIntersecting){e.target.classList.add('in');
if(e.target.parentNode.id){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.parentNode.id)})}
e.target.querySelectorAll('[data-n]').forEach(function(el){var to=+el.dataset.n,s=null;
(function step(ts){s=s||ts;var p=Math.min((ts-s)/1200,1);el.textContent='≈ '+Math.round(to*p);if(p<1)requestAnimationFrame(step)})(performance.now())})}})},{threshold:.15});
document.querySelectorAll('.fade').forEach(function(el){io.observe(el)});
var P={
clubs:['Clubs du midi','Des activités proposées aux élèves sur la pause méridienne, pour favoriser l’accès à la culture et le vivre ensemble.',[['Ce qui existe','Le Club de Musique du collège fait partie des clubs du midi.'],['Ce que le projet prévoit','Développer les clubs culturels sur le temps du midi, créer une troupe de théâtre, une webradio, entretenir le jardin pédagogique.'],['Autour de la pause méridienne','Cercle de parole ritualisé, « temps calmes » en permanence, foyer des élèves surveillés par des référents élèves.']],'La liste et les horaires des clubs de l’année sont à demander au collège.'],
phare:['Prévention du harcèlement – pHARe','Le collège est labellisé pHARe depuis 2021, après une démarche d’auto-évaluation. Le harcèlement, notamment sur les réseaux sociaux, est l’axe principal de ses actions.',[['Les acteurs','Une cellule pHARe, des ambassadeurs harcèlement formés, un médiateur éducatif et le CESCE.'],['Les actions','Séance de prévention pour tous les élèves, semaine de mobilisation, journée nationale Non au harcèlement, concours Non au harcèlement (le collège en est lauréat dans le 92), soirées « Café des Parents ».'],['Les règles','Un acte de harcèlement entraîne automatiquement une procédure disciplinaire. Filmer ou diffuser des scènes avec un téléphone peut constituer un délit.'],['Comment réagir','Parler à un adulte du collège : professeur, vie scolaire, CPE ou direction.']]],
mediateur:['Le médiateur éducatif','Il accompagne les élèves dans la gestion des conflits et des émotions.',[['Ses missions','Séances d’éducation à l’empathie, interventions en classe sur la gestion des conflits, médiations entre élèves.'],['En lien avec','La cellule pHARe et les ambassadeurs harcèlement.']]],
events:['Événements et temps forts','Au fil de l’année, des événements rythment la vie du collège.',[['Déjà organisés','Camus Show, Camus en fête, forum des métiers du 13 mars 2025, collecte solidaire du CVC, action pour la journée mondiale contre l’homophobie, journée nationale Non au harcèlement.'],['Prévus au projet','Cérémonie des récompenses et des projets de l’année, bal des troisièmes, journée Portes Ouvertes.'],['Semaines thématiques','Presse, Langues, Mathématiques, journées des droits des femmes et de la laïcité.'],['Culture','Collège au Cinéma, Pass Culture, sorties pour toutes les classes, Quart d’Heure Lecture.']]],
as:['Association sportive','Affiliée à l’Union Nationale du Sport Scolaire (UNSS), elle est animée par un bureau.',[['Pour qui','Tous les élèves volontaires et régulièrement inscrits.'],['Au programme','Perfectionnement, entraînement, matchs et rencontres.'],['En EPS','Tenue de sport adaptée obligatoire, piercings interdits, piscine avec maillot de bain et bonnet, certificat médical en cas d’inaptitude.']]],
cdi:['CDI – Centre de Documentation et d’Information','Un lieu de lecture, de travail et de recherche documentaire.',[['Ce qu’on y trouve','Romans, BD, magazines, documents et recherches sur BCDI et Internet.'],['Règles','Attitude studieuse et silencieuse, Internet réservé à l’usage scolaire, charte à respecter. Les documents perdus ou abîmés sont remplacés par la famille.'],['Accueil','Par le professeur-documentaliste, aux horaires affichés à l’entrée.']]],
pronote:['Pronote','Le suivi de la scolarité en ligne pour les familles et les élèves.',[['Ce qu’on y consulte','Cahier de texte, notes, suivi de l’assiduité et de la scolarité.'],['Bulletins','Bilan semestriel ou trimestriel avec appréciations et décisions du conseil de classe (Tableau d’Excellence, Tableau d’Honneur, Élève Méritant, mises en garde).'],['Bon à savoir','Les remarques positives sont encouragées. Les punitions et remarques y sont aussi inscrites.']]],
dp:['Demi-pension','Le restaurant scolaire est fermé le mercredi.',[['Inscription','Pour l’année, auprès du Conseil Départemental (site Pass+). Régime externe ou demi-pensionnaire choisi à la rentrée ; modifications acceptées seulement en fin de trimestre.'],['Absence au repas','Demande exceptionnelle au plus tard la veille avant minuit, par mot écrit ou courriel à la vie scolaire.'],['Aide','Possible en cas de difficultés financières.'],['Règles','Un demi-pensionnaire sans cours l’après-midi ne sort qu’après avoir déjeuné. Cartables dans les casiers prévus.']]]};
var M={'Clubs du midi':'clubs','Prévention du harcèlement':'phare','Médiateur éducatif':'mediateur','Événements':'events','Association sportive':'as','CDI':'cdi','Pronote':'pronote','Demi-pension':'dp'};
document.querySelectorAll('#vie .card').forEach(function(c){var id=M[c.querySelector('h3').textContent.trim()];if(!id)return;
c.classList.add('link');c.tabIndex=0;c.setAttribute('role','link');c.insertAdjacentHTML('beforeend','<span class="more">En savoir plus →</span>');
c.onclick=function(){location.hash=id};c.onkeydown=function(e){if(e.key==='Enter')location.hash=id}});
var main=document.querySelector('main'),det=document.getElementById('detail'),box=det.firstElementChild;
function route(){var h=location.hash.slice(1),p=P[h];
if(p){main.hidden=true;det.hidden=false;var s='<a class="back" href="#vie">← Retour à la vie scolaire</a><h1>'+p[0]+'</h1><p class="lead">'+p[1]+'</p>';
p[2].forEach(function(x){s+='<h3>'+x[0]+'</h3><p>'+x[1]+'</p>'});if(p[3])s+='<p class="src">'+p[3]+'</p>';
box.innerHTML=s;document.title=p[0]+' – Collège Albert Camus';window.scrollTo(0,0)}
else{var was=det.hidden;main.hidden=false;det.hidden=true;document.title='Collège Albert Camus – Bois-Colombes';
if(was)return;var t=h&&document.getElementById(h);if(t)setTimeout(function(){t.scrollIntoView()},30)}}
addEventListener('hashchange',route);route();
})();
