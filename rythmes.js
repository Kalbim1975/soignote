/* Soignote : module ECG. Rythmes au scope (tracé + cœur + pouls synchronisés), cours de l'appli réunis, quiz.
   Chaque rythme est décrit par ses événements (ondes P, QRS) sur une boucle de L secondes : le tracé, le schéma du cœur
   et l'onde de pouls sont tous calculés à partir de ces mêmes événements. Aucune image. */
(function(){
const FS=250;                                       // échantillons par seconde
const g=(t,c,s)=>Math.exp(-((t-c)**2)/(2*s*s));
const wave=(L,f,ph=0)=>t=>Math.sin(2*Math.PI*Math.round(f*L)/L*t+ph);   // fréquence arrondie pour que la boucle se referme

/* ---------- Formes des QRS (t = secondes depuis le début du pic) ---------- */
const Q={
 n:(t,T=.27,a=1)=>-.1*g(t,-.026,.008)+1.05*a*g(t,0,.011)-.22*g(t,.026,.01)+.27*g(t,T,T*.15),
 v:t=>1.15*g(t,.02,.034)+.35*g(t,.085,.03)-.45*g(t,.3,.055),            // ventriculaire, large
 vt:t=>1.1*g(t,0,.042)-.62*g(t,.15,.05),                                // TV monomorphe
 e:t=>-.75*g(t,.02,.035)-.2*g(t,.09,.03)+.36*g(t,.32,.06),              // échappement ventriculaire
 rbbb:t=>.3*g(t,-.03,.011)-.55*g(t,.005,.014)+.95*g(t,.062,.022)-.25*g(t,.3,.05),
 lbbb:t=>.85*g(t,-.012,.022)+.9*g(t,.058,.024)-.35*g(t,.31,.055),
 w:t=>.3*g(t,-.036,.02)+.12*g(t,-.06,.014)+1.05*g(t,.008,.017)-.15*g(t,.045,.013)-.16*g(t,.27,.05),
 wf:t=>.5*g(t,-.04,.026)+1.1*g(t,.015,.03)-.42*g(t,.13,.035),
 pm:t=>-.85*g(t,.045,.036)-.25*g(t,.11,.03)+.4*g(t,.33,.06)
};
/* Constructeurs d'événements. p : temps ; q : QRS lié (sinon onde bloquée) ; src : origine */
const seq=a=>{let t=.35,o=[];for(const r of a){o.push(t);t+=r}return [o,t-.35]};
const sinus=(rr,pr=.16,k="n",o={})=>{const [ts,L]=seq(rr);return {L,P:ts.map(t=>({t:t-pr+.045,q:t})),R:ts.map(t=>({t,k,...o}))}};
const reg=(rr,n,...a)=>sinus(Array(n).fill(rr),...a);

/* ---------- Contenu ----------
   crit : fréquence, régularité, onde P, PR, QRS. g : 0 bénin, 1 à surveiller, 2 urgence, 3 arrêt cardiaque. pr : cours SMUR liés. */
const FAM=[["sin","Rythmes sinusaux"],["sup","Troubles supraventriculaires"],["con","Troubles de conduction"],["ven","Troubles ventriculaires"],["acr","Arrêt cardiaque"],["pm","Stimulateur cardiaque"]];
const GR=["Bénin en général","À surveiller","Urgence","Arrêt cardiaque"];
const D=[
{id:"normal",f:"sin",g:0,n:"Rythme sinusal normal",s:"Une P avant chaque QRS, régulier, 60 à 100/min",fc:"75",
 m:reg(.8,5),crit:["60 à 100/min","Régulier","Présente, toujours pareille, une par QRS","Constant, 0,12 à 0,20 s","Fins"],
 why:"Le nœud sinusal, en haut de l'oreillette droite, lance l'influx. Les oreillettes se contractent (onde P). L'influx est freiné dans le nœud auriculo-ventriculaire (PR), puis descend par le faisceau de His et ses deux branches : les ventricules se contractent (QRS).",
 role:["C'est ton repère : compare tout tracé douteux à celui-ci","Un scope normal ne dispense pas de regarder le patient et de prendre son pouls"],pr:["smur-ecg"]},
{id:"brady-sinusale",f:"sin",g:1,n:"Bradycardie sinusale",s:"Tracé normal, mais lent",fc:"43",
 m:reg(1.4,3),crit:["Moins de 60/min, souvent bien tolérée jusqu'à 50","Régulier","Présente avant chaque QRS","Normal","Fins"],
 why:"Le nœud sinusal bat lentement, mais la conduction est normale.",cause:["Sportif, sommeil, malaise vagal","Bêtabloquants, digoxine, vérapamil, diltiazem, amiodarone","Hypothermie, hypothyroïdie, hypertension intracrânienne, infarctus inférieur"],
 role:["Chercher les signes de mauvaise tolérance : malaise, hypotension, douleur thoracique, confusion","Vérifier les traitements ralentisseurs et la température","Mal tolérée : alerter, scope, voie veineuse, préparer l'atropine selon prescription"],pr:["smur-brady","smur-atropine"]},
{id:"tachy-sinusale",f:"sin",g:1,n:"Tachycardie sinusale",s:"Tracé normal, mais rapide",fc:"125",
 m:reg(.48,8,.13,"n",{T:.2}),crit:["Plus de 100/min","Régulier, s'accélère et ralentit progressivement","Présente avant chaque QRS, parfois collée à la T","Normal","Fins"],
 why:"Le cœur accélère pour répondre à un besoin. C'est un signe, pas une maladie du rythme : on traite la cause.",cause:["Douleur, fièvre, anxiété, effort","Hypovolémie, hémorragie, sepsis, anémie, hypoxie","Embolie pulmonaire, hyperthyroïdie, sevrage"],
 role:["Chercher la cause : température, douleur, saignement, SpO2, diurèse","Une tachycardie qui persiste sans explication doit alerter"],pr:["smur-tachy"]},
{id:"arythmie-respi",f:"sin",g:0,n:"Arythmie sinusale respiratoire",s:"Accélère à l'inspiration, ralentit à l'expiration",fc:"68",
 m:sinus([.74,.72,.78,.92,1.05,1.02,.88,.78]),crit:["60 à 100/min","Varie doucement avec la respiration","Présente, toujours identique","Constant","Fins"],
 why:"Le tonus vagal change à chaque respiration. Fréquent et normal chez l'enfant et l'adulte jeune.",role:["Ne pas confondre avec une FA : ici chaque QRS a son onde P","Demander une apnée courte : le rythme se régularise"],pr:[]},
{id:"pause",f:"sin",g:2,n:"Pause sinusale",s:"Le cœur s'arrête quelques secondes, puis repart",fc:"51",
 m:sinus([.85,.85,3.1,.85]),crit:["Variable","Rythme régulier coupé par une pause","Absente pendant la pause","Normal sur les battements","Fins"],
 why:"Le nœud sinusal ne lance plus l'influx, ou l'influx n'en sort pas (bloc sino-auriculaire). Rien ne se contracte pendant la pause.",cause:["Vieillissement du nœud sinusal, maladie de l'oreillette","Médicaments ralentisseurs","Hypertonie vagale (aspiration, vomissement, douleur)"],
 role:["Imprimer le tracé et noter la durée de la pause et les symptômes","Pause de plus de 3 s ou syncope : alerter, préparer l'entraînement externe","Sécuriser le patient : risque de chute"],pr:["smur-brady"]},

{id:"esa",f:"sup",g:0,n:"Extrasystole auriculaire",s:"Un battement en avance, à QRS fin",fc:"72",
 m:(()=>{const m=sinus([.85,.85,.52,1.0,.85]);m.P[3]={t:m.R[3].t-.13,q:m.R[3].t,ect:1,a:-1};m.R[3].pls=.6;return m})(),crit:["Normale","Un battement prématuré","P en avance, de forme différente","Normal ou un peu modifié","Fin"],
 why:"Un foyer de l'oreillette se déclenche avant le nœud sinusal. L'influx suit ensuite le chemin normal : le QRS reste fin.",cause:["Café, alcool, stress, fatigue","Dilatation de l'oreillette, hypokaliémie"],
 role:["Rassurer : souvent sans gravité","Très fréquentes : elles peuvent annoncer une FA, le signaler"],pr:[]},
{id:"fa",f:"sup",g:1,n:"Fibrillation atriale",s:"Irrégulier, sans onde P",fc:"98",
 m:(()=>{const [ts,L]=seq([.58,.42,.79,.5,.92,.46,.7,.54,.6]);return {L,P:[],at:"fa",R:ts.map((t,i)=>({t,k:"n",T:.23,pls:[.8,.75,.45,1,.6,1.1,.5,.85,.65][i]}))}})(),crit:["Variable, souvent rapide sans traitement","Totalement irrégulier","Absente : la ligne de base tremble","Non mesurable","Fins"],
 why:"Les oreillettes reçoivent des influx de partout et ne se contractent plus : elles tremblent. Le nœud auriculo-ventriculaire laisse passer les influx au hasard, d'où l'irrégularité. Le sang stagne dans l'oreillette et un caillot peut s'y former.",cause:["Âge, HTA, insuffisance cardiaque, valvulopathie","Hyperthyroïdie, alcool, infection, chirurgie récente"],
 role:["Pouls sur une minute entière ; certains battements ne donnent pas de pouls","Repérer les signes d'AVC et de mauvaise tolérance","Demander l'heure de début des symptômes : elle guide la cardioversion","Surveiller l'anticoagulant et les saignements"],pr:["smur-tachy","smur-fa48","smur-trc"],fi:"fa"},
{id:"flutter",f:"sup",g:1,n:"Flutter atrial",s:"Des dents de scie entre les QRS",fc:"75",
 m:(()=>{const [ts,L]=seq([.8,.8,.8,.8]);return {L,P:[],at:"fl",R:ts.map(t=>({t,k:"n",T:.26,ta:.35}))}})(),crit:["Oreillettes vers 300/min ; ventricules 150 (2/1), 100 (3/1) ou 75 (4/1, comme ici)","Régulier le plus souvent","Remplacée par des ondes F en dents de scie","Non mesurable","Fins"],
 why:"L'influx tourne en rond dans l'oreillette droite, environ 300 fois par minute. Le nœud auriculo-ventriculaire n'en laisse passer qu'une partie : un tour sur deux, sur trois ou sur quatre.",cause:["Les mêmes que la FA","Suite de chirurgie cardiaque, BPCO, embolie pulmonaire"],
 role:["Tachycardie régulière bloquée à 150/min : pense au flutter 2/1","Le risque d'embolie existe comme dans la FA","ECG 12 dérivations : les ondes F se voient surtout en D2, D3 et VF"],pr:["smur-tachy","smur-trc"]},
{id:"tachy-atriale",f:"sup",g:1,n:"Tachycardie atriale",s:"Rapide, avec une onde P anormale avant chaque QRS",fc:"150",
 m:(()=>{const m=reg(.4,10,.13,"n",{T:.17});m.P.forEach(p=>{p.ect=1;p.a=-1});return m})(),crit:["100 à 250/min","Régulier en général","Présente mais de forme inhabituelle","Normal ou allongé","Fins"],
 why:"Un foyer de l'oreillette prend la commande à la place du nœud sinusal.",cause:["Cardiopathie, BPCO, hypoxie","Surdosage en digoxine (surtout si certaines P sont bloquées)"],
 role:["ECG 12 dérivations : la forme de la P fait le diagnostic","Vérifier kaliémie et digoxinémie si le patient en prend"],pr:["smur-tachy"]},
{id:"tsv",f:"sup",g:1,n:"Tachycardie jonctionnelle",s:"Très rapide, régulière, QRS fins, P invisible",fc:"182",
 m:(()=>{const [ts,L]=seq(Array(12).fill(.33));return {L,P:[],at:"avn",R:ts.map(t=>({t,k:"n",T:.165,ta:.75,pls:.6}))}})(),crit:["150 à 250/min","Parfaitement régulier","Invisible, cachée dans le QRS","Non mesurable","Fins"],
 why:"L'influx tourne en boucle dans le nœud auriculo-ventriculaire ou à côté (maladie de Bouveret). Début et fin brutaux, comme un interrupteur.",cause:["Souvent un cœur sain, sujet jeune","Café, stress, effort"],
 role:["Manœuvre vagale sur consigne médicale, patient scopé, tracé en cours d'impression","Adénosine : flash suivi d'un rinçage rapide, chariot d'urgence prêt","Prévenir le patient : sensation très désagréable mais brève, courte pause possible au scope"],pr:["smur-tachy","smur-trc","smur-striadyne"]},
{id:"wpw",f:"sup",g:1,n:"Préexcitation (Wolff-Parkinson-White)",s:"PR court et début de QRS empâté",fc:"73",
 m:reg(.82,5,.19,"w",{src:"ap"}),crit:["Normale","Régulier","Présente","Court, moins de 0,12 s","Élargis par une onde delta : le pied du QRS monte en pente"],
 why:"Une voie supplémentaire (faisceau de Kent) relie l'oreillette au ventricule. L'influx y passe sans être freiné et active une partie du ventricule trop tôt.",cause:["Congénital, souvent découvert par hasard"],
 role:["Signaler l'onde delta au médecin, même si le patient va bien","Demander : palpitations, syncope, mort subite dans la famille"],pr:["smur-ecg"]},
{id:"fa-wpw",f:"sup",g:2,n:"FA sur Wolff-Parkinson-White",s:"Très rapide, irrégulier, QRS larges et variables",fc:"223",
 m:(()=>{const [ts,L]=seq([.24,.3,.22,.34,.25,.21,.4,.23,.28,.22]);return {L,P:[],at:"fa",R:ts.map((t,i)=>({t,k:"wf",src:"ap",amp:[1,.8,1.1,.7,1,.85,1.1,.75,1,.9][i],pls:.3}))}})(),crit:["Souvent plus de 200/min","Irrégulier","Absente","Non mesurable","Larges, forme qui change d'un battement à l'autre"],
 why:"Les influx désordonnés de la FA passent par la voie accessoire, qui ne filtre pas. Les ventricules s'emballent : risque de fibrillation ventriculaire.",cause:["FA chez un porteur de faisceau de Kent"],
 role:["Alerter immédiatement, défibrillateur branché","Les freinateurs du nœud AV (adénosine, digoxine, vérapamil, diltiazem, bêtabloquants) et l'amiodarone IV sont dangereux ici : faire confirmer toute prescription","Mal toléré : préparer la cardioversion et la sédation"],pr:["smur-tachy","smur-choc-electrique"]},
{id:"jonctionnel",f:"sup",g:1,n:"Échappement jonctionnel",s:"Lent, régulier, QRS fins, sans P devant",fc:"46",
 m:(()=>{const [ts,L]=seq([1.3,1.3,1.3]);return {L,P:ts.map(t=>({t:t+.1,a:-.8,ect:1,retro:1})),R:ts.map(t=>({t,k:"n",src:"j"}))}})(),crit:["40 à 60/min","Régulier","Absente, ou négative juste avant ou après le QRS","Court ou non mesurable","Fins"],
 why:"Le nœud sinusal est défaillant. La jonction auriculo-ventriculaire prend le relais, à sa vitesse à elle : c'est un secours.",cause:["Dysfonction sinusale, digoxine","Infarctus inférieur, hyperkaliémie, après chirurgie cardiaque"],
 role:["Ce rythme protège le patient : ne pas chercher à le supprimer","Évaluer la tolérance, ECG, kaliémie, traitements"],pr:["smur-brady"]},

{id:"bav1",f:"con",g:0,n:"BAV du 1er degré",s:"PR long, mais toutes les P passent",fc:"67",
 m:reg(.9,5,.32),crit:["Normale","Régulier","Présente, une par QRS","Long, plus de 0,20 s, constant","Fins"],
 why:"Le nœud auriculo-ventriculaire freine trop l'influx, mais finit toujours par le laisser passer.",cause:["Âge, sportif, bêtabloquants, digoxine, amiodarone","Infarctus inférieur, endocardite (abcès)"],
 role:["Pas de traitement en urgence en général","Endocardite et PR qui s'allonge : alerter, un abcès est possible"],pr:["smur-ecg"],fi:"bav"},
{id:"mobitz1",f:"con",g:1,n:"BAV 2 Mobitz I (Wenckebach)",s:"Le PR s'allonge, s'allonge, puis une P est bloquée",fc:"56",
 m:{L:3.2,P:[{t:.2,q:.35},{t:1.0,q:1.25},{t:1.8,q:2.13},{t:2.6}],R:[.35,1.25,2.13].map(t=>({t,k:"n"}))},crit:["Un peu lente","Irrégulier, par cycles","Régulières, certaines sans QRS","S'allonge à chaque battement, jusqu'au blocage","Fins le plus souvent"],
 why:"Le nœud auriculo-ventriculaire se fatigue un peu plus à chaque passage, puis bloque un influx. Il récupère et le cycle recommence.",cause:["Sommeil, sportif, hypertonie vagale","Bêtabloquants, digoxine, infarctus inférieur"],
 role:["Souvent bien toléré : surveiller","Imprimer un tracé long, mesurer les PR successifs"],pr:["smur-brady"],fi:"bav"},
{id:"mobitz2",f:"con",g:2,n:"BAV 2 Mobitz II",s:"PR fixe, puis une P bloquée sans prévenir",fc:"56",
 m:{L:3.2,P:[{t:.2,q:.35},{t:1.0,q:1.15},{t:1.8,q:1.95},{t:2.6}],R:[.35,1.15,1.95].map(t=>({t,k:"rbbb"}))},crit:["Lente ou normale","Irrégulier quand une P est bloquée","Régulières, certaines sans QRS","Constant sur les battements conduits","Souvent larges"],
 why:"Le blocage est plus bas, dans le faisceau de His ou ses branches. Il est imprévisible et peut devenir complet d'un coup.",cause:["Fibrose des voies de conduction","Infarctus antérieur"],
 role:["Alerter même si le patient va bien : risque de BAV complet et d'asystolie","Scope en continu, voie veineuse, électrodes de stimulation prêtes","L'atropine est souvent inefficace ici et peut aggraver le bloc"],pr:["smur-brady","smur-choc-electrique"],fi:"bav"},
{id:"bav21",f:"con",g:2,n:"BAV 2 de type 2/1",s:"Une P sur deux passe",fc:"40",
 m:{L:3,P:[{t:.2,q:.35},{t:.95},{t:1.7,q:1.85},{t:2.45}],R:[.35,1.85].map(t=>({t,k:"n"}))},crit:["Lente, la moitié de celle des oreillettes","Régulier","Deux P pour un QRS","Constant sur la P conduite","Fins ou larges"],
 why:"Un influx sur deux est bloqué. Le tracé seul ne dit pas toujours si le bloc est haut (Mobitz I) ou bas (Mobitz II).",cause:["Les mêmes que les autres BAV"],
 role:["Chercher la P cachée dans l'onde T","QRS larges ou mauvaise tolérance : conduite d'un bloc grave"],pr:["smur-brady"],fi:"bav"},
{id:"bavhd",f:"con",g:2,n:"BAV de haut degré",s:"Au moins deux P de suite bloquées",fc:"27",
 m:{L:4.5,P:[0,1,2,3,4,5].map(i=>({t:.2+i*.75,q:i%3?undefined:.35+i*.75})),R:[.35,2.6].map(t=>({t,k:"rbbb"}))},crit:["Très lente","Régulier ou non selon le nombre de P bloquées","Régulières, plusieurs P pour un QRS (ici 3 pour 1)","Constant sur les P conduites","Souvent larges"],
 why:"Quelques influx passent encore, mais la plupart sont arrêtés. C'est l'étape juste avant le bloc complet.",cause:["Fibrose des voies de conduction, infarctus","Bêtabloquants, digoxine, hyperkaliémie"],
 role:["Même conduite qu'un BAV complet : alerter immédiatement","Scope, défibrillateur et électrodes de stimulation en place"],pr:["smur-brady","smur-choc-electrique"],fi:"bav"},
{id:"bav3",f:"con",g:2,n:"BAV complet (3e degré)",s:"P et QRS battent chacun de leur côté",fc:"34",
 m:{L:5.25,P:[0,1,2,3,4,5,6].map(i=>({t:.12+i*.75})),R:[.5,2.25,4].map(t=>({t,k:"e",src:"v"}))},crit:["20 à 40/min si l'échappement est ventriculaire","QRS réguliers, P régulières, sans lien entre eux","Plus nombreuses que les QRS","Change tout le temps : il n'a plus de sens","Larges (bas), ou fins si l'échappement est jonctionnel"],
 why:"Plus aucun influx ne passe des oreillettes aux ventricules. Les ventricules battent seuls, très lentement, avec un foyer de secours fragile.",cause:["Fibrose, infarctus, après TAVI ou chirurgie valvulaire","Bêtabloquants, digoxine, hyperkaliémie, maladie de Lyme"],
 role:["Alerter immédiatement, patient allongé, scope et défibrillateur branchés","Électrodes de stimulation externe en place","Surveiller la conscience : syncope d'Adams-Stokes, torsade ou asystolie possibles"],pr:["smur-brady","smur-choc-electrique"],fi:"bav"},
{id:"bbd",f:"con",g:0,n:"Bloc de branche droit",s:"QRS large avec deux pointes en V1 (rSR')",fc:"73",lead:"V1",
 m:reg(.82,5,.16,"rbbb"),crit:["Normale","Régulier","Présente","Normal","Larges, 0,12 s ou plus, aspect rSR' en V1"],
 why:"La branche droite ne conduit plus. Le ventricule gauche s'active d'abord, puis le droit par contiguïté, en retard : c'est la deuxième pointe.",cause:["Peut exister sur un cœur sain","Embolie pulmonaire, BPCO, cardiopathie"],
 role:["Comparer à un ECG ancien","Apparition brutale avec dyspnée ou douleur : penser à l'embolie pulmonaire, alerter"],pr:["smur-ecg"]},
{id:"bbg",f:"con",g:1,n:"Bloc de branche gauche",s:"QRS large et crocheté en V6",fc:"73",lead:"V6",
 m:reg(.82,5,.16,"lbbb"),crit:["Normale","Régulier","Présente","Normal","Larges, 0,12 s ou plus, R crochetée en D1, VL, V5, V6"],
 why:"La branche gauche ne conduit plus. Le ventricule droit s'active d'abord, puis le gauche en retard et lentement.",cause:["HTA, cardiopathie ischémique ou dilatée","Valvulopathie aortique, après TAVI"],
 role:["Il masque les signes d'infarctus : avec une douleur thoracique, transmettre l'ECG sans délai","Comparer à un ECG ancien"],pr:["smur-sca-diag","smur-ecg"]},

{id:"esv",f:"ven",g:1,n:"Extrasystole ventriculaire",s:"Un battement large, en avance, suivi d'un repos",fc:"75",
 m:{L:4,P:[.2,1,1.8,3.4].map(t=>({t,q:t+.15})),R:[{t:.35,k:"n"},{t:1.15,k:"n"},{t:1.95,k:"n"},{t:2.42,k:"v",src:"v",pls:.25},{t:3.55,k:"n",pls:1.2}]},crit:["Normale","Un battement prématuré puis une pause","Absente avant l'extrasystole","Non mesurable sur l'extrasystole","Large et déformé"],
 why:"Un foyer du ventricule se déclenche trop tôt. L'influx se propage de proche en proche, lentement : le QRS est large. Le ventricule est mal rempli, le pouls est faible ou absent.",cause:["Café, stress, fatigue","Hypokaliémie, hypomagnésémie, hypoxie","Ischémie, insuffisance cardiaque, digoxine"],
 role:["Compter les ESV par minute, noter si elles se suivent ou changent de forme","Signaler : nombreuses, en salves, de formes variées, ou avec douleur thoracique","Vérifier kaliémie, magnésémie, SpO2"],pr:["smur-ecg"]},
{id:"bigeminisme",f:"ven",g:1,n:"Bigéminisme ventriculaire",s:"Un battement normal, une ESV, un normal, une ESV",fc:"75",
 m:{L:3.2,P:[.2,1.8].map(t=>({t,q:t+.15})),R:[{t:.35,k:"n",pls:1.1},{t:.82,k:"v",src:"v",pls:.15},{t:1.95,k:"n",pls:1.1},{t:2.42,k:"v",src:"v",pls:.15}]},crit:["Le scope affiche souvent le double du pouls","Alternance régulière","Absente avant les ESV","Normal sur les battements sinusaux","Un fin, un large"],
 why:"Chaque battement normal est suivi d'une extrasystole. Seul le battement normal donne un vrai pouls.",cause:["Les mêmes que les ESV, surdosage en digoxine"],
 role:["Prendre le pouls à la main : il peut être deux fois plus lent que le scope","Vérifier digoxine et ionogramme"],pr:[]},
{id:"trigeminisme",f:"ven",g:1,n:"Trigéminisme ventriculaire",s:"Deux battements normaux, une ESV, et ça recommence",fc:"75",
 m:{L:2.4,P:[.2,1].map(t=>({t,q:t+.15})),R:[{t:.35,k:"n",pls:1.1},{t:1.15,k:"n"},{t:1.62,k:"v",src:"v",pls:.2}]},crit:["Normale au scope","Irrégulier, mais par cycles de trois","Absente avant les ESV","Normal sur les battements sinusaux","Deux fins, un large"],
 why:"Une extrasystole ventriculaire revient tous les trois battements. Elle donne peu ou pas de pouls : le pouls semble sauter un temps.",cause:["Les mêmes que les ESV : café, hypokaliémie, hypomagnésémie, hypoxie, ischémie, digoxine"],
 role:["ESV isolée, trigéminisme (une sur trois), bigéminisme (une sur deux) : noter l'évolution","Pouls à la main, kaliémie, magnésémie, SpO2","Signaler si elles deviennent plus fréquentes, en salves ou mal tolérées"],pr:["smur-ecg"]},
{id:"riva",f:"ven",g:1,n:"RIVA",s:"QRS larges et réguliers, à vitesse presque normale",fc:"80",
 m:(()=>{const [ts,L]=seq([.75,.75,.75,.75,.75]);return {L,P:[],R:ts.map(t=>({t,k:"v",src:"v",pls:.8}))}})(),crit:["60 à 110/min environ","Régulier","Absente ou sans lien avec les QRS","Non mesurable","Larges"],
 why:"Rythme idioventriculaire accéléré : un foyer du ventricule bat un peu plus vite que le sinus et prend la main pour un moment.",cause:["Reperfusion d'un infarctus (après angioplastie ou thrombolyse)","Digoxine, cardiopathie"],
 role:["Après une thrombolyse, il peut signer la réouverture de l'artère : noter l'heure","Souvent bien toléré et transitoire : surveiller, prévenir, ne pas le prendre pour une TV"],pr:["smur-sca-strat"]},
{id:"tv",f:"ven",g:2,n:"Tachycardie ventriculaire",s:"Rapide, régulière, QRS larges tous pareils",fc:"167",
 m:(()=>{const [ts,L]=seq(Array(10).fill(.36));return {L,P:[],at:"tv",R:ts.map(t=>({t,k:"vt",src:"tv",pls:.35}))}})(),crit:["Plus de 100/min, souvent 140 à 220","Régulier","Invisible ou sans lien avec les QRS","Non mesurable","Larges, 0,12 s ou plus, tous identiques"],
 why:"L'influx tourne en boucle dans le ventricule, souvent autour d'une cicatrice d'infarctus. Le ventricule n'a pas le temps de se remplir : le débit s'effondre.",cause:["Infarctus récent ou ancien, cardiomyopathie","Hypokaliémie, hypomagnésémie, médicaments"],
 role:["Prendre le pouls d'abord. Pas de pouls : c'est un arrêt cardiaque choquable, masser et choquer","Avec pouls : alerter, défibrillateur branché, voie veineuse, ECG 12 dérivations si toléré","Toute tachycardie régulière à QRS larges est une TV jusqu'à preuve du contraire"],pr:["smur-tachy","smur-acr","smur-cordarone","smur-choc-electrique"]},
{id:"torsade",f:"ven",g:2,n:"Torsade de pointes",s:"QRS larges dont les pointes tournent autour de la ligne",fc:"220",
 m:{L:7,P:[{t:.15,q:.3},{t:1.2,q:1.35},{t:6.1,q:6.25}],at:"tdp",a0:1.95,a1:5.2,R:[{t:.3,k:"n",T:.44},{t:1.35,k:"n",T:.44},{t:6.25,k:"n",T:.44}]},crit:["200 à 250/min","Irrégulier, par salves","Invisible pendant la torsade","QT long entre les salves","Larges, l'amplitude monte et descend, l'axe tourne"],
 why:"Le QT est trop long : une extrasystole tombe sur l'onde T et déclenche une tachycardie dont l'axe tourne sans cesse. Elle s'arrête seule ou devient une fibrillation ventriculaire.",cause:["Hypokaliémie, hypomagnésémie, bradycardie, BAV complet","Médicaments qui allongent le QT : certains antiarythmiques, neuroleptiques, macrolides, méthadone, ondansétron","QT long congénital"],
 role:["Alerter, défibrillateur prêt ; sans pouls : arrêt cardiaque, choc","Préparer le sulfate de magnésium et la correction du potassium selon prescription","Arrêter et signaler les médicaments qui allongent le QT","Pas d'amiodarone : elle allonge le QT"],pr:["smur-tachy"],ion:1},

{id:"fv",f:"acr",g:3,n:"Fibrillation ventriculaire",s:"Tracé anarchique, aucun QRS, aucun pouls",fc:"---",
 m:{L:6,P:[],at:"fv",R:[]},crit:["Non mesurable","Anarchique","Absente","Absent","Aucun QRS reconnaissable"],
 why:"Les ventricules tremblent sans se contracter. Le débit est nul : sans massage et sans choc, c'est la mort en quelques minutes. Les grandes ondes (mailles larges) deviennent petites avec le temps.",cause:["Infarctus, cardiopathie","Hypokaliémie, hyperkaliémie, hypothermie, électrisation"],
 role:["Patient conscient ? Alors c'est un artefact : vérifier les électrodes","Inconscient sans respiration normale : appeler, masser, choquer le plus tôt possible","Reprendre le massage juste après le choc, sans regarder le scope"],pr:["smur-acr","smur-acr-causes","smur-choc-electrique"],fi:"acr"},
{id:"asystolie",f:"acr",g:3,n:"Asystolie",s:"Ligne presque plate, aucun pouls",fc:"0",
 m:{L:6,P:[],at:"as",R:[]},crit:["0","Aucun rythme","Absente en général","Absent","Aucun"],
 why:"Plus aucune activité électrique dans les ventricules. Il n'y a rien à resynchroniser : le choc est inutile.",cause:["Hypoxie prolongée, évolution d'une FV","Les 4 H et les 4 T"],
 role:["Vérifier vite électrodes, dérivation et gain, sans arrêter le massage","Rythme non choquable : massage et adrénaline dès que possible selon protocole","Chercher une cause réversible"],pr:["smur-acr","smur-acr-causes"],fi:"acr"},
{id:"aesp",f:"acr",g:3,n:"Activité électrique sans pouls",s:"Le tracé semble correct, mais il n'y a pas de pouls",fc:"60",
 m:reg(1,4,.18,"n",{pls:0,dead:1,T:.32}),crit:["Variable","Souvent régulier","Présente ou non","Variable","Fins ou larges"],
 why:"L'électricité passe, mais le cœur ne produit pas de débit : il est vide, comprimé ou trop faible. Regarde la courbe de pouls : elle est plate.",cause:["Hypovolémie, hypoxie, acidose, troubles du potassium, hypothermie","Tamponnade, pneumothorax suffocant, embolie pulmonaire, infarctus, toxiques"],
 role:["Ne jamais se fier au scope seul : conscience, respiration, pouls","Rythme non choquable : massage et adrénaline dès que possible selon protocole","La cause fait la survie : passer en revue les 4 H et les 4 T"],pr:["smur-acr","smur-acr-causes"],fi:"acr"},

{id:"pm",f:"pm",g:0,n:"Rythme électro-entraîné",s:"Un trait vertical (spike) juste avant un QRS large",fc:"70",
 m:(()=>{const [ts,L]=seq([.86,.86,.86,.86,.86]);return {L,P:[],S:ts.map(t=>t-.02),R:ts.map(t=>({t,k:"pm",src:"pm"}))}})(),crit:["Celle du réglage, souvent 60 à 70/min","Régulier","Présente ou non selon le type d'appareil","Selon le réglage","Larges, précédés d'un spike"],
 why:"La sonde du stimulateur, à la pointe du ventricule droit, envoie une impulsion (le spike). Le ventricule répond : c'est la capture.",
 role:["Vérifier : un spike, un QRS, un pouls","Récupérer la carte du porteur","Compter la fréquence sur les QRS, pas sur les spikes"],pr:["smur-dai"],fi:"bav"},
{id:"pm-capture",f:"pm",g:2,n:"Défaut de capture",s:"Des spikes qui ne sont pas suivis de QRS",fc:"30",
 m:{L:4,P:[],S:[.33,1.33,2.33,3.33],R:[{t:.35,k:"pm",src:"pm"},{t:1.35,k:"pm",src:"pm"}]},crit:["Lente ou pauses","Irrégulier","Variable","Non mesurable","Manquants après certains spikes"],
 why:"Le stimulateur envoie son impulsion, mais le ventricule ne répond pas. Si le patient dépend de l'appareil, plus rien ne bat.",cause:["Sonde déplacée ou cassée, pile en fin de vie","Hyperkaliémie, ischémie, seuil trop haut (stimulation externe)"],
 role:["Alerter, pouls et conscience, stimulation externe prête","Stimulation externe : vérifier les électrodes, augmenter l'intensité sur consigne jusqu'à la capture","Contrôler la capture au pouls, pas seulement au scope"],pr:["smur-dai","smur-choc-electrique","smur-brady"],fi:"bav"}
];
const BY=new Map(D.map(d=>[d.id,d]));

/* ---------- Calcul d'une boucle : tracé et onde de pouls ---------- */
const cache=new Map();
function loop(d){
  if(cache.has(d.id))return cache.get(d.id);
  const m=d.m,L=m.L,N=Math.round(L*FS),e=new Float32Array(N),pl=new Float32Array(N);
  const w=(f,p)=>wave(L,f,p),fa=[w(5.3),w(6.7,1),w(8.1,2),w(.5)],fv=[w(3.3),w(4.6,1.3),w(5.9,.4),w(.35),w(7.3,2)];
  for(let i=0;i<N;i++){
    const t=i/FS;let v=0,b=0;
    for(const s of [-L,0,L]){
      for(const p of m.P)v+=.15*(p.a||1)*g(t,p.t+s,.024);
      for(const r of m.R){const x=t-r.t-s;if(x>-.3&&x<1.6){
        if(x<.8)v+=r.k==="n"?Q.n(x,r.T||.27)-(r.ta?(1-r.ta)*.27*g(x,r.T||.27,(r.T||.27)*.15):0):Q[r.k](x)*(r.amp||1);
        b+=(r.pls??1)*(g(x,.3,.055)+.38*g(x,.47,.07))}}
      for(const q of m.S||[])if(Math.abs(t-q-s)<.0061)v+=1.5;
    }
    if(m.at==="fa")v+=.045*fa[0](t)+.04*fa[1](t)*(.6+.4*fa[3](t))+.025*fa[2](t);
    if(m.at==="fl"){const x=((t+.05)%.2)/.2;v+=x<.72?.13-.3*(x/.72):-.17+.3*((x-.72)/.28)}
    if(m.at==="fv")v+=(.42*fv[0](t)+.33*fv[1](t)+.22*fv[2](t)+.08*fv[4](t))*(.75+.25*fv[3](t));
    if(m.at==="as")v+=.025*w(.35)(t)+.012*w(.9,1)(t);
    if(m.at==="tdp"&&t>m.a0&&t<m.a1){const u=t-m.a0,D_=m.a1-m.a0;v+=Math.min(1,u/.15,(D_-u)/.3)*(.3+.85*Math.abs(Math.sin(Math.PI*u/1.25)))*Math.sin(2*Math.PI*3.7*u+.9*Math.sin(Math.PI*u/1.25))}
    e[i]=v;pl[i]=b;
  }
  const o={L,N,e,pl};cache.set(d.id,o);return o;
}
const at=(o,buf,t)=>buf[((Math.floor(t*FS)%o.N)+o.N)%o.N];

/* ---------- Écran de scope (balayage) ---------- */
const C={bg:"#071510",grid:"rgba(120,220,175,.09)",ecg:"#5ef0a5",pl:"#63c9f5",p:"#ffd166",bad:"#ff6b5e"};
function fit(cv,h){const w=Math.max(120,Math.floor(cv.clientWidth)),k=Math.min(3,devicePixelRatio||1);cv.width=w*k;cv.height=h*k;const c=cv.getContext("2d");c.setTransform(k,0,0,k,0,0);c.lineJoin=c.lineCap="round";return [c,w]}
function Scope(cv,d,o={}){this.cv=cv;this.d=d;this.o=o;this.h=o.h||88;this.pps=o.pps||70;this.L=loop(d);this.off=o.sync?0:D.indexOf(d)*.37;this.resize()}
Scope.prototype.resize=function(){[this.c,this.w]=fit(this.cv,this.h);this.draw(this.last??null)};
Scope.prototype.draw=function(T){
  this.last=T;const {c,w,h,pps,L,d}=this,still=T===null,t=(still?0:T+this.off),pl=this.o.pleth,eh=pl?h*.68:h,base=eh*.66,mv=eh*.42,gap=still?0:16;
  c.fillStyle=C.bg;c.fillRect(0,0,w,h);c.strokeStyle=C.grid;c.lineWidth=1;c.beginPath();
  for(let x=0;x<w;x+=pps*.2){c.moveTo(x,0);c.lineTo(x,h)}for(let y=0;y<h;y+=pps*.2){c.moveTo(0,y);c.lineTo(w,y)}c.stroke();
  const W=w/pps,head=still?w:(t%W)*pps,T0=still?0:t-t%W,tx=x=>x<=head?T0+x/pps:T0-W+x/pps;
  const plot=(buf,y0,k,col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();let pen=false;
    for(let x=0;x<w;x+=.5){if(!still&&x>head&&x<head+gap||tx(x)<0){pen=false;continue}const y=y0-at(L,buf,tx(x))*k;pen?c.lineTo(x,y):c.moveTo(x,y);pen=true}c.stroke()};
  plot(L.e,base,mv,C.ecg,2);
  if(pl)plot(L.pl,h-9,h*.17,C.pl,1.8);
  if(!still&&head<w){c.fillStyle=C.ecg;c.beginPath();c.arc(head,base-at(L,L.e,t)*mv,3.6,0,7);c.fill();
    if(pl){c.fillStyle=C.pl;c.beginPath();c.arc(head,h-9-at(L,L.pl,t)*h*.17,3,0,7);c.fill()}}
};

/* ---------- Schéma du cœur (repère 200 x 190) ---------- */
const SA=[52,40],AV=[97,86],HIS=[100,104],LB=[[100,104],[112,132],[126,160],[150,146],[163,112]],RB=[[100,104],[90,132],[76,156],[50,142],[40,112]],KENT=[[150,52],[170,90],[160,120]],APEX=[78,158];
const lerp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
const along=(p,k)=>{const n=p.length-1,x=Math.max(0,Math.min(.9999,k))*n,i=x|0;return lerp(p[i],p[i+1],x-i)};
const bump=(x,d)=>x<0||x>d?0:Math.sin(Math.PI*x/d);
function Heart(cv,d){this.cv=cv;this.d=d;this.resize()}
Heart.prototype.resize=function(){[this.c,this.w]=fit(this.cv,190);this.draw(this.last??null)};
Heart.prototype.draw=function(T){
  this.last=T;const c=this.c,d=this.d,m=d.m,L=m.L,still=T===null,t=still?(m.R[0]?.t??.4):((T%L)+L)%L;
  const st=getComputedStyle(this.cv),ink=st.getPropertyValue("--ink").trim(),mut=st.getPropertyValue("--muted").trim();
  c.clearRect(0,0,this.w,190);c.save();c.translate(this.w/2-100,0);
  let a=0,rv=0,lv=0;const dots=[],cross=[],rings=[],near=(e)=>{let x=t-e;if(x<-.5)x+=L;if(x>L-.5)x-=L;return x};
  for(const p of m.P){const x=near(p.t-.045);a=Math.max(a,bump(x-.02,.22));
    const from=p.ect?(p.retro?AV:[146,40]):SA,to=p.retro?SA:AV;
    if(x>=0&&x<.1)dots.push(lerp(from,to,x/.1));
    if(p.retro)continue;
    if(p.q){const wait=near(p.q-.05);if(x>=.1&&wait<0)dots.push(AV)}
    else if(x>=.1&&x<.55){cross.push(AV);dots.push(AV)}}
  for(const r of m.R){const x=near(r.t-.05),k=r.dead?.22:1,k2=k*(r.pls===undefined?1:Math.max(.35,Math.min(1,r.pls)));
    const dr=r.k==="rbbb"?.09:0,dl=r.k==="lbbb"?.09:0;
    rv=Math.max(rv,k2*bump(x-.05-dr,.3));lv=Math.max(lv,k2*bump(x-.05-dl,.3));
    if(x<0||x>.16)continue;const q=x/.1;
    if(!r.src||r.src==="j"||r.src==="ap"){
      if(r.src==="ap")dots.push(along(KENT,x/.07));
      if(x<.03)dots.push(lerp(AV,HIS,x/.03));else{const y=(x-.03)/.09;if(y<=1){if(r.k!=="rbbb")dots.push(along(RB,y));if(r.k!=="lbbb")dots.push(along(LB,y))}}
    }else{const o=r.src==="pm"?APEX:r.src==="tv"?[138,136]:[134,142];rings.push([o,q])}}
  if(!still){
    if(m.at==="fa"||m.at==="fv"||m.at==="fl"||m.at==="avn"||m.at==="tv"||m.at==="tdp"){
      if(m.at==="fa"){a=.35+.2*Math.sin(T*47)*Math.sin(T*31);for(let i=0;i<9;i++)dots.push([(i%2?72:130)+24*Math.sin(T*(9+i)+i*2),52+15*Math.cos(T*(11+i*.7)+i)])}
      if(m.at==="fl"){const h=T*2*Math.PI*5/1;a=.45+.35*Math.sin(h);for(let i=0;i<4;i++)dots.push([70+21*Math.cos(h-i*.28),56+15*Math.sin(h-i*.28)])}
      if(m.at==="avn"){const h=T*2*Math.PI/.33;for(let i=0;i<3;i++)dots.push([97+8*Math.cos(h-i*.4),84+9*Math.sin(h-i*.4)]);a=bump(((T-.42)%.33+.33)%.33,.2)*.7}
      if(m.at==="tv"){const h=T*2*Math.PI/.36;for(let i=0;i<4;i++)dots.push([136+15*Math.cos(h-i*.3),134+15*Math.sin(h-i*.3)])}
      if(m.at==="fv"){rv=.3+.2*Math.sin(T*41)*Math.sin(T*23);lv=.3+.2*Math.sin(T*37)*Math.sin(T*19);for(let i=0;i<13;i++)dots.push([(i%2?72:130)+22*Math.sin(T*(8+i)+i*2),130+22*Math.cos(T*(9+i*.6)+i)])}
      if(m.at==="tdp"&&t>m.a0&&t<m.a1){const u=t-m.a0,h=u*2*Math.PI/1.25;lv=rv=.35+.25*Math.sin(u*2*Math.PI*3.7);for(let i=0;i<5;i++)dots.push([100+40*Math.cos(h-i*.12),130+24*Math.sin(h-i*.12)])}
    }}
  const chamber=(path,cx,cy,k,hot)=>{const s=1-.1*k;c.save();c.translate(cx,cy);c.scale(s,s);c.translate(-cx,-cy);c.beginPath();path();c.closePath();
    c.fillStyle=mixc("#e9b5ae",hot,k);c.fill();c.lineWidth=5;c.strokeStyle="#a83a45";c.stroke();c.restore()};
  chamber(()=>{c.moveTo(94,30);c.bezierCurveTo(60,18,34,30,34,56);c.bezierCurveTo(34,74,46,80,94,80)},66,54,a,"#ffb13d");
  chamber(()=>{c.moveTo(106,30);c.bezierCurveTo(140,18,166,30,166,56);c.bezierCurveTo(166,74,154,80,106,80)},134,54,a,"#ffb13d");
  chamber(()=>{c.moveTo(94,92);c.lineTo(36,92);c.bezierCurveTo(26,130,58,162,94,176)},70,122,rv,"#e8402f");
  chamber(()=>{c.moveTo(106,92);c.lineTo(166,92);c.bezierCurveTo(174,134,142,172,106,180)},132,126,lv,"#e8402f");
  /* voies de conduction */
  const pth=(p,off)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.setLineDash(off?[3,5]:[]);c.strokeStyle=off?"#6b6b6b":"#fff6d8";c.lineWidth=3;c.stroke();c.setLineDash([])};
  const k=m.R[0]?.k;pth([SA,AV,HIS]);pth(LB,k==="lbbb");pth(RB,k==="rbbb");
  if(m.R[0]?.src==="ap"){pth(KENT);c.strokeStyle="#ffb13d";c.lineWidth=2;c.stroke()}
  if(k==="lbbb")cross.push([112,132]);if(k==="rbbb")cross.push([90,132]);if(d.id==="bav3")cross.push(HIS);
  if(m.S){c.strokeStyle="#4a5f8a";c.lineWidth=3;c.beginPath();c.moveTo(60,0);c.bezierCurveTo(64,60,88,90,APEX[0],APEX[1]);c.stroke();
    for(const s of m.S){const x=near(s);if(x>=0&&x<.16){c.fillStyle="#ffe14d";c.beginPath();const [X,Y]=APEX;c.moveTo(X+3,Y-13);c.lineTo(X-7,Y+2);c.lineTo(X,Y+2);c.lineTo(X-3,Y+13);c.lineTo(X+8,Y-3);c.lineTo(X+1,Y-3);c.fill()}}}
  if(d.id==="tv"){c.fillStyle="rgba(70,40,45,.55)";c.beginPath();c.ellipse(136,134,9,9,0,0,7);c.fill()}
  for(const [q,col] of [[SA,"#ffd84d"],[AV,"#ffd84d"]]){c.fillStyle=col;c.strokeStyle="#5a3b00";c.lineWidth=1.5;c.beginPath();c.arc(q[0],q[1],6,0,7);c.fill();c.stroke()}
  for(const [o,q] of rings){c.strokeStyle=`rgba(255,240,150,${1-Math.min(1,q/1.6)})`;c.lineWidth=4;c.beginPath();c.arc(o[0],o[1],6+34*q,0,7);c.stroke();c.fillStyle="#fff3a0";c.beginPath();c.arc(o[0],o[1],6,0,7);c.fill()}
  for(const q of dots){c.fillStyle="rgba(255,250,200,.4)";c.beginPath();c.arc(q[0],q[1],9,0,7);c.fill();c.fillStyle="#fffbe0";c.strokeStyle="#7a5200";c.lineWidth=1;c.beginPath();c.arc(q[0],q[1],4.5,0,7);c.fill();c.stroke()}
  for(const [x,y] of cross){c.lineCap="round";for(const [col,lw] of [["#fff",8],["#c4161c",4.5]]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(x-7,y-7);c.lineTo(x+7,y+7);c.moveTo(x+7,y-7);c.lineTo(x-7,y+7);c.stroke()}}
  c.restore();
};
function mixc(a,b,k){k=Math.max(0,Math.min(1,k));const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),p=h(a),q=h(b);return `rgb(${p.map((v,i)=>Math.round(v+(q[i]-v)*k))})`}

