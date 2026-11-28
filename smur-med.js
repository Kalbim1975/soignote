/* Guide SMUR : chapitres et fiches médicaments.
   Guide SMUR version 2 (2026) : adapté du Guide thérapeutique SMUR-Urgences (édition 2019) et mis à jour.
   Format d'un protocole : {id, ch, t, sub, f:[ids de fiches Soignote liées], s:[[titre de section, [lignes]]], p:"pages du guide"} */
const SMUR_CH={
  med:{n:"Médicaments",c:"--c-pharma"},neuro:{n:"Neurologie",c:"--c-neuro"},cv:{n:"Cardio-vasculaire",c:"--c-cardio"},
  resp:{n:"Ventilation",c:"--c-pneumo"},trau:{n:"Traumatologie",c:"--c-loco"},analg:{n:"Analgésie",c:"--c-endo"},
  agph:{n:"Agents physiques",c:"--c-nephro"},tox:{n:"Toxicologie",c:"--c-infectio"},met:{n:"Métabolique",c:"--c-dig"},
  inf:{n:"Infectiologie",c:"--c-hemato"},coag:{n:"Coagulation",c:"--c-onco"},obst:{n:"Obstétrique",c:"--c-mat"},
  ped:{n:"Pédiatrie",c:"--c-ped"},psy:{n:"Psychiatrie",c:"--c-psy"},perf:{n:"Perfusion · transfusion",c:"--c-rea"},div:{n:"Divers",c:"--c-fonda"}
};
const D=(id,t,sub,s,p,f)=>({id:"smur-"+id,ch:"med",t,sub,s,p,f:f||[]});
const SMUR=[
D("gamma","Repères de dilution et calcul de débit PSE","Unités, dilutions standard, formules",[
 ["Unités",["γ (gamma) = µg : 1 mg = 1 000 µg","Dilutions au sérum salé isotonique sauf mention G5 %"]],
 ["Formules de débit PSE (ml/h)",["µg/kg/min : poso × 60 × poids ÷ (1 000 × concentration en mg/ml)","µg/kg/h : poso × poids ÷ (1 000 × concentration)","mg/kg/h : poso × poids ÷ concentration","mg/kg/j : poso × poids ÷ (24 × concentration)","UI/kg/h : poso × poids ÷ concentration en UI/ml","Le calculateur SAP de l'onglet Doses fait ces calculs"]]],"p. 9-10",["calculs"]),
D("actilyse","Actilyse","Altéplase (rt-PA), thrombolytique",[
 ["Préparation",["PSE 50 mg dans 50 ml = 1 mg/ml"]],
 ["Posologie",["EP : bolus 10 mg puis 90 mg sur 2 h","AVC : 0,9 mg/kg sur 1 h dont 10 % en bolus (max 90 mg)","V2 : la ténectéplase est désormais le thrombolytique de 1re intention de l'AVC (avis HAS 2024) ; l'altéplase reste possible"]],
 ["Contre-indications",["Voir la fiche « Contre-indications de la thrombolyse »"]]],"p. 11",["avc","ep"]),
D("acupan","Acupan","Néfopam, antalgique palier 1",[
 ["Présentation",["Ampoule 2 ml = 20 mg"]],
 ["Posologie",["1 ampoule en perfusion sur plus de 20 min","PSE 40 mg / 40 ml (1 mg/ml) : 60 à 120 mg/24 h (max 120 mg/24 h)","Possible en sublingual sur un sucre"]],
 ["Contre-indications",["Moins de 15 ans, sujet âgé, antécédent d'épilepsie, adénome prostatique, glaucome"]]],"p. 11",["antalgiques"]),
D("anapen","Anapen","Stylo auto-injecteur d'adrénaline",[
 ["Présentation",["Adulte : 300 µg/0,3 ml","Enfant de moins de 30 kg : 150 µg/0,3 ml"]],
 ["Posologie",["1 injection IM, 2e injection à 15 min si besoin"]]],"p. 11",["anaphylaxie"]),
D("adrenaline","Adrénaline","Épinéphrine, sympathomimétique α et β",[
 ["⚠ Présentations",["Ampoules de 0,5 à 5 mg/ml : vérifier la concentration"]],
 ["Arrêt cardiaque",["Adulte : 1 mg IV toutes les 4 min (pur 1 mg/ml ou 1 mg dans 10 ml)","Enfant : 10 à 30 µg/kg (seringue 1 mg dans 10 ml = 0,1 mg/ml)"]],
 ["États de choc, asthme grave",["PSE 5 mg dans 50 ml = 100 µg/ml","Ex. 70 kg : 0,1 µg/kg/min ≈ 4,2 ml/h ; 0,5 µg/kg/min ≈ 21 ml/h"]],
 ["Choc anaphylactique",["IM : 0,01 mg/kg (max 0,5 mg), produit pur 1 mg/ml","Titration IV : 1 mg dans 20 ml (50 µg/ml), bolus de 50 µg = 1 ml"]],
 ["Laryngite, œdème de Quincke",["Aérosol : 2 mg dans 5 ml de sérum physiologique"]]],"p. 12",["acr","anaphylaxie","asthme"]),
D("anexate","Anexate","Flumazénil, antagoniste des benzodiazépines",[
 ["Présentation",["Ampoule 10 ml = 1 mg (0,1 mg/ml), utilisée pure"]],
 ["Posologie",["Bolus 3 ml puis 1 à 5 ml/h"]],
 ["Attention",["Action courte, risque de convulsions"]]],"p. 13",["bzd"]),
D("aspegic","Aspégic","Acétylsalicylate de lysine",[["Indication / posologie",["SCA : 250 mg IV"]]],"p. 13",["sca","antiagregants"]),
D("atarax","Atarax","Hydroxyzine",[
 ["Indications",["Anxiété, allergie, tachycardie sinusale, prémédication"]],
 ["Posologie",["Ampoule 2 ml = 100 mg (IM ou IV lente)","1 mg/kg : 1 ampoule dans 100 ml de salé en 5 min"]],
 ["Contre-indications",["1er trimestre de grossesse, glaucome, adénome prostatique","QT long, troubles du rythme ou facteur favorisant une arythmie"]]],"p. 13"),
D("atropine","Atropine","Sulfate d'atropine, parasympatholytique",[
 ["Présentation",["Ampoules de 0,25, 0,5 ou 1 mg/ml (IV lente, IM, SC)"]],
 ["Posologie",["BAV / bradycardie : 0,5 mg toutes les 10 min (max 3 mg) ; enfant 0,02 mg/kg","Intoxication cholinergique : 1 mg toutes les 10 min jusqu'aux signes d'atropinisation"]]],"p. 13",["bav"]),
D("atrovent","Atrovent","Ipratropium, bronchodilatateur anticholinergique",[
 ["Indications",["Asthme, BPCO"]],
 ["Présentation / préparation",["Ampoule 2 ml = 0,5 mg (pédiatrie 0,25 mg)","Aérosol : 1 ampoule + Bricanyl + 3 ml de sérum physiologique"]],
 ["Contre-indications",["Grossesse, allaitement (selon le guide)"]]],"p. 14",["asthme","bpco"]),
D("augmentin","Augmentin","Amoxicilline + acide clavulanique",[
 ["Préparation",["Flacon 1 ou 2 g dans 100 ml de sérum physiologique"]],
 ["Posologie",["Adulte : 2 g en 30 min puis 3 g/j","Enfant : 50 mg/kg/j"]]],"p. 14",["antibio"]),
D("bicar","Bicarbonate de sodium","Alcalinisant",[
 ["Présentations",["Isotonique 1,4 % : 167 mEq/l","4,2 % : 0,5 mEq/ml","Molaire 8,4 % : 1 mEq/ml"]],
 ["Indications",["Arrêt cardiaque (acidose, hyperkaliémie connue)","Acidose métabolique, hyperkaliémie : 5 mEq/min jusqu'à QRS fins","Crush syndrome : 1 mEq/kg","Intoxications aspirine, chloroquine, tricycliques"]],
 ["⚠ Attention",["Nécrose en cas d'extravasation"]]],"p. 14",["hyperk"]),
D("bricanyl","Bricanyl","Terbutaline, β2-mimétique",[
 ["Indications",["Asthme, BPCO"]],
 ["Présentations",["Suspension pour aérosol 2 ml = 5 mg","Injectable IV/SC 1 ml = 0,5 mg"]],
 ["Préparation",["Aérosol : Atrovent + Bricanyl + sérum physiologique"]]],"p. 14",["asthme","bpco"]),
D("bridion","Bridion","Sugammadex, antagoniste du rocuronium",[
 ["Présentation",["Ampoule 2 ml = 200 mg (100 mg/ml), à l'abri de la lumière"]],
 ["Posologie",["16 mg/kg en 10 s, effet immédiat (ex. 70 kg ≈ 11,2 ml)","1 seule injection par 24 h, ne pas mélanger"]],
 ["Effets indésirables",["Toux, bronchospasme, urticaire, hypotension sévère, tachycardie, œdème de Quincke"]]],"p. 15"),
D("brilique","Brilique","Ticagrélor, antiagrégant",[
 ["Posologie",["SCA : 180 mg (2 cp)"]],
 ["Contre-indications",["Hémorragie active, antécédent d'hémorragie intracrânienne, insuffisance hépatique, inhibiteurs du CYP3A4","Précaution : BPCO, asthme, BAV"]]],"p. 15",["sca","antiagregants"]),
D("calcium","Chlorure de calcium 10 %","",[
 ["Indications",["Hyperkaliémie, hypocalcémie","Transfusion massive : 1 g tous les 6 CGR","Intoxication aux inhibiteurs calciques, brûlure à l'acide fluorhydrique"]],
 ["Posologie",["Ampoule 10 ml = 1 g : 1 à 2 ampoules IV lente sur 5 min"]]],"p. 15",["hyperk"]),
D("celestene","Célestène","Bétaméthasone buvable",[["Indications / posologie",["Laryngite, asthme de l'enfant","Solution 0,5 mg/ml : 10 gouttes/kg × 2/j"]]],"p. 16",["laryngite"]),
D("celocurine","Célocurine","Suxaméthonium, curare dépolarisant",[
 ["Indication",["Intubation en séquence rapide, durée ≈ 2 min"]],
 ["Préparation / posologie",["Ampoule 2 ml = 100 mg dans 10 ml (10 mg/ml)","1 mg/kg (2 mg/kg avant 18 mois), après préoxygénation et hypnotique","Intuber après les fasciculations"]],
 ["Contre-indications",["Antécédent d'hyperthermie maligne, myopathie, plaie oculaire, hyperkaliémie, immobilisation prolongée (tétraplégie…)"]]],"p. 16"),
D("claforan","Claforan","Céfotaxime, C3G",[
 ["Indications",["Purpura fulminans, méningite, épiglottite"]],
 ["Posologie",["Adulte : 300 mg/kg/j IV (charge 50 mg/kg en 1 h si PSE)","Enfant : 50 mg/kg/j (méningite : voir protocole)"]]],"p. 16",["meningite","antibio"]),
D("clottafact","Clottafact","Fibrinogène",[["Posologie",["Hémorragie sévère : 1 à 2 g, objectif fibrinogène > 1 g/l (1,5 g/l en choc hémorragique)","Débit max 20 ml/min"]]],"p. 17",["chochemo"]),
D("contramal","Contramal","Tramadol, palier 2",[["Posologie",["Injectable 100 mg : 2 à 4 fois/j en perfusion de 15 min","LP 100 mg × 2/j, max 400 mg/j"]]],"p. 17",["antalgiques"]),
D("cordarone","Cordarone","Amiodarone, antiarythmique classe III",[
 ["Indications",["Troubles du rythme auriculaires, jonctionnels et ventriculaires, arrêt cardiaque"]],
 ["Posologie",["Ampoule 3 ml = 150 mg, diluer au G5 %","Attaque : 5 mg/kg en 30 min (adulte 2 ampoules)","Entretien : PSE 150 mg / 30 ml (5 mg/ml) en mg/kg/j","AC : 300 mg après le 3e choc, 150 mg après le 5e (ERC 2025 : lidocaïne possible à la place)"]],
 ["Contre-indications / précautions",["Troubles de conduction, allergie à l'iode, grossesse","Veinotoxique : VVP de bon calibre, IV lente"]]],"p. 17",["fa","acr"]),
D("cyanokit","Cyanokit","Hydroxocobalamine (vitamine B12)",[
 ["Indication",["Suspicion d'intoxication aux cyanures : fumées en espace clos, suie au nez/bouche + symptômes"]],
 ["Posologie",["Adulte 5 g IV en 15 min, enfant 70 mg/kg","2e dose à 1 h si symptômes persistants ou d'emblée si grave"]],
 ["Contre-indications",["Aucune (femme enceinte, enfant possibles)"]]],"p. 18"),
D("digoxine","Digoxine","Inotrope +, chronotrope −",[
 ["Indication / posologie",["FA rapide : 0,25 à 0,5 mg IV lente, 2 à 3 fois/j"]],
 ["Signes de surdosage",["Nausées, vomissements, troubles visuels (vision colorée), confusion, ESV, BAV"]]],"p. 18",["fa"]),
D("diprivan","Diprivan","Propofol",[
 ["Préparation",["Pur 10 mg/ml (existe à 20 mg/ml)"]],
 ["Posologie adulte",["Sédation 1-2 mg/kg ; induction 3-5 mg/kg ; entretien 5-12 mg/kg/h"]],
 ["Contre-indications",["Grossesse, allergie à l'œuf ou au soja (selon le guide)"]]],"p. 18"),
D("dobutrex","Dobutrex","Dobutamine, β1",[
 ["Indication",["Choc cardiogénique"]],
 ["Préparation",["Flacon 250 mg/20 ml dans 50 ml = 5 mg/ml","Ex. 70 kg : 5 µg/kg/min ≈ 4,2 ml/h ; 10 µg/kg/min ≈ 8,4 ml/h"]],
 ["Attention",["Corriger hypoxie, acidose, hypovolémie ; ne pas mélanger au bicarbonate"]]],"p. 19",["chocardio"]),
D("dopamine","Dopamine","Effet selon la dose",[["Repères",["< 5 µg/kg/min : effet diurétique","5 à 20 µg/kg/min : effet β1 (débit cardiaque)","> 20 µg/kg/min : effet α (vasoconstriction)","Ampoule 50 mg/10 ml, pur 5 mg/ml"]]],"p. 19"),
D("droleptan","Droleptan","Dropéridol, neuroleptique antiémétique",[["Posologie",["2,5 mg dans 10 ml (0,25 mg/ml), bolus 2 à 4 ml","Prévention des nausées : 0,1 mg par mg de morphine (PCA)"]]],"p. 20"),
D("efient","Efient","Prasugrel, antiagrégant",[
 ["Posologie",["SCA ST+ en angioplastie : 60 mg (6 cp de 10 mg)"]],
 ["Contre-indications",["Antécédent d'AVC ou d'AIT, insuffisance hépatique sévère, saignement, poids < 60 kg, âge > 75 ans"]]],"p. 20, 85",["sca","antiagregants"]),
D("meopa","Entonox / MEOPA","Protoxyde d'azote + O2 50/50",[
 ["Indication",["Douleur modérée, gestes de courte durée, tout âge"]],
 ["Délais",["Efficace en ≈ 3 min, réversible en ≈ 5 min","Surveiller conscience et ventilation ; ne pas appliquer le masque de force"]],
 ["Contre-indications",["TC, HTIC, troubles de conscience, pneumothorax, BPCO, embolie gazeuse, accident de plongée, choc, fracture de la face, patient non coopérant"]]],"p. 20",["antalgiques"]),
D("ephedrine","Éphédrine","",[
 ["Indications",["Choc sympathoplégique (lésion médullaire), hypotension de reventilation ou post-induction"]],
 ["Titration",["1 ml (30 mg) dans 10 ml = 3 mg/ml : bolus 1 à 3 ml IV lente, sans dépasser 150 mg"]]],"p. 20"),
D("esmeron","Esméron","Rocuronium, curare non dépolarisant",[
 ["Délais",["Action en 60 s, durée ≈ 50 min ; antidote Bridion"]],
 ["Posologie",["ISR : 1,2 mg/kg (pur 10 mg/ml ; ex. 70 kg ≈ 8,4 ml)","Entretien : 100 mg/50 ml (2 mg/ml), 0,3 à 0,6 mg/kg/h"]]],"p. 21"),
D("exacyl","Exacyl","Acide tranexamique",[
 ["Indications",["Hémorragie, fibrinolyse","Polytraumatisé dans les 3 h (sauf TC isolé)"]],
 ["Posologie",["Adulte et enfant > 30 kg : 1 g en 10-20 min puis 1 g sur 8 h","Enfant < 30 kg : 10 mg/kg en 20 min puis 10 mg/kg/h"]],
 ["Contre-indications relatives",["Antécédent ou risque thromboembolique, CIVD, insuffisance rénale grave, antécédent de convulsions"]]],"p. 21",["chochemo","polytrauma"]),
D("fentanyl","Fentanyl","Morphinique agoniste pur",[
 ["Préparation",["Pur 50 µg/ml"]],
 ["Posologie",["Analgésie : 0,5 à 2 µg/kg toutes les 15 min","Induction : 3 à 5 µg/kg ; entretien 2 à 5 µg/kg/h","Intranasal enfant : 1,5 µg/kg"]]],"p. 22, 43",["antalgiques"]),
D("fluimucil","Fluimucil","N-acétylcystéine",[
 ["Indications",["Intoxication au paracétamol, prévention de la néphropathie aux produits de contraste"]],
 ["Posologie IV (flacon 5 g/25 ml, dans G5 %)",["150 mg/kg en 30 min, puis 50 mg/kg sur 4 h, puis 100 mg/kg sur 16 h"]],
 ["Posologie orale",["Charge 140 mg/kg puis 70 mg/kg toutes les 4 h pendant 72 h"]]],"p. 22",["paracetamol"]),
D("glucagon","Glucagon","",[
 ["Hypoglycémie",["Nouveau-né 0,25 mg, enfant 0,5 mg, adulte 1 mg (IM, SC ou IV)"]],
 ["Intoxication aux bêtabloquants",["10 mg dans 50 ml (0,2 mg/ml) : charge 70 µg/kg puis 70 µg/kg/h"]]],"p. 23",["hypoglycemie","bb"]),
D("gluconate","Gluconate de calcium 10 %","",[["Indications / posologie",["Hypocalcémie, hyperkaliémie avec signes ECG","1 ampoule de 10 ml IV lente ou en perfusion"]]],"p. 23",["hyperk"]),
D("glucose","Solutés glucosés","G5 %, G10 %, G30 %",[["Repères",["G5 % : 50 g/l ; G10 % : 100 g/l ; G30 % : 300 g/l","1 sucre = 5 g","⚠ G30 % veinotoxique : IV lente ou VVC"]]],"p. 23",["hypoglycemie"]),
D("heparine","Héparine (HNF)","Héparine calcique",[
 ["Présentation",["50 mg/ml (1 mg = 100 UI) ; flacon 5 ml = 25 000 UI"]],
 ["Posologie",["Préventif : ≈ 200 UI/kg/j","Curatif : bolus 50 à 100 UI/kg puis 18 à 20 UI/kg/h","PSE : 25 000 UI dans 25 ml = 1 000 UI/ml"]],
 ["Adaptation au TCA (toutes les 6 h)",["< 1,2 × T : bolus 80 UI/kg et +4 UI/kg/h","1,2-1,5 × T : bolus 40 UI/kg et +2 UI/kg/h","1,5-2,3 × T : pas de changement","2,3-3 × T : −2 UI/kg/h","> 3 × T : arrêt 1 h puis −3 UI/kg/h","Anti-Xa cible : 0,3 à 0,7 UI/ml"]]],"p. 24",["anticoag"]),
D("hypnomidate","Hypnomidate","Étomidate",[
 ["Posologie",["Pur 2 mg/ml : induction 0,3 à 0,5 mg/kg (ex. 70 kg ≈ 17 ml à 0,5 mg/kg)","Durée d'action 4 à 6 min"]],
 ["Contre-indications",["Enfant < 2 ans, insuffisance surrénalienne, porphyrie"]]],"p. 25"),
D("hypnovel","Hypnovel","Midazolam",[
 ["⚠ Présentations",["5 mg/5 ml et 50 mg/10 ml"]],
 ["Sédation",["0,05 à 0,2 mg/kg (10 mg dans 10 ml = 1 mg/ml)","Enfant : 0,3 mg/kg intrarectal, 0,2 mg/kg sublingual ou intranasal"]],
 ["Anesthésie (PSE 50 mg/50 ml)",["Induction 0,2 à 0,3 mg/kg, entretien 0,1 à 0,2 mg/kg/h"]]],"p. 25",["bzd"]),
D("insuline","Insuline IV","Insulines rapides",[["Préparation",["PSE 50 UI dans 50 ml = 1 UI/ml : le débit en ml/h égale les UI/h","Voir les protocoles hyperglycémie"]]],"p. 26",["insulines","acidocetose"]),
D("isuprel","Isuprel","Isoprénaline",[
 ["Indications",["BAV 3, torsades de pointes ; contre-indiqué dans le SCA"]],
 ["Posologie",["1 mg dans 50 ml (20 µg/ml) : 2 à 20 ml/h, objectif FC ≈ 60/min"]]],"p. 26",["bav"]),
D("kanokad","Kanokad","PPSB (facteurs II, VII, IX, X)",[
 ["Indications",["Hémorragie sous AVK ou AOD"]],
 ["Posologie",["Risque vital sous AVK : 1 ml/kg (25 UI/kg) + vitamine K","Sous AOD : 2 ml/kg (50 UI/kg)","IVD 2 ml/min ; durée d'action 6 à 8 h"]]],"p. 26",["anticoag"]),
D("krenosin","Krénosine","Adénosine",[["Posologie",["Tachycardie jonctionnelle : 3 mg, puis 6 mg puis 12 mg si inefficace","Enfant 0,2 mg/kg"]]],"p. 27",["fa"]),
D("ketalar","Kétalar","Kétamine",[
 ["Indications",["Brûlés, âges extrêmes, asthme, choc ; anesthésie brève (≈ 8 min IV)"]],
 ["Analgésie",["0,25 à 0,5 mg/kg IV puis demi-doses toutes les 10 min","Enfant : 0,5 à 1 mg/kg IV, 3 mg/kg IM","Intranasal : 1 mg/kg"]],
 ["Anesthésie",["Induction 2 à 3 mg/kg, entretien 2 à 4 mg/kg/h"]],
 ["Contre-indications / précautions",["HTA, anévrisme, angor, insuffisance cardiaque, pré-éclampsie","Effets psychodysleptiques au réveil : associer une benzodiazépine"]]],"p. 27",["antalgiques","brulures"]),
D("lactate","Lactate de sodium","Alcalinisant hypertonique",[["Indications",["Acidose sévère, hyperkaliémie avec QRS larges","Intoxication tricyclique ou chloroquine avec QRS élargis : bolus de 10 ml jusqu'à QRS fins"]]],"p. 28"),
D("lasilix","Lasilix","Furosémide",[["Posologie",["Ampoules 20 mg/2 ml et 250 mg/25 ml","1 à 2 mg/kg IVD (max 1,5 g/j)"]]],"p. 28",["ic","diuretiques"]),
D("lepticur","Lepticur","Tropatépine",[["Indication / posologie",["Syndrome parkinsonien des neuroleptiques : 10 mg IV lente, renouvelable 1 fois"]]],"p. 28",["antipsy"]),
D("lovenox","Lovenox","Énoxaparine",[
 ["Présentation",["1 ml = 100 mg = 10 000 UI anti-Xa"]],
 ["Posologie",["Préventif : 40 mg/j (0,4 ml)","Curatif : 1 mg/kg × 2/j","SCA : voir protocoles SCA"]],
 ["Contre-indications",["Antécédent de thrombopénie à l'héparine, clairance < 30 ml/min"]]],"p. 28",["anticoag","tvp"]),
D("loxen","Loxen","Nicardipine",[["Posologie",["Pur 1 mg/ml : bolus 1 mg IV lente puis 0,5 à 10 mg/h selon la PAS"]]],"p. 29",["hta","dissection"]),
D("intralipid","Intralipide 20 % (LipidRescue)","",[["Indication / posologie",["Intoxication aux anesthésiques locaux : bolus 1,5 ml/kg en 1 min, à répéter 2 fois à 5 min si échec"]]],"p. 29"),
D("magnesium","Sulfate de magnésium","",[["Indications / posologie",["Torsades de pointes, éclampsie, hypokaliémie, asthme grave","Ampoule 1,5 g/10 ml : 1 g en 20 min puis 1 à 4 g/h","Éclampsie : 4 g IV lente puis 1 g/h"]]],"p. 29",["preeclampsie","asthme"]),
D("malacef","Malacef","Artésunate IV",[
 ["Indication",["Paludisme grave à P. falciparum ; contre-indiqué pendant la grossesse (selon le guide)"]],
 ["Préparation",["60 mg + solvant, évacuer le CO2, ajouter 5 ml de G5 % : 10 mg/ml"]],
 ["Posologie",["2,4 mg/kg à H0, H12, H24 puis 1 fois/j pendant 3 j"]]],"p. 30",["palu"]),
D("mannitol","Mannitol 20 %","",[["Indication / posologie",["HTIC, glaucome : 20 ml/10 kg en 30 min, toutes les 6 h"]]],"p. 30",["tc"]),
D("metalyse","Métalyse","Ténectéplase",[
 ["Posologie",["SCA ST+ : dose (ml) = poids (kg) ÷ 10, bolus IV lent, max 10 ml","AVC ischémique (V2, AMM 2024) : 0,25 mg/kg, max 25 mg, en bolus unique dans les 4 h 30, sur décision du neurologue","Incompatible avec le glucosé"]]],"p. 30",["sca"]),
D("morphine","Morphine","Chlorhydrate de morphine",[
 ["Titration IV",["1 ml (10 mg) dans 10 ml = 1 mg/ml","Bolus 2 à 5 mg (enfant 0,1 mg/kg ; 2 mg après 70 ans)","Puis demi-dose toutes les 5 à 10 min jusqu'à l'analgésie"]],
 ["Autres voies",["SC : 0,5 mg/kg/j (5 à 10 mg toutes les 6 h)","PCA : bolus 1 mg, période réfractaire 5 à 10 min"]],
 ["Surveillance",["Sédation et FR ; antidote naloxone"]]],"p. 31",["antalgiques"]),
D("narcan","Narcan","Naloxone",[["Posologie",["0,4 mg dans 10 ml (40 µg/ml) : 1 ml toutes les 3 min jusqu'à FR > 10/min","Intranasal : 0,9 mg par narine (Nalscue)"]]],"p. 31, 43",["opioides","antalgiques"]),
D("naropeine","Naropéine","Ropivacaïne",[["Repères",["Anesthésie locorégionale, durée 6 à 10 h","Max 300 mg (enfant 3 mg/kg) ; jamais en IV"]]],"p. 32"),
D("natispray","Natispray","Trinitrine sublinguale",[["Indications / CI",["SCA, OAP","CI : cardiomyopathie obstructive, infarctus du VD, prise de sildénafil ou équivalent"]]],"p. 32",["sca","angor"]),
D("nimbex","Nimbex","Cisatracurium",[["Posologie",["Bolus 0,15 mg/kg (≈ 20 mg adulte), délai 2 min, durée 30-45 min","Relais 1 à 3 µg/kg/min ; ne pas mélanger au propofol"]]],"p. 32"),
D("nimotop","Nimotop","Nimodipine",[["Indication / posologie",["Hémorragie méningée : 1 à 2 mg/h (5 à 10 ml/h, pur 0,2 mg/ml)","Arrêt si PAS < 100 mmHg"]]],"p. 32",["hsa"]),
D("noradrenaline","Noradrénaline","α1 prédominant, vasoconstricteur",[
 ["Indication",["Choc vasoplégique (septique…)"]],
 ["Préparation",["3 ampoules (24 mg) dans 48 ml = 0,5 mg/ml","Ex. 70 kg : 0,5 µg/kg/min ≈ 4,2 ml/h"]],
 ["Conduite IDE",["Voie dédiée sans bolus ; sur VVC, voie proximale","Débuter à 2 ml/h, adapter par paliers de 0,2 ml selon la PAM cible","Écart de 20 mmHg avec la cible : appeler le médecin"]],
 ["Pédiatrie",["0,3 × poids (mg) dans 50 ml : 1 ml/h = 0,1 µg/kg/min"]]],"p. 33",["sepsis"]),
D("nubain","Nubain","Nalbuphine",[["Posologie",["0,25 mg/kg toutes les 4 h IV lente","Agoniste-antagoniste : ne pas associer à un agoniste pur"]]],"p. 34",["antalgiques"]),
D("oramorph","Oramorph","Morphine buvable (enfant > 6 mois)",[["Posologie",["20 mg/ml, 1 goutte = 1,25 mg","Charge 0,5 mg/kg, titration 0,2 mg/kg/30 min, entretien 0,2 mg/kg/4 h","Surveillance 1 h"]]],"p. 34",["antalgiques"]),
D("thiopental","Penthotal / Nesdonal","Thiopental",[
 ["Indication",["État de mal épileptique réfractaire"]],
 ["Posologie",["500 mg/50 ml (10 mg/ml) : induction 5 mg/kg puis 1 à 2,5 mg/kg/h"]],
 ["Contre-indications",["Asthme aigu, porphyrie, choc, infarctus récent, insuffisance cardiaque"]]],"p. 34",["epi"]),
D("perfalgan","Perfalgan","Paracétamol IV",[["Posologie",["Adulte 1 g × 4/j ; enfant 15 mg/kg × 3/j"]]],"p. 35",["antalgiques"]),
D("plavix","Plavix","Clopidogrel",[["Posologie",["SCA : 600 mg PO quel que soit l'âge"]]],"p. 35",["sca","antiagregants"]),
D("potassium","Chlorure de potassium","",[
 ["Présentation",["Ampoule 10 % de 10 ml = 1 g = 13,4 mEq"]],
 ["Posologie",["Perfusion max 4 g/l","PSE pur 0,1 g/ml : 0,5 g/h (5 ml/h), max 1 g/h"]]],"p. 35",["hyperk"]),
D("praxbind","Praxbind","Idarucizumab, antidote du dabigatran",[["Indication / posologie",["Chirurgie urgente < 8 h ou hémorragie menaçante sous Pradaxa : 5 g IV (2 flacons)"]]],"p. 35",["anticoag"]),
D("profenid","Profénid","Kétoprofène",[
 ["Posologie",["1 mg/kg × 3/j en IV lente sur 20 min"]],
 ["Contre-indications",["Grossesse > 24 SA, hémorragie active, ulcère évolutif, insuffisance hépatique, rénale ou cardiaque sévère, sujet âgé"]]],"p. 36",["ains","colique"]),
D("prodilantin","Prodilantin","Fosphénytoïne",[
 ["Indication",["État de mal épileptique"]],
 ["Posologie",["Charge 15 mg EP/kg en 30 min (1 mg EP = 1,5 mg de fosphénytoïne ; flacon 750 mg = 500 mg EP)","Entretien 5 mg EP/kg/24 h"]],
 ["Contre-indications",["Bradycardie, BAV 2 ou 3, porphyrie"]]],"p. 36",["epi"]),
D("quinimax","Quinimax","Quinine",[["Posologie",["Paludisme grave (si artésunate indisponible) : charge 16 mg/kg sur 4 h puis 8 mg/kg toutes les 8 h","Dilution dans 500 ml de G5 %","CI : troubles du rythme ou de conduction"]]],"p. 37",["palu"]),
D("risordan","Risordan","Isosorbide dinitrate",[["Posologie",["OAP : bolus 3 mg toutes les 5 min puis PSE 2 à 15 mg/h selon la PA","CI : hypotension, cardiomyopathie obstructive"]]],"p. 37",["ic"]),
D("rivotril","Rivotril","Clonazépam",[["Posologie",["Crise ou EME : 0,015 mg/kg (adulte 1-2 mg), dose ÷ 2 après 80 ans"]]],"p. 37",["epi"]),
D("rocephine","Rocéphine","Ceftriaxone, C3G",[["Posologie",["Comme le Claforan ; reconstituer avec de l'eau pour préparation injectable (pas le solvant à la lidocaïne en IV)","Purpura fulminans : à injecter immédiatement"]]],"p. 38",["meningite"]),
D("salbutamol","Salbutamol IV","",[["Préparation",["5 mg dans 20 ml (0,25 mg/ml) : 0,1 à 2 µg/kg/min","Hyperkaliémie : 0,5 mg dans 100 ml en 15 min"]]],"p. 38",["asthme"]),
D("sales","Sérums salés","NaCl 0,9 %, 3 %, 7,5 %",[["Repères",["0,9 % : 153 mmol/l ; 3 % : hyponatrémie sévère ; 7,5 % (SSH) : hypovolémie, HTIC","SSH : max 5 à 7 ml/kg en 30 min"]]],"p. 38"),
D("sandostatine","Sandostatine","Octréotide",[["Indication / posologie",["Varices œsophagiennes : 500 µg dans 50 ml, 25 µg/h = 2,5 ml/h"]]],"p. 39",["hdh"]),
D("solumedrol","Solumédrol","Méthylprednisolone",[["Posologie",["1 à 2 mg/kg (anaphylaxie : 120 mg adulte)"]]],"p. 39",["corticoides"]),
D("sufenta","Sufenta","Sufentanil",[["Posologie",["Analgésie : bolus 0,1 µg/kg puis demi-dose toutes les 15 min (dilution 1 µg/ml)","Intranasal adulte : 0,5 µg/kg","Anesthésie : 0,5 à 3 µg/kg/h"]]],"p. 39, 43",["antalgiques"]),
D("striadyne","Striadyne","Adénosine triphosphate",[["Posologie",["Tachycardie jonctionnelle : 10 à 20 mg IVD flash sous ECG, répétable","CI : bradycardie, BAV, asthme, insuffisance coronarienne, FA, flutter","Préparer atropine et adrénaline"]]],"p. 40",["fa"]),
D("syntocinon","Syntocinon","Ocytocine",[["Posologie",["Hémorragie de la délivrance ou prévention : 5 UI IV en 1 min (ou 10 UI IM) puis 10 UI dans 500 ml de G5 %"]]],"p. 40",["hpp"]),
D("tenormine","Ténormine","Aténolol",[["Posologie",["Infarctus en phase aiguë : 5 mg IV lente puis 100 mg/j PO","CI : insuffisance cardiaque"]]],"p. 40",["bb","dissection"]),
D("tercian","Tercian","Cyamémazine",[["Agitation",["IM : 1 à 2 ampoules de 50 mg","PO : 100 gouttes (1 goutte = 1 mg)","Ne pas mélanger dans la même seringue"]]],"p. 41",["antipsy"]),
D("valium","Valium","Diazépam",[["Posologie",["Sédation 0,1 mg/kg IV","EME : 0,15 mg/kg IV (adulte 10 mg), 0,5 mg/kg intrarectal","Intoxication chloroquine : 2 mg/kg en 30 min"]]],"p. 41",["epi","bzd"]),
D("viperfav","Viperfav","Immunoglobulines antivenimeuses",[["Posologie",["Morsure de vipère grade II-III : 4 ml dans 100 ml en 1 h (enfant idem)","2e voire 3e dose à 4 h si signes persistants"]]],"p. 41"),
D("vitk","Vitamine K1","",[["Posologie",["Ampoule 10 mg : 1 à 5 ampoules, délai d'action 4 à 6 h"]]],"p. 42",["anticoag"]),
D("xylocaine","Xylocaïne IV","Lidocaïne",[["Posologie",["Troubles du rythme ventriculaires : 1 mg/kg IV lente puis 1 à 2 mg/kg/h","CI : troubles de conduction, choc cardiogénique, épilepsie"]]],"p. 42"),
D("zovirax","Zovirax","Aciclovir",[["Posologie",["Encéphalite herpétique : 10 à 15 mg/kg × 3/j IV ; adapter à la fonction rénale"]]],"p. 42",["meningite"]),
D("intranasal","Drogues intranasales","Avec atomiseur (MAD)",[["Repères",["Fentanyl enfant : 1,5 µg/kg (pur 50 µg/ml)","Sufentanil adulte : 0,5 µg/kg","Kétamine : 1 mg/kg (pur 50 mg/ml)","Midazolam : 0,2 mg/kg (épilepsie, agitation)","Naloxone : 0,9 mg par narine","Au-delà de 0,5 ml, partager entre les deux narines"]]],"p. 43",["antalgiques"]),
D("abt","Antibiotiques courants","Posologies adultes du guide",[["Repères",["Amoxicilline 1 g × 3/j ; Augmentin 1 g × 3/j","Céfotaxime 1-2 g × 3/j ; ceftriaxone 2 g/j","Amikacine 15-30 mg/kg/j ; gentamicine 3 mg/kg/j","Clindamycine 10 mg/kg toutes les 8 h","Fosfomycine 3 g en 1 prise ; nitrofurantoïne 100 mg × 2/j","Méropénème 1-2 g × 3/j ; pipéracilline-tazobactam 4 g × 3/j","Ofloxacine 200 mg × 2/j ; lévofloxacine selon indication"]]],"p. 44",["antibio"])
];