/* ---------- Tracé papier annoté (fixe, défile au doigt) ---------- */
function paper(cv,d){
  const S=Math.min(7,Math.max(5,d.m.L)),pps=90,H=150,base=98,mv=36,w=Math.round(S*pps);cv.style.width=w+"px";
  const [c]=fit(cv,H),st=getComputedStyle(cv),ink=st.getPropertyValue("--ink").trim(),L=loop(d),m=d.m;
  c.fillStyle="#fff7f5";c.fillRect(0,0,w,H);
  for(let i=0;i*3.6<=w;i++){c.strokeStyle=i%5?"rgba(214,90,80,.13)":"rgba(214,90,80,.36)";c.beginPath();c.moveTo(i*3.6,0);c.lineTo(i*3.6,H);c.stroke()}
  for(let i=0;i*3.6<=H;i++){c.strokeStyle=i%5?"rgba(214,90,80,.13)":"rgba(214,90,80,.36)";c.beginPath();c.moveTo(0,i*3.6);c.lineTo(w,i*3.6);c.stroke()}
  c.strokeStyle="#14211d";c.lineWidth=1.9;c.beginPath();for(let x=0;x<=w;x+=.5){const y=base-at(L,L.e,x/pps)*mv;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  c.font='700 13px "Atkinson Hyperlegible",system-ui,sans-serif';c.textAlign="center";
  const lab=(t,s,col,y)=>{const x=t*pps;if(x<8||x>w-8)return;c.fillStyle=col;c.fillText(s,x,y)};
  for(let n=0;n*m.L<S;n++){const o=n*m.L;
    for(const p of m.P){lab(p.t+o,"P",p.q||d.id==="bav3"||p.retro?"#1f5fbf":"#c4161c",H-22);if(!p.q&&d.id!=="bav3"&&!p.retro)lab(p.t+o,"bloquée","#c4161c",H-8)}
    if(/^(normal|bav1|mobitz|wpw$)/.test(d.id))for(const p of m.P)if(p.q){const a=(p.t-.045+o)*pps,b=(p.q-(d.id==="wpw"?.09:.03)+o)*pps;c.strokeStyle="#1f5fbf";c.lineWidth=2;c.beginPath();c.moveTo(a,H-16);c.lineTo(b,H-16);c.stroke();lab((a+b)/2/pps,"PR","#1f5fbf",H-3)}
    const dense=m.R.length/m.L>2.4;for(const [i,r] of m.R.entries())if(!dense||(i+n*m.R.length)%2===0)lab(r.t+o,r.src==="v"&&/esv|gemin/.test(d.id)?"ESV":"QRS","#14211d",14);
    for(const s of m.S||[])lab(s+o,"spike","#7a3fb0",H-8);
    if(m.at==="fl")lab(.75+o,"ondes F","#1f5fbf",H-8);
    if(m.at==="tdp"){lab(3.4+o,"torsade","#c4161c",H-6);lab(.52+o,"QT long","#1f5fbf",H-6)}
    if(d.id==="pause")lab(3.5+o,"pause","#c4161c",H-22);
  }
}

/* ---------- Horloge ---------- */
let live=[],io=null,clock=0,last=0,on=false,paused=false,slow=false,quiz=null;
const calm=matchMedia("(prefers-reduced-motion: reduce)");
function tick(){
  if(!on)return;
  if(!live.length||!live[0].cv.isConnected){halt();return}
  const n=performance.now(),dt=Math.min(.06,(n-last)/1000);last=n;
  if(!paused&&!document.hidden){clock+=dt*(slow?.35:1);for(const s of live)if(s.seen)s.draw(clock)}
  requestAnimationFrame(tick);
}
function halt(){on=false;if(io){io.disconnect();io=null}live=[]}
function mount(root){
  halt();clock=0;
  root.querySelectorAll("canvas[data-sc]").forEach(cv=>live.push(new Scope(cv,BY.get(cv.dataset.sc),cv.dataset.big?{h:190,pps:80,pleth:true,sync:true}:{})));
  root.querySelectorAll("canvas[data-ht]").forEach(cv=>live.push(new Heart(cv,BY.get(cv.dataset.ht))));
  root.querySelectorAll("canvas[data-pa]").forEach(cv=>document.fonts.ready.then(()=>paper(cv,BY.get(cv.dataset.pa))));
  if(calm.matches||!live.length)return;
  live.forEach(s=>s.seen=false);
  io=new IntersectionObserver(es=>es.forEach(e=>{const s=live.find(x=>x.cv===e.target);if(s)s.seen=e.isIntersecting}));
  live.forEach(s=>io.observe(s.cv));on=true;last=performance.now();requestAnimationFrame(tick);
}
let rz;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>live.forEach(s=>{if(s.cv.isConnected&&Math.floor(s.cv.clientWidth)!==s.w)s.resize()}),120)});

/* ---------- Affichage ---------- */
const STYLE=`<style>
.ry{padding-block:22px 44px}.ry h1{font-size:clamp(1.7rem,4.5vw,2.4rem);line-height:1.1}.ry .lead{color:var(--muted);max-width:60ch;margin:10px 0 0}
.ry h2{font-size:1.35rem;margin:28px 0 12px}.ry canvas{display:block;width:100%}
.ry-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.ry-c{display:block;background:var(--surface);border-radius:var(--r);overflow:hidden;color:var(--ink);text-decoration:none;min-width:0}
.ry-c canvas{height:88px}.ry-c div{padding:12px 14px 14px}.ry-c b{display:block;font:700 1.12rem/1.2 var(--f-display)}.ry-c span{display:block;color:var(--muted);margin-top:3px;font-size:.95rem}
.ry-c:focus-visible,.ry summary:focus-visible,.ry-back:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ry-g{display:inline-block;font:700 .85rem/1 var(--f-body);padding:7px 11px;border-radius:99px;background:var(--ok-bg);color:var(--ok)}
.ry-g.g1{background:var(--soft);color:var(--ink)}.ry-g.g2,.ry-g.g3{background:var(--danger-bg);color:var(--danger)}
.ry-c .ry-g{display:inline-block;margin-top:9px;font-size:.82rem;color:var(--ok)}.ry-c .ry-g.g1{color:var(--ink)}.ry-c .ry-g.g2,.ry-c .ry-g.g3{color:var(--danger)}
.ry-back{display:inline-flex;align-items:center;min-height:44px;color:var(--accent);font-weight:700;text-decoration:none;border-radius:8px}
.ry-mon{background:${C.bg};border-radius:var(--r);overflow:hidden;margin-top:14px;color:#fff}
.ry-mon header{display:flex;justify-content:space-between;align-items:flex-end;padding:12px 16px 6px;gap:12px}
.ry-mon header div{line-height:1.1}.ry-mon small{display:block;font-size:.85rem;opacity:.85}.ry-mon strong{font:600 2rem/1 "IBM Plex Mono",monospace}
.ry-mon .e{color:${C.ecg}}.ry-mon .p{color:${C.pl};text-align:right}.ry-mon .p strong{font-size:1.15rem}.ry-mon canvas{height:190px}
.ry-duo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;align-items:start;margin-top:14px}
.ry-box{background:var(--surface);border-radius:var(--r);padding:16px;min-width:0}.ry-box h3{font-size:1.15rem;margin-bottom:8px}.ry-box p{margin:0 0 8px}.ry-box ul{margin:0;padding-left:20px}.ry-box li{margin:4px 0}
.ry-box canvas[data-ht]{height:190px}.ry-key{color:var(--muted);font-size:.88rem}
.ry-bar{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.ry-pap{overflow-x:auto;border-radius:12px;-webkit-overflow-scrolling:touch}.ry-pap canvas{height:150px;max-width:none}
.ry dl{margin:0}.ry dl div{display:grid;grid-template-columns:96px minmax(0,1fr);gap:10px;padding:9px 0;border-top:1px solid var(--line)}.ry dl div:first-child{border:0;padding-top:0}.ry dt{font-weight:700}.ry dd{margin:0}
.ry-al{background:var(--role-bg)}.ry-co{background:var(--surface);border-radius:16px;padding:0 16px;margin-top:10px}
.ry-co summary{cursor:pointer;min-height:54px;display:flex;align-items:center;font-weight:700;list-style:none;gap:10px;border-radius:8px}.ry-co summary::-webkit-details-marker{display:none}.ry-co summary::after{content:"+";margin-left:auto;font-size:1.4rem;color:var(--accent)}.ry-co[open] summary::after{content:"−"}
.ry-co h4{margin:12px 0 4px;font:700 1rem var(--f-body)}.ry-co ul{margin:0 0 6px;padding-left:20px}.ry-co li{margin:3px 0}.ry-co>a{display:flex;align-items:center;min-height:44px;color:var(--accent);font-weight:700}
.ry-co .ecg-panel{padding:0 0 14px;margin:0}
.ry-pn{display:flex;justify-content:space-between;gap:10px;margin-top:22px}.ry-pn a{flex:1;text-decoration:none;text-align:center;display:flex;align-items:center;justify-content:center}
.ry-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:14px}.ry-opts .btn{min-height:56px;padding:8px}.ry-q{max-width:640px}.ry-fb{margin-top:14px}.ry-fb p{margin:0 0 12px}.ry-fb a{color:var(--accent);font-weight:700;display:flex;align-items:center;min-height:44px}
.ry-axe table{width:100%;border-collapse:collapse}.ry-axe th,.ry-axe td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--line);vertical-align:top}.ry-axe th{font-size:.8rem;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}.ry-axe td:nth-child(-n+2){font:700 1.1rem var(--f-display);text-align:center;width:44px}.ry-small{color:var(--muted);font-size:.9rem;margin:10px 0 0}
.ry-st{margin:0;padding:0;list-style:none;counter-reset:s}.ry-st li{counter-increment:s;display:grid;grid-template-columns:36px minmax(0,1fr);gap:12px;padding:12px 0;border-top:1px solid var(--line);margin:0}.ry-st li:first-child{border:0}.ry-st li::before{content:counter(s);width:36px;height:36px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font:700 1.05rem var(--f-display)}
@media (max-width:720px){.ry-grid,.ry-duo{grid-template-columns:minmax(0,1fr)}}
</style>`;
const grav=d=>`<span class="ry-g g${d.g}">${GR[d.g]}</span>`;
const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const sheet=id=>{const p=SMUR_INDEX.get(id);return p?`<details class="ry-co"><summary>${esc(p.t)}</summary>${typeof smurFlow==="function"?smurFlow(id):""}${p.s.map(([h,l])=>`<h4>${esc(h)}</h4>${ul(l)}`).join("")}<a href="#${id}">Ouvrir la fiche SMUR</a></details>`:""};
const fiche=id=>{const f=F.find(x=>x.id===id);return f?`<details class="ry-co"><summary>Fiche : ${esc(f.t)}</summary><p>${esc(f.one)}</p><h4>Signes</h4>${ul(f.signes)}<h4>Examens</h4>${ul(f.exam)}<h4>Traitement</h4>${ul(f.ttt)}<h4>Rôle infirmier</h4>${ul(f.role)}<h4>Signes d'alerte</h4>${ul(f.alert)}<a href="#${id}">Ouvrir la fiche complète</a></details>`:""};
const tabs=k=>`<nav class="subtabs" aria-label="Module ECG">${[["rythmes","Rythmes"],["rythmes-cours","Cours"],["ecg-ions","Ions"],["rythmes-quiz","Quiz"]].map(([h,t])=>`<a class="tab" href="#${h}" aria-pressed="${h===k}"${h===k?' aria-current="page"':""}>${t}</a>`).join("")}</nav>`;
window.ecgTabs=tabs;
const monitor=(d,blind)=>`<div class="ry-mon"><header><div class="e"><small>ECG ${d.lead||"D2"}</small><strong>${d.fc}</strong></div><div class="p"><small>Pouls</small><strong>${d.f==="acr"?"absent":d.g===2&&/^(tv|torsade|fa-wpw|pm-capture)$/.test(d.id)?"faible":"présent"}</strong></div></header><canvas data-sc="${d.id}" data-big="1" role="img" aria-label="${blind?"Tracé à identifier":esc(d.n+" : "+d.s)}"></canvas></div>`;
const NOTE=`<p class="note">Tracés calculés et simplifiés pour la révision, en une seule dérivation. Un vrai diagnostic se fait sur un ECG 12 dérivations, avec le patient sous les yeux. Les traitements relèvent de la prescription médicale et des protocoles de ton service.</p>`;

function vList(host){
  host.innerHTML=`${STYLE}<section class="ry"><h1>Module ECG</h1><p class="lead">Touche un rythme pour voir le cœur battre en même temps que le tracé, avec l'explication et la conduite infirmière.</p>${tabs("rythmes")}
  ${FAM.map(([k,t])=>`<h2>${t}</h2><div class="ry-grid">${D.filter(d=>d.f===k).map(d=>`<a class="ry-c" href="#rythme-${d.id}"><canvas data-sc="${d.id}" aria-hidden="true"></canvas><div><b>${d.n}</b><span>${d.s}</span>${grav(d)}</div></a>`).join("")}</div>`).join("")}${NOTE}</section>`;
  mount(host);
}
function vOne(host,d){
  const i=D.indexOf(d),a=D[i-1],b=D[i+1],lab=["Fréquence","Régularité","Onde P","PR","QRS"];
  paused=false;
  host.innerHTML=`${STYLE}<section class="ry"><a class="ry-back" href="#rythmes">← Tous les rythmes</a><h1>${d.n}</h1><p class="lead" style="margin-bottom:10px">${d.s}.</p>${grav(d)}
  ${monitor(d)}
  ${calm.matches?"":`<div class="ry-bar"><button class="btn" id="ry-p">Mettre en pause</button><button class="btn" id="ry-s" aria-pressed="${slow}">Ralenti</button></div>`}
  <div class="ry-duo"><div class="ry-box"><h3>Ce qui se passe dans le cœur</h3><canvas data-ht="${d.id}" role="img" aria-label="Schéma animé du cœur : ${esc(d.n)}"></canvas><p class="ry-key">En haut les oreillettes, en bas les ventricules. Le point clair est l'influx électrique. Le ventricule droit est dessiné à gauche, comme face au patient.</p><p>${d.why}</p></div>
  <div class="ry-box"><h3>Le reconnaître</h3><dl>${d.crit.map((x,j)=>`<div><dt>${lab[j]}</dt><dd>${x}</dd></div>`).join("")}</dl></div></div>
  <div class="ry-box" style="margin-top:14px"><h3>Le tracé sur papier</h3><div class="ry-pap" tabindex="0" role="group" aria-label="Tracé annoté, défile horizontalement"><canvas data-pa="${d.id}" role="img" aria-label="Tracé annoté : ${esc(d.n)}"></canvas></div><p class="ry-key" style="margin:8px 0 0">Un grand carreau vaut 0,20 s et 0,5 mV. Fais glisser pour voir la suite.</p></div>
  <div class="ry-duo">${d.cause?`<div class="ry-box"><h3>Causes à évoquer</h3>${li(d.cause)}</div>`:""}<div class="ry-box ry-al"><h3>Rôle infirmier</h3>${li(d.role)}</div></div>
  ${d.pr.length||d.fi||d.ion?`<h2>Cours et conduite à tenir</h2>${d.pr.map(sheet).join("")}${d.fi?fiche(d.fi):""}${d.ion?`<a class="ry-back" href="#ecg-ions">Voir l'effet du potassium, du calcium et du magnésium</a>`:""}`:""}
  <nav class="ry-pn" aria-label="Rythme précédent ou suivant">${a?`<a class="btn" href="#rythme-${a.id}">← ${a.n}</a>`:""}${b?`<a class="btn" href="#rythme-${b.id}">${b.n} →</a>`:""}</nav>${NOTE}</section>`;
  mount(host);
  const p=host.querySelector("#ry-p"),s=host.querySelector("#ry-s");
  if(p)p.onclick=()=>{paused=!paused;p.textContent=paused?"Reprendre":"Mettre en pause"};
  if(s)s.onclick=()=>{slow=!slow;s.setAttribute("aria-pressed",String(slow))};
}
const STEPS=["<b>Le patient d'abord.</b> Conscient ? Pouls ? Tolérance ? Un tracé ne se lit jamais seul.","<b>La fréquence.</b> 300 divisé par le nombre de grands carreaux entre deux QRS. Si c'est irrégulier : compter les QRS sur 6 secondes (30 grands carreaux) et multiplier par 10.","<b>La régularité.</b> Régulier, irrégulier par cycles, ou totalement irrégulier (pense FA) ?","<b>L'axe.</b> Regarde DI et aVF : les deux positifs, axe normal. DI positif et aVF négatif : axe gauche (hémibloc antérieur gauche s'il dépasse −30°). DI négatif et aVF positif : axe droit.","<b>Les ondes P.</b> Présentes ? Identiques ? Une avant chaque QRS ?","<b>Le PR.</b> Entre 0,12 et 0,20 s ? Constant, ou qui s'allonge ? Certaines P sont-elles bloquées ?","<b>Les QRS.</b> Fins : ça vient d'en haut. Larges (0,12 s ou plus) : ventricule, bloc de branche ou préexcitation.","<b>ST, T et QT.</b> Ischémie, trouble ionique, risque de torsade ?"];
function vCours(host){
  host.innerHTML=`${STYLE}<section class="ry"><h1>Module ECG</h1><p class="lead">Tous les cours de Soignote sur l'ECG et le rythme, au même endroit.</p>${tabs("rythmes-cours")}
  <h2>Lire un tracé en 8 étapes</h2><div class="ry-box"><ol class="ry-st">${STEPS.map(x=>`<li><span>${x}</span></li>`).join("")}</ol></div>
  <h2>Les bases</h2>${["smur-scope","smur-ecg"].map(sheet).join("")}
  <h2>Ischémie et infarctus</h2><details class="ry-co"><summary>Comprendre ST+ et ST−</summary>${ecgSTPanel()}</details>${["smur-sca-diag","smur-sca-strat"].map(sheet).join("")}${fiche("sca")}
  <h2>Troubles du rythme et de conduction</h2>${["smur-trc","smur-tachy","smur-brady","smur-fa48"].map(sheet).join("")}${fiche("fa")}${fiche("bav")}
  <h2>L'axe et les hémiblocs</h2><div class="ry-box ry-axe"><table><thead><tr><th scope="col">DI</th><th scope="col">aVF</th><th scope="col">Axe</th><th scope="col">À évoquer</th></tr></thead><tbody>
  <tr><td>+</td><td>+</td><td>Normal (−30° à +90°)</td><td>—</td></tr>
  <tr><td>+</td><td>−</td><td>Gauche</td><td>Hémibloc antérieur gauche si au-delà de −30° : qR en DI et aVL, rS en DII, DIII, aVF ; QRS fin</td></tr>
  <tr><td>−</td><td>+</td><td>Droit</td><td>Hémibloc postérieur gauche si au-delà de +100°, une fois éliminés cœur droit, embolie pulmonaire et sujet longiligne</td></tr>
  <tr><td>−</td><td>−</td><td>Extrême</td><td>Origine ventriculaire, inversion d'électrodes : refaire le tracé</td></tr></tbody></table>
  <p class="ry-small">Un hémibloc seul est rarement grave. Associé à un bloc de branche droit, c'est un bloc bifasciculaire : surveiller l'apparition d'un BAV.</p></div>
  <h2>Arrêt cardiaque et appareils</h2>${["smur-acr","smur-acr-causes","smur-choc-electrique","smur-dai"].map(sheet).join("")}${fiche("acr")}
  <h2>Médicaments du rythme</h2>${["smur-cordarone","smur-striadyne","smur-digoxine","smur-atropine"].map(sheet).join("")}
  <h2>Troubles ioniques</h2><a class="btn primary" href="#ecg-ions" style="text-decoration:none;display:inline-flex;align-items:center">Voir les tracés potassium, calcium, magnésium</a>${NOTE}</section>`;
  halt();
}
/* Leurres choisis à la main : jamais deux réponses défendables pour un même tracé. */
const CONF={normal:["bav1","tachy-sinusale","wpw","fa"],"brady-sinusale":["bav3","jonctionnel","mobitz2","normal"],"tachy-sinusale":["tsv","fa","flutter","tv"],pause:["mobitz2","asystolie","mobitz1","pm-capture"],esa:["esv","fa","mobitz1"],fa:["flutter","tachy-sinusale","mobitz1","esa"],flutter:["fa","normal","bav21","tsv"],tsv:["tachy-sinusale","fa","tv","flutter"],wpw:["normal","bav1","bbd"],"fa-wpw":["tv","tsv","fv","torsade"],jonctionnel:["brady-sinusale","bav3","fa"],bav1:["normal","mobitz1","mobitz2","brady-sinusale"],mobitz1:["mobitz2","bav1","bav3","fa"],mobitz2:["mobitz1","bav3","pause","bav21"],bav21:["bav3","brady-sinusale","mobitz1"],bav3:["brady-sinusale","mobitz1","jonctionnel","bav1"],esv:["esa","trigeminisme","torsade"],bigeminisme:["esv","trigeminisme","tv"],trigeminisme:["bigeminisme","esa","mobitz1"],riva:["tv","normal","pm"],tv:["torsade","tsv","fv","riva"],torsade:["tv","fv","fa-wpw"],fv:["torsade","tv","asystolie","fa"],asystolie:["fv","aesp","pause"],aesp:["normal","asystolie","brady-sinusale"],pm:["riva","tv","bbd"],"pm-capture":["pm","pause","bav3"]};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function vQuiz(host){
  if(!quiz)quiz={deck:mix(Object.keys(CONF)).slice(0,10),i:0,ok:0};
  const head=`${STYLE}<section class="ry"><h1>Module ECG</h1>${tabs("rythmes-quiz")}<div class="ry-q">`;
  if(quiz.i>=quiz.deck.length){halt();
    host.innerHTML=`${head}<div class="ry-box" style="margin-top:14px"><h3>${quiz.ok} sur ${quiz.deck.length}</h3><p>${quiz.ok===quiz.deck.length?"Sans faute.":"Revois les rythmes manqués, puis recommence."}</p><button class="btn primary" id="ry-again">Recommencer</button></div></div></section>`;
    host.querySelector("#ry-again").onclick=()=>{quiz=null;vQuiz(host)};return}
  const d=BY.get(quiz.deck[quiz.i]),opts=mix([d.id,...mix(CONF[d.id]).slice(0,3)]);
  host.innerHTML=`${head}<p style="margin:14px 0 0">Rythme ${quiz.i+1} sur ${quiz.deck.length}</p><h2 style="margin:4px 0 0">Quel est ce rythme ?</h2>${monitor(d,true)}
  <div class="ry-opts">${opts.map(o=>`<button class="btn" data-o="${o}">${BY.get(o).n}</button>`).join("")}</div><div class="ry-fb" aria-live="polite"></div></div></section>`;
  paused=false;slow=false;mount(host);
  host.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{
    const good=b.dataset.o===d.id;if(good)quiz.ok++;
    host.querySelectorAll("[data-o]").forEach(x=>{x.disabled=true;if(x.dataset.o===d.id)x.classList.add("good");else if(x===b)x.classList.add("bad")});
    host.querySelector(".ry-fb").innerHTML=`<p><b>${good?"Exact.":"C'était : "+d.n+"."}</b> ${d.s}. ${d.why}</p><button class="btn primary" id="ry-n">${quiz.i+1<quiz.deck.length?"Rythme suivant":"Voir le score"}</button>`;
    host.querySelector("#ry-n").onclick=()=>{quiz.i++;vQuiz(host);scrollTo(0,0)};
  });
}
window.ECG_RYTHMES=D.map(d=>[d.id,d.n,d.s]);
/* Renvoie true si l'adresse appartient au module. */
window.routeRythmes=function(host,id){
  if(id==="rythmes")vList(host);
  else if(id==="rythmes-cours")vCours(host);
  else if(id==="rythmes-quiz"){quiz=null;vQuiz(host)}
  else if(id.startsWith("rythme-")&&BY.has(id.slice(7)))vOne(host,BY.get(id.slice(7)));
  else return false;
  return true;
};
})();
