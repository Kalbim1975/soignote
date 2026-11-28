/* Guide SMUR : protocoles cliniques par chapitre (Guide SMUR version 2 (2026), adapté de l'édition 2019 et mis à jour). */
const P=(ch,id,t,sub,s,p,f)=>({id:"smur-"+id,ch,t,sub,s,p,f:f||[]});
SMUR.push(
/* ===== Neurologie ===== */
P("neuro","coma","Étiologies d'un coma","Moyen mnémotechnique et causes",[
 ["Causes à rechercher",["Vasculaire (AVC), épilepsie, tumeur","Traumatique : hémorragie, œdème","Toxique : alcool, médicaments, opiacés, CO, organophosphorés","Métabolique : hypoglycémie, anoxie, troubles ioniques, hyperthermie, encéphalopathie hépatique, endocrinopathie","Infectieuse : encéphalite"]],
 ["Réflexe",["Glycémie capillaire immédiate devant tout trouble de conscience"]]],"p. 45",["coma"]),
P("neuro","scores-conscience","Scores de conscience","Glasgow, AVPU, Liège",[
 ["Glasgow (3 à 15)",["Yeux : 4 spontanée, 3 au bruit, 2 à la douleur, 1 nulle","Verbal : 5 orientée, 4 confuse, 3 inappropriée, 2 incompréhensible, 1 nulle","Moteur : 6 aux ordres, 5 orientée, 4 évitement, 3 flexion stéréotypée, 2 extension, 1 nulle","Propos répétitifs = Glasgow 14"]],
 ["AVPU",["Alerte, réponse à la Voix, à la Douleur (Pain), aucune réponse (Unresponsive)"]],
 ["Score de Liège (réflexes du tronc)",["5 fronto-orbiculaire, 4 oculo-céphalogyre vertical, 3 photomoteur, 2 oculo-céphalogyre horizontal, 1 oculo-cardiaque, 0 aucun"]]],"p. 46",["coma","tc"]),
P("neuro","nerfs","Nerfs crâniens","I à XII",[["Liste",["I olfactif, II optique, III oculomoteur commun, IV pathétique, V trijumeau, VI oculomoteur externe","VII facial, VIII auditif, IX glosso-pharyngien, X vague, XI spinal, XII grand hypoglosse","Moyen mnémotechnique : « Oh, Oscar ! Ma Petite Thérèse Me Fait À Grand Peine Six Gosses »"]]],"p. 45"),
P("neuro","me","Mort encéphalique","Critères avant prélèvement",[
 ["Étapes",["Étiologie connue","Absence de facteur confondant : hypothermie < 35 °C, sédatifs, myorelaxants, instabilité hémodynamique, trouble métabolique sévère","Coma aréactif, Glasgow 3","Abolition de tous les réflexes du tronc (photomoteur, cornéen, oculo-céphalogyres, oculo-vestibulaires, oculo-cardiaque, toux)","Absence de ventilation spontanée : épreuve d'hypercapnie (PaCO2 > 60 mmHg)"]]],"p. 47"),
P("neuro","avc","AVC : filière thrombolyse et thrombectomie","Accueil, délais, contre-indications",[
 ["Accueil IOA",["Éligible thrombolyse/thrombectomie : salle d'urgence vitale","Température, PA aux 2 bras, glycémie capillaire"]],
 ["En salle",["Poids, ECG, 2 VVP, bilan « thrombolyse », dosage AOD si traitement","Score NIHSS puis appel du neurologue","Imagerie : IRM, ou angio-TDM selon disponibilité"]],
 ["Thrombolyse (neurologue)",["Début des signes < 4 h 30 (ou dernière heure vu normal)","V2 : ténectéplase 0,25 mg/kg (max 25 mg) en bolus unique, en 1re intention ; altéplase 0,9 mg/kg possible","INR < 1,3 : possible ; 1,3 à 1,7 : à discuter ; > 1,7 : non","On n'antagonise pas un AVK pour pouvoir thrombolyser","Déficit au réveil : IRM de perfusion","Pas d'aspirine ni d'héparine après thrombolyse"]],
 ["Thrombectomie",["Début < 6 h (jusqu'à 12 h pour le tronc basilaire), échec ou CI de la thrombolyse","Indication posée par le neurologue"]],
 ["Mise à jour V2",["Recommandations HAS sur la prise en charge précoce de l'AVC actualisées en 2025 (ténectéplase, AVC mineur, thrombectomie) : appliquer la filière locale"]]],"p. 48-49",["avc"]),
P("neuro","avc-sans","AVC sans thrombolyse, AIT, AVC hémorragique","",[
 ["Infarctus cérébral non thrombolysé",["Aspirine 300 mg/j 3 jours puis 160 mg/j","HBPM préventive","Glycémie tolérée jusqu'à 2,5 g/l, sinon insuline IVSE","PA : objectif < 220/130, sinon nicardipine"]],
 ["AIT",["Signes brutaux < 1 h avec imagerie normale","IRM avec vaisseaux le jour ; la nuit TDM, aspirine et unité neurovasculaire"]],
 ["AVC de l'œil",["Cécité monoculaire brutale : IRM et ophtalmologue ; thrombolyse possible < 24 h"]],
 ["AVC hémorragique",["Antagoniser AVK ou AOD","Discuter une dérivation avec le neurochirurgien"]],
 ["Thrombophlébite cérébrale",["D-dimères positifs dans 90 % des cas ; anticoagulation par le neurologue"]]],"p. 50",["avc"]),
P("neuro","nihss","Échelle NIHSS","Évaluation de l'AVC, 0 à 42",[["Items",["1a vigilance, 1b questions (mois, âge), 1c ordres simples","2 oculomotricité, 3 champ visuel, 4 paralysie faciale","5 motricité des bras (90° assis, 10 s), 6 des jambes (30°, 5 s)","7 ataxie, 8 sensibilité, 9 langage, 10 dysarthrie, 11 extinction/négligence","Chaque item vaut 0 si normal"]]],"p. 54-55",["avc"]),
P("neuro","scanner","Lecture du scanner cérébral","Check-list",[["Étapes",["1 ligne médiane, 2 foramen magnum libre","3 taille des ventricules et des sillons, 4 liquides péricérébraux","5 tronc cérébral, 6 cervelet, 7 noyaux gris centraux","8 substance blanche, 9 cortex (lobes frontal, pariétal, temporal, occipital)"]]],"p. 51-53"),
P("neuro","hsa","Hémorragie méningée","Conditionnement et stratégie",[
 ["Conditionnement",["Bilan : groupe, RAI, NFS, coagulation, iono, ECG","Intubation si Glasgow < 8","Perfusion de salé isotonique, pas de glucosé","Paracétamol ± morphine","Nimodipine IVSE ; nicardipine si PAS > 150 sans nimodipine","Anticomitial seulement si crise ; mannitol si signes d'HTIC"]],
 ["Diagnostic",["1re intention : angio-TDM","TDM simple si angio impossible","PL si imagerie normale et clinique évocatrice (meilleure après la 6e heure, 3 tubes numérotés)"]],
 ["Orientation",["Hémorragie confirmée : neurochirurgien et transfert"]]],"p. 56",["hsa"]),
P("neuro","eme","État de mal épileptique","Escalade thérapeutique",[
 ["Mesures",["PLS pendant la crise, canule de Guedel après","O2 100 %, glycémie capillaire"]],
 ["Escalade",["Crise > 5 min : clonazépam (Rivotril) ou diazépam (Valium)","Échec : fosphénytoïne (Prodilantin) ou phénobarbital (Gardénal 15 mg/kg)","Échec après 20-30 min : anesthésie générale (thiopental, propofol ou midazolam)"]],
 ["Repère",["Les doses détaillées sont dans l'outil « État de mal » de l'onglet Doses"]]],"p. 57",["epi"]),
P("neuro","tc-leger","Traumatisme crânien léger","Quand faire un scanner",[
 ["TDM à la 6e heure si",["Haute cinétique (piéton, éjection, chute > 1 m ou ≥ 5 marches)","Perte de connaissance ou amnésie après 65 ans, amnésie > 30 min","Glasgow < 15 à 2 h"]],
 ["TDM en urgence si",["Déficit focal, crise convulsive, plus d'un vomissement","Anticoagulant ou antiagrégant","Suspicion de fracture du crâne"]],
 ["Sinon",["Retour à domicile avec consignes de surveillance si l'entourage est adapté"]]],"p. 57",["tc"]),
P("neuro","tc-grave","Traumatisme crânien grave","ACSOS et règles de prise en charge",[
 ["Agressions cérébrales secondaires (ACSOS)",["Hypotension (PAS < 90), hypoxémie (PaO2 < 60)","Hyper- ou hypocapnie, anémie (Ht < 30 %)","HTA, hyperthermie > 38 °C, hyperglycémie, hyponatrémie"]],
 ["Règles",["Salé isotonique, pas de glucosé","Tête proclive 30°, analgésie","SpO2 ≥ 95 %, PAM ≥ 80-90 mmHg","Signes d'HTIC (anisocorie) : mannitol 20 %","Intubation (ISR) si Glasgow < 8, signes de focalisation ou autre détresse","Normocapnie : PaCO2 4,5 à 5,5 kPa"]]],"p. 58",["tc"]),
P("neuro","rachis","Traumatisme du rachis et lésion médullaire","Conditionnement, score ASIA",[
 ["Examen",["Examen neurologique complet (score ASIA), troubles cardiovasculaires (bradycardie) et respiratoires","Rechercher les lésions associées masquées"]],
 ["Conditionnement",["Axe tête-cou-tronc, collier rigide, matelas coquille","Morphine titrée, monitorage, glycémie","PAM objectif 90 à 110 mmHg : remplissage prudent puis éphédrine ou noradrénaline","Atropine si bradycardie"]],
 ["Signes péjoratifs",["Absence de contraction ou de sensibilité anale, réflexes sacrés abolis","Priapisme, globe ou incontinence, Babinski"]],
 ["Score ASIA",["Moteur /100 : 10 muscles clés de C5 à S1 cotés de 0 à 5, de chaque côté","Sensitif /112 au toucher et /112 à la piqûre"]]],"p. 59-62",["compmed"]),
/* ===== Cardio-vasculaire ===== */
P("cv","scope","Branchement scope et électrodes ECG","",[
 ["Scope",["3 brins : rouge épaule droite, jaune épaule gauche, vert à la pointe du cœur","5 brins : blanche en V5","Moyen mnémotechnique : « Rien Ne Va Jamais » (rouge, noir, vert, jaune)"]],
 ["ECG",["Précordiales V1 à V6 ; droites V3R-V4R ; postérieures V7-V8-V9"]]],"p. 63-64"),
P("cv","ecg","Lecture de l'ECG","Mesures et anomalies",[
 ["Mesures (25 mm/s)",["FC = 300 ÷ nombre de grands carreaux entre 2 QRS","PR 0,12 à 0,20 s ; QRS < 0,10 s ; QTc ≤ 0,44 s","Axe normal 0 à 90° ; gauche si D1+ VF− ; droit si D1− VF+"]],
 ["Pathologique",["Ischémie : onde T négative (sous-endocardique : T géante pointue)","Lésion : anomalie du segment ST ; nécrose : onde Q > 0,04 s","HVG : Sokolow SV1 + RV5/V6 > 35 mm","BBG : QRS > 0,12 s, R large en D1, VL, V5-V6","BBD : QRS > 0,12 s, aspect rSR' en V1-V2","Brugada : ST+ de V1 à V3 avec aspect de BBD"]]],"p. 65-67",["constantes","sca"]),
P("cv","choc-electrique","Défibrillation, cardioversion, entraînement électrosystolique","Énergies",[
 ["Défibrillation (asynchrone)",["Rythmes choquables : FV, TV sans pouls","Biphasique 150, 200 puis 300 J ; monophasique 200, 300 puis 360 J","Enfant < 8 ans : 4 J/kg"]],
 ["Cardioversion synchronisée",["QRS fins réguliers (TSV, flutter) : 50-100 J","FA rapide : 120-200 J ; TV monomorphe : 100 J","Enfant : 1 puis 2 J/kg ; sédation par midazolam"]],
 ["Entraînement électrosystolique externe",["BAV 3, bloc sino-auriculaire, overdrive","Mode sentinelle (stimule sous un seuil) ou fixe ; sédation"]]],"p. 68-69",["bav"]),
P("cv","trc","Troubles du rythme : repères","ECG et traitement",[
 ["Principaux troubles",["FA : tachyarythmie > 90 → digoxine ou amiodarone","Flutter : dents de scie, ≈ 300/min, conduction 2/1 → amiodarone","Tachycardie jonctionnelle : régulière 160-200, QRS fins → manœuvres vagales, Striadyne","TV : QRS > 140 ms → amiodarone, lidocaïne, magnésium ; choc si instable","BAV 3 : dissociation P-QRS → atropine, isoprénaline, entraînement"]],
 ["Manœuvres vagales",["Recommandé : Valsalva en soufflant 15 s dans une seringue de 20 ml","Puis passage rapide jambes surélevées"]]],"p. 70",["fa","bav"]),
P("cv","tachy","Tachycardie avec pouls","Algorithme",[
 ["Instable (troubles de conscience, choc, SCA, IC)",["Choc électrique synchronisé, jusqu'à 3 essais, puis amiodarone 300 mg en 10 min"]],
 ["Stable",["QRS fins réguliers : manœuvres vagales puis adénosine","QRS fins irréguliers (FA) : bêtabloquant ou amiodarone","QRS larges réguliers (TV) : amiodarone 300 mg en 20 min","QRS larges irréguliers polymorphes : magnésium 2 g en 10 min"]]],"p. 71",["fa"]),
P("cv","brady","Bradycardie avec pouls","Algorithme",[
 ["Évaluer",["Approche ABCDE, O2, VVP, scope, ECG ; traiter les causes réversibles"]],
 ["Signes de gravité",["Atropine 0,5 mg ; si échec : isoprénaline, adrénaline ou entraînement externe ; avis cardiologue"]],
 ["Risque d'asystolie",["Asystolie récente, BAV Mobitz II, BAV 3 à QRS larges, pause > 3 s : surveiller et préparer l'entraînement"]]],"p. 72",["bav"]),
P("cv","fa48","Cardioversion d'une FA de moins de 48 h","",[
 ["Indications",["Mauvaise tolérance (choc, SCA) : choc électrique en urgence","Sinon cardioversion médicamenteuse selon la cardiopathie (flécaïnide, propafénone ou amiodarone)"]],
 ["Anticoagulation",["FA ≤ 48 h : HBPM ou HNF à dose efficace","FA > 48 h : ETO ou anticoagulation 3-4 semaines avant","⚠ Pas de choc électrique en cas d'intoxication digitalique"]]],"p. 73",["fa"]),
P("cv","dai","Défibrillateur implantable et aimant","Conduite selon les chocs",[
 ["Conduite",["1 choc isolé : avis cardiologue < 48 h","Chocs répétés ou en salve (orage rythmique) : transport en ambulance, aimant, USIC","Choc inapproprié : maintenir l'aimant, avis cardiologue en urgence"]],
 ["Aimant",["Sur un pacemaker : stimulation continue (vérification)","Sur un défibrillateur : bloque la défibrillation"]]],"p. 74",["bav"]),
P("cv","acr","Arrêt cardiaque : RCP spécialisée","Algorithmes",[
 ["Diagnostic",["Inconscience, absence de respiration normale (gasps = arrêt), absence de pouls"]],
 ["RCP",["30 compressions / 2 insufflations, 100-120/min, 5 cm","Scope/défibrillateur, VVP ou intraosseuse, adrénaline, intubation","Après intubation : massage continu + 1 insufflation toutes les 10 s","Enfant : 5 insufflations puis 15 compressions / 2 insufflations"]],
 ["Asystolie, rythme non choquable",["Adrénaline 1 mg dès que possible, puis toutes les 3 à 5 min (ERC 2025)"]],
 ["FV, TV sans pouls",["Choc, 2 min de RCP, analyse","Adrénaline 1 mg après le 3e choc, puis toutes les 3 à 5 min (ERC 2025)","Amiodarone 300 mg après le 3e choc, 150 mg après le 5e ; lidocaïne en alternative","FV devant témoin : jusqu'à 3 chocs d'emblée"]],
 ["Relais d'un DSA",["Laisser finir la séquence analyse-choc avant de changer d'appareil"]]],"p. 75-76",["acr"]),
P("cv","acr-causes","Arrêt cardiaque : causes réversibles","4 H et 4 T",[
 ["Traitements étiologiques",["Hypovolémie : remplissage ; hypokaliémie : KCl 10 mEq en 30 min","Hyperkaliémie : bicarbonate et calcium ; acidose : bicarbonate 1 mEq/kg","EP : thrombolyse (Actilyse) ; SCA : ténectéplase si circulation efficace","Pneumothorax suffocant, tamponnade : ponction-drainage","Cyanures : Cyanokit ; tricycliques : lactate de sodium","Inhibiteurs calciques : calcium ; anesthésiques locaux : Intralipide","Torsades de pointes : magnésium 1 g"]],
 ["Particularités",["Hypothermie et intoxication aux cardiotropes : RCP prolongée","Hypothermie, anesthésiques locaux : pas d'antiarythmiques"]]],"p. 77",["acr"]),
P("cv","post-ac","Après l'arrêt : contrôle de la température","Mis à jour en V2",[["Recommandation actuelle (ERC-ESICM 2022, confirmée en 2025)",["Patient resté comateux : surveiller la température centrale en continu","Prévenir activement la fièvre (> 37,7 °C) pendant au moins 72 h","Preuves insuffisantes pour une hypothermie systématique à 32-36 °C ; ne pas réchauffer activement un patient légèrement hypotherme","Pas de refroidissement préhospitalier par perfusion froide"]],["Ancienne pratique (édition 2019)",["Objectif 32 à 36 °C pendant 24 h avec sérum salé à 4 °C : abandonné comme règle systématique"]],["Registre",["Déclarer chaque arrêt cardiaque dans le registre RéAC selon l'organisation du service"]]],"p. 78",["acr"]),
P("cv","chocs","États de choc","Signes et étiologies",[
 ["Signes",["Pâleur, marbrures, sueurs, TRC > 3 s","PAS < 90, PAM < 70 ou chute de 40 mmHg ; tachycardie","Oligurie < 0,5 ml/kg/h, confusion, lactates > 2 mmol/l"]],
 ["Mécanismes",["Hypovolémique : déshydratation, hémorragie, brûlure","Cardiogénique : infarctus, trouble du rythme, cardiopathie","Obstructif : tamponnade, pneumothorax, EP","Vasoplégique : anaphylaxie, sepsis, choc médullaire, toxique"]]],"p. 79",["sepsis","chochemo","chocardio","anaphylaxie"]),
P("cv","oap","OAP","Stratégie selon la PA",[
 ["Gravité",["Détresse respiratoire, troubles de conscience"]],
 ["PAS > 110",["VNI (CPAP ou VS-AI-PEP, PEP 5 à 8)","Isosorbide dinitrate (Risordan), furosémide"]],
 ["PAS < 110",["Dobutamine ; ventilation si pas d'amélioration"]],
 ["Classification de Killip",["1 pas de signe d'IC ; 2 crépitants < moitié des champs ; 3 OAP ; 4 choc cardiogénique"]],
 ["NT-proBNP",["< 300 pg/ml : IC improbable","Très probable si > 450 (< 50 ans), > 900 (50-75 ans), > 1 800 (> 75 ans)"]]],"p. 80",["ic"]),
P("cv","sca-diag","SCA : diagnostic ECG","ST+, BBG, territoires",[
 ["Clinique",["Douleur thoracique < 12 h, > 20 min, résistant à la trinitrine"]],
 ["ST+",["Sus-décalage > 0,2 mV dans 2 précordiales droites (V1-V3) ou > 0,1 mV dans 2 dérivations d'un territoire","Si R > S en V2 : faire V7-V8-V9 ; si signes droits : V3R-V4R","Sous-décalage V1-V3 = miroir d'un infarctus postérieur"]],
 ["BBG et SCA (critères de Sgarbossa)",["ST+ ≥ 1 mm concordant au QRS positif","ST− ≥ 1 mm en V1-V3","ST+ ≥ 5 mm discordant"]],
 ["Territoires",["Inférieur D2-D3-VF ; latéral D1-VL, V5-V6 ; antéro-septal V1-V4 ; postérieur V7-V9 ; VD V3R-V4R"]]],"p. 81-82",["sca"]),
P("cv","sca-strat","SCA ST+ : stratégie de reperfusion","Délais et traitements",[
 ["Délais",["ECG qualifiant → salle de coronarographie ≤ 120 min (≤ 60 min si infarctus antérieur vu < 2 h)","Coronarographie possible < 60 min : angioplastie primaire","Sinon et sans contre-indication : thrombolyse"]],
 ["Conditionnement systématique",["ECG toutes les 15 min, VVP au bras gauche, scope, PA, SpO2","O2 seulement si SpO2 < 94 % ou Killip > 1","Morphine titrée ; trinitrine si PAS > 110"]],
 ["Thrombolyse",["Ténectéplase : dose (ml) = poids ÷ 10 (V2 : demi-dose discutée après 75 ans)","Énoxaparine < 75 ans : 0,3 ml IV + 0,1 ml/10 kg SC (max 1 ml) ; > 75 ans : 0,075 ml/10 kg SC","Insuffisant rénal : HNF 50 UI/kg (max 4 000) puis 20 UI/kg/h","Aspirine 250 mg IV + clopidogrel (V2, ESC 2023 : 300 mg, 75 mg après 75 ans ; l'édition 2019 indiquait 600 mg)"]],
 ["Angioplastie primaire",["Énoxaparine 0,5 mg/kg IV (HNF si insuffisance rénale)","Aspirine 250 mg IV","P2Y12 : prasugrel 60 mg (sinon ticagrélor 180 mg, sinon clopidogrel 600 mg)","V2 (ESC 2023) : prétraitement préhospitalier par P2Y12 non systématique ; le donner selon le protocole local et le cardiologue","Raser radiales et fémorales"]],
 ["Pas d'anticoagulant si",["Anticoagulant pris < 6 h, ou AOD (selon la prise)"]]],"p. 83-85",["sca"]),
P("cv","sca-nst","SCA sans sus-décalage","Risque et stratégie",[
 ["Très haut risque → coronarographie ≤ 2 h",["Angor réfractaire, équivalent ST+, IC, choc, TV/FV"]],
 ["Moyen à haut risque → coronarographie ≤ 24 h",["Modifications ST/T, troponine élevée, FE ≤ 40 %, antécédents","Aspirine, énoxaparine","V2 (ESC 2023) : pas de prétraitement par P2Y12 si coronarographie précoce prévue ; sinon ticagrélor (clopidogrel si CI)"]],
 ["Bas risque",["Antalgie, aspirine, cycle de troponine"]],
 ["Troponine ultrasensible",["< 14 ng/l : pas d'infarctus si douleur > 3 h ; sinon contrôle à 3 h","Élévation significative : > 30 % entre H0 et H3"]],
 ["Scores",["GRACE (risque ischémique) et CRUSADE (risque hémorragique)"]]],"p. 86-87",["sca","angor"]),
P("cv","ci-thrombolyse","Contre-indications de la thrombolyse","",[["Liste",["Antécédent d'AVC ou lésion sévère du SNC","HTA sévère non contrôlée","Endocardite, péricardite, dissection aortique, pancréatite aiguë","Ulcère digestif hémorragique, cancer à risque hémorragique","RCP prolongée, hémorragie récente","Traumatisme sévère ou chirurgie < 10 jours, accouchement","Ponction d'un vaisseau non compressible ou injection IM récente","Coagulopathie, maladie hépatique sévère, AVK (INR > 1,5) ou AOD"]]],"p. 88",["sca","ep","avc"]),
P("cv","tvp","Phlébite (TVP)","Diagnostic et traitement",[
 ["Diagnostic",["D-dimères pour éliminer, écho-doppler veineux, TDM injecté si proximale ou EP associée"]],
 ["Traitement",["HBPM à dose curative ; HNF si clairance < 30 ml/min","Relais anticoagulant oral","Antalgique, mobilisation précoce, contention","Hospitalisation si TVP compliquée ou domicile inadapté"]]],"p. 88",["tvp"]),
P("cv","dissection","Dissection aortique","",[
 ["Examens",["Radiographie et TDM injecté (ETO si insuffisance rénale)"]],
 ["Classification",["Type A : aorte ascendante, chirurgie urgente","Type B : aorte descendante, traitement médical"]],
 ["Prise en charge",["2 VVP, O2, antalgie, anxiolyse","PAS objectif 100-120 : nicardipine IVSE dès 1 mg/h, aténolol 5 à 10 mg en 10 min"]]],"p. 89",["dissection"]),
P("cv","tamponnade","Tamponnade","Signes et péricardiocentèse",[
 ["Signes",["Douleur thoracique augmentée à l'inspiration, soulagée penché en avant","Choc, signes d'IC droite, pouls paradoxal","ECG : alternance électrique"]],
 ["Traitement",["Remplissage 500 ml, dobutamine ou adrénaline, pas de vasodilatateur","Péricardiocentèse sous-xiphoïdienne si arrêt ou arrêt imminent : aiguille à 30° vers l'épaule gauche, sous la dernière côte gauche"]]],"p. 90",["pericardite"]),
/* ===== Ventilation ===== */
P("resp","o2","Oxygénothérapie et autonomie O2","",[
 ["Autonomie",["Durée (min) = pression (bar) × volume (l) ÷ débit (l/min), moins 10 %","B5 à 200 bar : 2 l/min ≈ 7 h 30 ; 6 l/min ≈ 2 h 30 ; 15 l/min ≈ 1 h"]],
 ["Dispositifs",["Lunettes 0,5-6 l/min : FiO2 23-45 %","Sonde nasale 1-8 l/min : 30-50 %","Masque simple 4-8 l/min : 40-60 %","Masque haute concentration 8-15 l/min : 80-90 %"]]],"p. 91",["constantes"]),
P("resp","hypoxemie","Hypoxémie et SpO2","Correspondances",[["SpO2 / PaO2",["97 % ≈ 100 mmHg : normal","90 % ≈ 60 mmHg : tachypnée","85 % ≈ 55 mmHg : début de cyanose","75 % ≈ 40 mmHg : somnolence ; 55 % ≈ 30 mmHg : perte de connaissance","La cyanose peut manquer en cas d'anémie"]]],"p. 92",["constantes"]),
P("resp","ira","Détresse respiratoire aiguë","Signes",[["Signes",["Fréquence anormale, bruits (sifflements, encombrement), tirage","Retentissement : agitation ou somnolence, sueurs, cyanose, difficulté à parler","SpO2 et gaz du sang"]]],"p. 93",["constantes"]),
P("resp","bpco","Décompensation de BPCO","",[["Traitement",["O2 pour SpO2 entre 88 et 92 %","Aérosols à l'air (ou sous VNI) : β2-mimétique + anticholinergique","Corticoïdes IV à discuter, traiter le facteur déclenchant","VNI si acidose respiratoire, pH < 7,35"]]],"p. 93",["bpco"]),
P("resp","aag","Asthme aigu grave","DEP < 30 % de la valeur optimale",[
 ["Conditionnement",["Demi-assis, VVP, scope, SpO2 ; débit expiratoire de pointe"]],
 ["Traitement",["O2 masque haute concentration (SpO2 ≥ 95 %)","Aérosol β2 + anticholinergique, Solumédrol","Échec : 2e aérosol, sulfate de magnésium, salbutamol IVSE","Adrénaline si choc ; ventilation si détresse vitale"]]],"p. 94",["asthme"]),
P("resp","ep","Embolie pulmonaire","Score de Wells et stratégie",[
 ["Score de Wells",["TVP 3 ; autre diagnostic moins probable 3","FC > 100 : 1,5 ; immobilisation ou chirurgie < 4 sem : 1,5 ; antécédent : 1,5","Hémoptysie 1 ; cancer 1"]],
 ["Stratégie",["Choc : échographie cardiaque, thrombolyse ou embolectomie si dysfonction VD","Stable, probabilité forte : angioscanner","Probabilité faible : D-dimères, angioscanner si > 500 µg/l"]]],"p. 95",["ep"]),
P("resp","ventil","Ventilation : modes et réglages","",[
 ["Modes",["VC/VAC : volume imposé ; VS-AI : aide inspiratoire ; CPAP : pression positive continue","BIPAP : deux niveaux de pression ; VNI : ventilation au masque"]],
 ["Réglages de base adulte",["Vt 6 à 8 ml/kg de poids idéal ; FR 10 à 15 ; Pmax 35 cmH2O","PEP 0 à 5 ; I/E 1/2 ; trigger 3 l/min","FiO2 : OAP 100 % puis la baisser ; BPCO pour SpO2 88-92 %"]],
 ["Poids idéal",["Homme : 50 + 0,91 × (taille − 152,4) ; femme : 45,5 + 0,91 × (taille − 152,4)"]]],"p. 96-99",["sdra"]),
P("resp","vni","Ventilation non invasive","Indications et réglages",[
 ["Indications",["BPCO décompensée avec pH < 7,35","OAP avec détresse, hypercapnie > 45 mmHg ou échec du traitement"]],
 ["Contre-indications",["Agitation, épuisement, coma (sauf BPCO hypercapnique), choc","Vomissements, hémorragie digestive haute, pneumothorax non drainé, traumatisme facial grave"]],
 ["Réglages initiaux",["OAP : AI 7, PEP 8, FiO2 60-100 %","BPCO : AI 6-8, PEP 5, FiO2 30-40 %","Augmenter l'aide par paliers de 2 pour Vte 6-8 ml/kg ; AI + PEP ≤ 20 cmH2O"]],
 ["Mise en place et surveillance",["Expliquer, tenir le masque à la main avant de le fixer","FR, SpO2, gaz du sang à 30 min, tolérance, fuites"]]],"p. 100-103",["bpco","ic"]),
P("resp","etco2","Capnographie (EtCO2)","",[["Interprétation",["Normal ≈ 35 mmHg","Élevée : hypoventilation, sédation ; basse : hyperventilation","Plateau court : bronchospasme, obstruction, tubulure coudée","Proche de 0 : intubation œsophagienne, extubation, déconnexion, arrêt","En RCP : > 10-15 mmHg = massage efficace ; hausse brutale = reprise d'activité"]]],"p. 104",["acr"]),
P("resp","intubation","Intubation : check-list et ISR","Préparation, drogues, tailles de sonde",[
 ["Check-list",["Sonde vérifiée, laryngoscope, lames, seringue, mandrin d'Eschmann, pince de Magill, Guedel","O2, BAVU, VVP, scope, aspiration, drogues, adrénaline « au cas où »"]],
 ["Intubation en séquence rapide",["Préoxygénation 100 % 3 min","Hypnotique : étomidate 0,3-0,5 mg/kg ou kétamine 2-3 mg/kg","Curare : suxaméthonium 1 mg/kg ou rocuronium 1,2 mg/kg","Sellick si besoin ; éphédrine prête pour le collapsus de reventilation"]],
 ["Sédation après intubation",["Midazolam + fentanyl ou sufentanil ± curare"]],
 ["Taille de sonde chez l'enfant",["Diamètre ≈ âge ÷ 4 + 4 ; repère à la bouche ≈ âge ÷ 2 + 12","Adulte femme 6,5-7,5 (repère 21) ; homme 7,5-8,5 (repère 22)"]]],"p. 105-106"),
P("resp","id","Intubation difficile","Critères et conduite",[
 ["Prédiction",["Mallampati > 2, ouverture de bouche < 35 mm, distance thyro-mentonnière < 65 mm","Score MACOCHA > 3 : intubation difficile probable"]],
 ["Ventilation au masque difficile",["Barbe, édentation, ronflement, âge > 55 ans, obésité, macroglossie"]],
 ["Conduite",["Position de Jackson amendée (tête surélevée)","2 laryngoscopies ± mandrin d'Eschmann, BURP par l'aide","Échec : vidéolaryngoscope ou masque laryngé","Ni intubation ni ventilation : abord trachéal (cricothyrotomie)"]]],"p. 107-114"),
P("resp","drainage","Drainage thoracique","Pneumothorax et hémothorax",[["Technique",["Voie antérieure : 2e espace intercostal, ligne médio-claviculaire","Voie latérale : 3e-5e espace, ligne axillaire, bras en abduction","Anesthésie locale, incision, dissection à la pince, ponction au bord supérieur de la côte inférieure","Pneumothorax : drain CH 12-14 ; hémothorax : CH 20-22","Valve de Heimlich ou système d'aspiration, radio de contrôle"]]],"p. 115",["pneumothorax"]),
/* ===== Traumatologie ===== */
P("trau","hemorragie","Amputation et contrôle hémorragique","",[
 ["Segment amputé",["Laver au sérum si souillé, compresses stériles sèches, sachet étanche","Poser sur de la glace, jamais dans l'eau ni au contact direct de la glace"]],
 ["Contrôle d'une hémorragie",["Compression, garrot, ceinture pelvienne","Suture, clamp, hémostatiques locaux","Transfusion, facteurs de coagulation, lutte contre l'hypothermie","Plaie du scalp sous anticoagulant : suture rapide"]]],"p. 117",["chochemo"]),
P("trau","vittel","Polytraumatisé : critères de gravité (Vittel)","",[
 ["Critères",["Glasgow < 13, PAS < 90, SpO2 < 90 %","Cinétique : chute > 6 m, éjection, victime projetée ou écrasée, autre passager décédé","Lésions : bassin, trauma pénétrant, volet thoracique, atteinte médullaire, brûlure grave, amputation","Réanimation préhospitalière : amines, ventilation, remplissage > 1 l, garrot","Terrain : âge > 65 ans, grossesse, troubles de l'hémostase"]],
 ["Niveaux",["1 : stable sans réanimation lourde","2 : sévère stabilisé ; 3 : instable malgré la réanimation"]]],"p. 118-119",["polytrauma"]),
P("trau","sauv","Polytraumatisé : accueil en salle d'urgence vitale","Rôles et algorithme",[
 ["Rôles",["Trauma-leader : coordination, examens, gestes","IDE 1 : intubation, perfusion, bilan, drogues","IDE 2 : transfusion sur voie dédiée","Aide-soignant : scope, déshabillage, inventaire"]],
 ["Algorithme",["2 VVP, radio thorax et bassin au lit, échographie FAST","Instable + FAST positive : bloc ; bassin instable : ceinture pelvienne, embolisation","Stable : body-scanner"]]],"p. 120-121",["polytrauma"]),
P("trau","damage","Damage control (MARCHE)","Sauvetage au combat, situations d'exception",[["Séquence",["M (hémorragie massive) : garrot large, pansement compressif","A : libération des voies aériennes ; R : O2, drainage, ISR à la kétamine","C : 2 VVP ou intraosseuse, petits volumes, hypotension permissive (PAS 90, 120 si TC), transfusion 1/1/1, acide tranexamique, noradrénaline précoce","H : évaluation neurologique, lutte contre l'hypothermie","E : évacuation rapide ; Augmentin 2 g, morphine, kétamine"]]],"p. 122",["polytrauma","chochemo"]),
/* ===== Analgésie ===== */
P("analg","arsenal","Analgésie : arsenal thérapeutique","Associer, s'adapter",[
 ["Moyens",["Traumatologie : alignement, immobilisation, glace, anesthésie locorégionale (bloc ilio-fascial)","MEOPA, hypnose, antalgiques par paliers"]],
 ["Associations",["Kétamine + morphine : 75 % des doses de chacun","Palier 2-3 + midazolam","Douleur neuropathique aiguë : clonazépam 0,03 à 0,1 mg/kg/j"]]],"p. 123",["antalgiques"]),
P("analg","eval","Évaluation de la douleur","EVS, EN, EVA, visages, EVENDOL",[["Échelles",["Autoévaluation : EVS 0-4, EN 0-10, EVA","Enfant > 4 ans : échelle des visages","Enfant < 5 ans : EVENDOL 0-15","Personne âgée non communicante : Algoplus"]]],"p. 124",["antalgiques"]),
P("analg","strategie","Stratégie antalgique","Paliers selon l'EN",[["Algorithme",["EN ≤ 3 : palier 1 (paracétamol ± AINS)","EN 4-5 : palier 2 (tramadol, codéine) + palier 1","EN ≥ 6 : morphine titrée ou kétamine + palier 1","Palier 3 : réévaluer toutes les 5 min, feuille de titration"]]],"p. 125-126",["antalgiques"]),
P("analg","surv-morphine","Surveillance sous morphine","Sédation et FR",[
 ["Échelle de sédation",["0 éveillé ; 1 somnolent, réveil à la voix ; 2 réveil à la douleur ; 3 non stimulable"]],
 ["Fréquence respiratoire",["0 régulière > 10 ; 1 ronflement ; 2 irrégulière ou < 10 ; 3 pauses ou < 8"]],
 ["Conduite",["S2 ou R2 : stimuler, O2, surveillance rapprochée","S3 ou R3 : naloxone titrée"]]],"p. 127",["antalgiques"]),
P("analg","substitue","Patient sous traitement de substitution","Méthadone, buprénorphine",[["Conduite",["Méthadone : morphine selon protocole","Buprénorphine : douleur ≤ 4, augmenter la buprénorphine ; > 4, arrêter et passer à la morphine"]],["Ordonnance sécurisée (stupéfiants)",["Ordonnance spécifique datée et signée, identité du prescripteur et du patient","Doses en toutes lettres, jusqu'à 28 jours, nombre de spécialités indiqué"]]],"p. 128",["opioides"]),
P("analg","hypnose","Hypno-analgésie","",[["Séquence",["Truismes et liens, ratification, recadrage, synchronisation respiratoire","Suggestions, dissociation, distorsion du temps, retour","Outils : fixer un point, lévitation, compter à l'envers, conte, vidéo"]]],"p. 129",["antalgiques"]),
/* ===== Agents physiques ===== */
P("agph","plongee","Accident de plongée","",[
 ["Définition",["Tout signe dans les 24 h après une plongée ; ne pas sous-estimer les signes minimes"]],
 ["Types",["Désaturation : neurologique, vestibulaire, ostéo-articulaire, cutané","Barotraumatisme : thorax, ORL, digestif, oculaire","OAP d'immersion"]],
 ["Traitement",["Réchauffer, VVP, O2 100 %","Salé 1 l en 2 h ; aspirine 500 mg IV","Récupérer l'ordinateur de plongée ; transfert vers un caisson hyperbare (hélicoptère < 300 m)"]]],"p. 130-131"),
P("agph","noyade","Noyade","Stades",[["Stades",["1 aquastress : réchauffer, réconforter","2 petite hypoxie : VVP, O2 100 %","3 grande hypoxie : CPAP, intubation si Glasgow < 8, choc ou SpO2 < 80 %","4 anoxie ± arrêt : RCP"]]],"p. 132"),
P("agph","hypothermie","Hypothermie accidentelle","",[
 ["Stades",["35-32 °C : frissons, tachycardie","32-30 °C : somnolence, bradycardie","30-28 °C : coma, choc ; < 28 °C : risque de FV","ECG : onde J d'Osborn"]],
 ["Traitement",["Respecter la bradycardie, mobiliser doucement","Intubation si besoin, réchauffement externe ≤ 1 °C/h, réchauffement central si grave","Pas de choc électrique sous 30 °C ; RCP prolongée"]]],"p. 132",["hypothermie"]),
P("agph","hyperthermie","Hyperthermie d'effort (coup de chaleur)","",[
 ["Clinique",["T° > 40 °C, coma, convulsions, choc, muscles douloureux","Biologie : rhabdomyolyse, insuffisance rénale, hypokaliémie, cytolyse"]],
 ["Traitement",["Refroidissement externe immédiat (déshabiller, brumiser, ventiler, glace)","Remplissage pour diurèse > 2 ml/kg/h","Benzodiazépine si convulsions, amines si choc","⚠ Pas d'aspirine ni de paracétamol"]]],"p. 133",["coupchaleur"]),
P("agph","brulures","Brûlures","Surface, profondeur, remplissage",[
 ["Surface (règle des 9 de Wallace)",["Tête-cou 9 %, chaque membre supérieur 9 %, tronc 18 % devant et 18 % derrière, chaque membre inférieur 18 %, périnée 1 %","Enfant : table de Lund et Browder"]],
 ["Profondeur",["2e degré superficiel : rose, phlyctènes, sensible, saigne","2e profond et 3e : blanc ou brun, cartonné, insensible"]],
 ["Gravité",["Score UBS = % surface + 3 × % au 3e degré : > 50 grave"]],
 ["Remplissage du brûlé grave (> 10 %)",["1re heure : Ringer lactate 20 ml/kg","8 premières heures : 2 ml/kg × % surface (Parkland), objectif diurèse > 1 ml/kg/h","Analgésie : MEOPA, morphine, kétamine ; sonde urinaire"]]],"p. 134-135",["brulures"]),
P("agph","anaphylaxie","Anaphylaxie","Stratégie et doses",[
 ["Stratégie",["Arrêt cardiaque : RCP","Détresse circulatoire : O2, jambes surélevées, salé 20 ml/kg, adrénaline IM puis titration IV","Détresse respiratoire : demi-assis, adrénaline IM, aérosol β2 (asthme) ou d'adrénaline (Quincke)","Ajouter corticoïde et antihistaminique"]],
 ["Adrénaline",["IM 0,01 mg/kg (max 0,5 mg)","Titration adulte : bolus de 50 µg ; enfant 1 µg/kg","IVSE 0,05 à 0,1 µg/kg/min"]],
 ["Suite",["Tryptase à 30 min et 2 h ; surveillance 6 h (24 h si sévère)","Stylo auto-injecteur, consultation allergologique"]]],"p. 136-137",["anaphylaxie"]),
/* ===== Toxicologie ===== */
P("tox","iea","Intoxication éthylique aiguë","",[["Risques",["Alcoolémie ≥ 3 g/l : coma, inhalation, hypothermie, hypoglycémie, convulsions","Rechercher traumatisme associé (TC) et autres intoxications","Élimination ≈ 0,15 g/l/h ; éthanolémie (g/l sang) = éthylométrie (mg/l air) × 2"]]],"p. 138",["sevrage"]),
P("tox","al","Toxicité des anesthésiques locaux","",[
 ["Signes",["Paresthésies, goût métallique, acouphènes, logorrhée","Puis confusion, fasciculations, convulsions, troubles du rythme"]],
 ["Traitement",["Convulsions : midazolam, thiopental ou propofol","Choc ou bradycardie : petites doses d'adrénaline","Intralipide 20 % : 1,5 ml/kg dès les prodromes","⚠ Pas d'antiarythmiques ; RCP prolongée"]]],"p. 138"),
P("tox","co","Intoxication au monoxyde de carbone","",[
 ["Signes",["> 10 % : céphalées, nausées, vertiges","> 40 % : perte de connaissance ; > 50 % : coma, convulsions, choc"]],
 ["Examens",["CO dans l'air expiré ou SpCO, HbCO avant l'O2, ECG, troponine","Déclaration obligatoire"]],
 ["Traitement",["O2 15 l/min au masque haute concentration pendant 12 h","Caisson hyperbare : signes neurologiques ou perte de connaissance, grossesse, HbCO > 20 % (à discuter)"]]],"p. 139",["co"]),
P("tox","cyanure","Intoxication aux cyanures","Fumées d'incendie",[["Signes",["Polypnée puis apnée, collapsus, coma, convulsions","Plus de coma, de convulsions et de collapsus qu'avec le CO"]],["Traitement",["Extraire, déshabiller, O2 15 l/min","Antidote obligatoire : Cyanokit 5 g IV (enfant 70 mg/kg)"]]],"p. 140"),
P("tox","vipere","Morsure de vipère","Grades et conduite",[
 ["Grades",["0 : traces de crochets seules","I : œdème et douleur locaux","II : œdème régional et/ou signes généraux modérés","III : œdème jusqu'au tronc et/ou signes généraux sévères"]],
 ["Conduite",["Bilan : coagulation, NFS, CPK, ECG","Surveillance 6 h (grade 0), 12 h (grade I), soins continus ou réanimation (II-III)","Grades II et III : Viperfav"]]],"p. 141"),
P("tox","cholinergique","Syndrome cholinergique","Organophosphorés, carbamates",[["Signes",["Muscarinique : hypersécrétion, myosis, bradycardie, diarrhée","Nicotinique : fasciculations, paralysies","Central : troubles de conscience, convulsions"]],["Traitement",["Atropine 1 mg toutes les 10 min jusqu'à l'atropinisation","Pralidoxime si syndrome nicotinique","Valium si convulsions"]]],"p. 142"),
P("tox","anticholinergique","Syndrome anticholinergique","",[["Signes",["Mydriase, bouche sèche, tachycardie, rétention d'urine, agitation, délire"]],["Causes",["Tricycliques, neuroleptiques, antiparkinsoniens, antispasmodiques, atropine"]]],"p. 143"),
P("tox","chloroquine","Intoxication à la chloroquine","",[["Gravité",["Dose toxique 25 mg/kg ; risque d'arrêt dans les 30 min après l'ingestion"]],["Traitement",["2 VVP, O2, scope","Ingestion > 4 g ou signes de gravité : diazépam 2 mg/kg en 30 min, adrénaline, intubation, bicarbonate"]]],"p. 143"),
P("tox","cardiotropes","Intoxication aux cardiotropes","Bêtabloquants, inhibiteurs calciques, tricycliques…",[
 ["Risques",["Choc, troubles de conduction, TV, torsades ; effets ≥ 48 h si formes LP"]],
 ["Traitement",["Charbon activé si < 2 h ou forme LP","QRS > 0,12 s : bicarbonate molaire 250 ml","Remplissage puis adrénaline","Bradycardie : atropine puis isoprénaline","Bêtabloquants et inhibiteurs calciques : glucagon, dobutamine, isoprénaline","Inhibiteurs calciques : calcium, insuline à forte dose + glucose","Digoxine : anticorps antidigoxine"]]],"p. 144",["bb"]),
P("tox","paracetamol","Intoxication au paracétamol","",[["Repères",["Dose toxique 150 mg/kg (enfant 200 mg/kg)","Paracétamolémie à partir de la 4e heure (nomogramme de Prescott)","Charbon activé si prise < 2 h"]],["Antidote",["N-acétylcystéine sans attendre si dose supposée > 8 g ou heure inconnue"]]],"p. 145",["paracetamol"]),
P("tox","antidotes","Antidotes","Tableau de synthèse",[["Correspondances",["Anesthésiques locaux : Intralipide ; tricycliques, antiarythmiques classe I : bicarbonate ou lactate molaire","AVK : PPSB + vitamine K ; héparine : protamine","Bêtabloquant : glucagon ; benzodiazépine : flumazénil ; opiacés : naloxone","Inhibiteur calcique : calcium ; cyanures : hydroxocobalamine","Digitaliques : anticorps antidigoxine ; carbamates, organophosphorés : atropine","Éthylène-glycol, méthanol : fomépizole ou éthanol","Isoniazide : vitamine B6 ; méthémoglobinisants : bleu de méthylène","Neuroleptiques (dyskinésie) : Lepticur ; syndrome malin : dantrolène","Sulfamide hypoglycémiant : G30 % puis G10 %","Centre antipoison régional pour tout avis"]]],"p. 146-147"),
/* ===== Métabolique ===== */
P("met","gds","Gaz du sang et équilibre acido-basique","",[
 ["Normes",["pH 7,38-7,42 ; PaCO2 35-44 mmHg ; HCO3− 22-28 mmol/l ; PaO2 ≈ 100 mmHg"]],
 ["Lecture",["pH bas + HCO3 bas : acidose métabolique ; pH bas + PaCO2 haute : acidose respiratoire","pH haut + HCO3 haut : alcalose métabolique ; pH haut + PaCO2 basse : alcalose respiratoire"]],
 ["Trou anionique",["Na − (Cl + HCO3) ≈ 12","Normal : diarrhée, acidose tubulaire","Augmenté (≥ 16) : insuffisance rénale, acidose lactique, acidocétose, aspirine, éthylène-glycol, méthanol"]]],"p. 148-149",["acidocetose"]),
P("met","na","Troubles de la natrémie","",[
 ["Hyponatrémie < 136",["Grave si < 120 ou installation rapide","Correction initiale : NaCl 3 % (1 à 2 ml/kg) puis contrôle","Puis correction lente : max 8 mmol/l par 24 h","Pseudo-hyponatrémie si hyperglycémie : Na corrigé = Na + (glycémie mmol/l − 5) ÷ 3,5"]],
 ["Hypernatrémie > 145",["Traitement de la cause ; hypovolémie : G5 %, correction ≤ 10 mmol/l par 24 h"]]],"p. 149",["hypona"]),
P("met","k","Troubles de la kaliémie","",[
 ["Hyperkaliémie > 5",["ECG : T amples pointues, disparition des P, QRS larges","Gluconate de calcium si signes ECG","20 UI d'insuline dans 500 ml de G10 % en 20 min, salbutamol","Bicarbonate si acidose ou QRS larges","Kayexalate si < 6 ; dialyse si > 7 ou signes ECG"]],
 ["Hypokaliémie < 3,4",["ECG : ST sous-décalé, T plate, onde U, troubles du rythme","3 à 3,5 : 4 g/24 h en perfusion","< 2,5 ou signes ECG : PSE max 1 g/h + magnésium"]]],"p. 150",["hyperk"]),
P("met","ir","Insuffisance rénale","Critères de dialyse, produits de contraste",[
 ["Dialyse en urgence",["Kaliémie > 7 ou > 6 avec signes ECG","OAP ou anurie"]],
 ["Stades (DFG)",["≥ 90 normal ; 60-89 léger ; 30-59 modéré ; 15-29 sévère ; < 15 terminal"]],
 ["Scanner injecté si DFG < 60",["Arrêt des néphrotoxiques, hydratation, avis du radiologue"]]],"p. 151",["ira","irc"]),
P("met","hyperglycemie","Hyperglycémie : orientation","Selon cétonémie et osmolarité",[
 ["Glycémie > 3 g/l",["Cétonémie < 3 mmol/l sans acidose : protocole cétonémie (insuline SC)","Cétonémie négative, osmolarité < 350 : insuline IVSE classique","Osmolarité > 350 : coma hyperosmolaire","Cétonémie > 3 avec acidose : acidocétose"]],
 ["Insuline SC selon cétonémie",["0,6-1,2 : 4 UI ; 1,2-1,8 : 8 UI ; 1,8-2,4 : 12 UI ; 2,4-3 : 16 UI ; contrôle à 2 h"]],
 ["Adaptation de l'insuline IVSE (glycémie horaire)",["< 0,70 g/l : G30 %, débit ÷ 2","0,70-1 : −0,5 UI/h ; 1-1,5 : inchangé","1,5-2 : +0,5 UI/h ; 2-3 : +1 UI/h ; > 3 : +2 UI/h"]]],"p. 152-153",["dt1","dt2","insulines"]),
P("met","acidocetose","Acidocétose diabétique","",[
 ["Critères",["Glycémie > 3 g/l, cétonémie > 3 mmol/l, pH < 7,3","Gravité : pH < 7, K < 4, troubles de conscience → réanimateur"]],
 ["Protocole",["Salé isotonique 1 l en 1 h puis 1 l en 2 h ; polyionique quand glycémie < 2,5 g/l","Potassium dès le 2e litre, même si la kaliémie est normale","Insuline IVSE 10 UI/h puis 5 UI/h quand glycémie < 2,5 g/l","Ne jamais arrêter l'insuline : ajouter du G10 % si besoin"]]],"p. 154",["acidocetose"]),
P("met","hyperosmolaire","Coma hyperosmolaire","",[["Critères",["Sujet âgé, DT2, glycémie > 6 g/l, osmolarité > 340","Osm = 2 × (Na + K) + urée + glycémie (mmol/l)"]],["Traitement",["Réhydratation (déficit 8 à 10 l) : 1 l en 30 min, puis 1 h, puis 2 h","Insuline 6 UI/h, objectif ≈ 2,5 g/l sur 12 h (prévenir l'œdème cérébral)","Potassium comme dans l'acidocétose ; surveillance horaire"]]],"p. 155",["dt2"]),
/* ===== Infectiologie ===== */
P("inf","meningite","Méningite bactérienne","Bilan, PL, antibiotiques",[
 ["Bilan",["PL 4 tubes (biochimie, cytologie, bactériologie, réserve), 3 hémocultures","TDM avant PL si troubles de conscience, déficit, crise"]],
 ["Antibiotique avant la PL",["Purpura fulminans, ou PL impossible dans les 90 min","Délai cible < 1 h"]],
 ["Traitement",["Dexaméthasone 10 mg × 4/j (enfant 0,15 mg/kg) juste avant l'antibiotique","Pneumocoque ou examen direct négatif : céfotaxime 300 mg/kg/j ou ceftriaxone 100 mg/kg/j","Méningocoque : céfotaxime 200 mg/kg/j ou ceftriaxone 75 mg/kg/j","Listéria : amoxicilline 200 mg/kg/j + gentamicine","Herpès : aciclovir 10-15 mg/kg × 3/j"]],
 ["LCR",["Bactérien : trouble, > 500 éléments, polynucléaires, glycorachie basse","Viral : clair, lymphocytes, glycorachie normale","Lactates LCR < 3,2 mmol/l : bactérien très peu probable"]]],"p. 156-160",["meningite"]),
P("inf","pl","Ponction lombaire","Technique",[["Technique",["Espace L4-L5, asepsie, anesthésie locale","Aiguille fine atraumatique, 2 résistances (ligament puis dure-mère), 4 à 7 cm","4 tubes de 8 à 10 gouttes","Repos allongé 6 h et hydratation"]],["Céphalée post-PL",["Décubitus, hydratation, caféine ; blood-patch si pas d'amélioration à 48 h"]]],"p. 161",["meningite"]),
P("inf","sepsis","Choc septique","Mis à jour en V2 (Surviving Sepsis Campaign 2021)",[["Prise en charge",["Scope, PA, diurèse, SpO2 ; lactates, hémocultures avant l'antibiotique sans le retarder","Antibiotique dans l'heure en cas de choc ou de sepsis probable","Cristalloïdes : environ 30 ml/kg dans les 3 premières heures, par bolus réévalués (recommandation faible : adapter au patient)","Noradrénaline en 1re intention si PAM < 65 mmHg sans attendre la fin du remplissage ; possible sur VVP au début","Objectif PAM ≥ 65 mmHg ; suivre lactates et temps de recoloration","Pas d'HEA (suspendus en France depuis 2022)","Avis du réanimateur"]],["Repère",["Le qSOFA ne doit plus servir seul au dépistage du sepsis"]]],"p. 162",["sepsis"]),
P("inf","iu","Infections urinaires","Cystite, pyélonéphrite, homme",[
 ["Cystite simple",["Femme < 65 ans sans facteur de risque : bandelette","Fosfomycine-trométamol dose unique ; 2e intention pivmécillinam 5 j"]],
 ["Cystite à risque de complication",["ECBU, traitement adapté à l'antibiogramme (nitrofurantoïne, fosfomycine J1-J3-J5)"]],
 ["Pyélonéphrite",["ECBU, hémocultures, NFS, CRP ; échographie ou uro-TDM si gravité","Simple : C3G ou fluoroquinolone","Grave : C3G + amikacine ; uro-TDM < 24 h"]],
 ["Homme",["ECBU, échographie ; traitement selon la tolérance"]]],"p. 163-165",["cystite","pna"]),
P("inf","aes","Accident d'exposition au sang ou sexuel","",[["Conduite",["Délai ≤ 48 h : sérologies, test VIH rapide du patient source","Risque VIH avéré : traitement post-exposition (1re prise aux urgences)","Sujet non vacciné contre l'hépatite B ou anticorps < 10 UI et source AgHBs+ : immunoglobulines anti-HBs"]]],"p. 166",["aes","vih"]),
P("inf","palu","Paludisme","Signes de gravité et protocoles",[
 ["Bilan",["Goutte épaisse, frottis, antigène ; NFS, bilan hépatique, lactates","Hospitaliser tout paludisme"]],
 ["Gravité (falciparum)",["Glasgow < 15, convulsions, choc, détresse respiratoire, hémorragie","Hb < 7, créatinine > 265 µmol/l, glycémie < 2,2 mmol/l, lactates > 5, parasitémie > 4 %"]],
 ["Traitement",["Grave : artésunate IV (sinon quinine IV)","Vomissements : quinine IV","Simple : artéméther-luméfantrine ou atovaquone-proguanil PO","Autres espèces : avis du référent"]]],"p. 167-168",["palu"]),
/* ===== Coagulation ===== */
P("coag","anticoag","Anticoagulants : contrôle biologique","",[["Cibles",["HNF : TCA 2 à 3 × témoin, anti-Xa 0,3-0,7 ; plaquettes","HBPM : fonction rénale ; anti-Xa si grossesse, insuffisance rénale, âge, obésité","AVK : INR 2-3 (TVP, EP, FA) ; 3-5 (valve mécanique)","AOD : pas de surveillance de routine"]]],"p. 169",["anticoag"]),
P("coag","avk-hemo","Hémorragie et surdosage sous AVK","",[
 ["Hémorragie grave ou chirurgie urgente",["Objectif INR ≤ 1,5","PPSB 25 UI/kg (1 ml/kg) + vitamine K 10 mg","INR de contrôle à 30 min"]],
 ["Surdosage asymptomatique (cible 2-3)",["INR < 4 : pas de saut de prise","4 à 6 : sauter une prise","6 à 10 : arrêt + vitamine K 1-2 mg PO","≥ 10 : arrêt + vitamine K 5 mg PO"]]],"p. 170-171",["anticoag"]),
P("coag","aod-hemo","Hémorragie grave sous AOD","",[["Conduite",["Créatinine (clairance), dosage spécifique si disponible","Hémorragie intracrânienne, médullaire, oculaire ou chirurgie < 8 h : sans attendre","Dabigatran : idarucizumab (Praxbind) 5 g","Anti-Xa : PPSB 50 UI/kg ± demi-dose","Acide tranexamique 2 g IV ; charbon si prise < 4 h"]]],"p. 171-172",["anticoag"]),
P("coag","scores","Scores CHA2DS2-VASc et HAS-BLED","FA : bénéfice/risque",[["CHA2DS2-VASc",["IC 1, HTA 1, âge ≥ 75 ans 2, diabète 1, AVC/AIT 2, maladie vasculaire 1, âge 65-74 ans 1, sexe féminin 1","Score ≥ 2 : anticoagulation"]],["HAS-BLED",["HTA, fonction rénale ou hépatique, AVC, saignement, INR labile, âge > 65 ans, drogues ou alcool","> 3 : haut risque hémorragique"]]],"p. 173",["fa"]),
P("coag","civd","CIVD","Score ISTH",[["Diagnostic",["D-dimères élevés, plaquettes < 100 G/l, TP < 65 %, fibrinogène < 1 g/l","Score ISTH ≥ 5 : CIVD décompensée"]],["Traitement",["Traitement de la cause","Plasma si TP < 35 %, plaquettes si < 50 G/l"]]],"p. 174"),
/* ===== Obstétrique ===== */
P("obst","malinas","Imminence de l'accouchement : score de Malinas","",[["Score (0 à 10)",["Parité, durée du travail, durée et intervalle des contractions, perte des eaux","< 5 : ambulance en décubitus latéral gauche","≥ 5 : SMUR ± sage-femme","Envie de pousser, col > 8 cm : accouchement imminent"]]],"p. 175",["map"]),
P("obst","accouchement","Accouchement inopiné","Préparation, expulsion, délivrance",[
 ["Préparation",["Pièce chauffée, linges, 2 clamps, ciseaux, matériel de réanimation néonatale","VVP de salé, toilette vulvaire"]],
 ["Expulsion",["Ne pas tirer : accompagner la tête, freiner une sortie trop rapide","Laisser la tête tourner, dégager l'épaule antérieure puis la postérieure"]],
 ["Cordon",["Clamper vers 2-3 min, 1er clamp à 15 cm du bébé, 2e à 5 cm du premier"]],
 ["Délivrance",["Vers 20 min ; vérifier le décollement (le cordon ne remonte pas)","Pas de délivrance à 45 min ou hémorragie : ocytocine, délivrance artificielle"]]],"p. 176-178",["hpp"]),
P("obst","dystocies","Dystocies","Épaules, siège, procidence",[
 ["Circulaire du cordon",["Le libérer au doigt, sinon double clamp et section"]],
 ["Dystocie des épaules",["Ne pas tirer ni appuyer sur l'utérus","Manœuvre de McRoberts (hyperflexion des cuisses) + pression sus-pubienne","Puis manœuvres internes (Jacquemier)"]],
 ["Siège",["Laisser se dégager jusqu'aux omoplates, tenir par les hanches dos en haut","Tête : manœuvre de Mauriceau"]],
 ["Procidence du cordon, présentation transversale",["Décubitus latéral gauche, Trendelenburg, refouler la présentation, tocolyse, césarienne en urgence"]]],"p. 179-180"),
P("obst","eclampsie","Pré-éclampsie, éclampsie, HELLP","",[
 ["Pré-éclampsie",["HTA (PAS > 160) + protéinurie après 20 SA","Nicardipine (baisse de 20 % de la PAM), remplissage prudent","Sulfate de magnésium 4 g IV puis 1 g/h si signes neurologiques","Transport en décubitus latéral gauche"]],
 ["Éclampsie",["O2, sulfate de magnésium 4 g puis 1 g/h, diazépam 10 mg","Intubation souvent difficile"]],
 ["HELLP",["Hémolyse, cytolyse, thrombopénie : traitement comme l'éclampsie"]]],"p. 181",["preeclampsie","hellp"]),
/* ===== Pédiatrie ===== */
P("ped","constantes","Constantes pédiatriques","Selon l'âge",[["Repères",["Nouveau-né : 3,5 kg, FC 140, FR 30-50","1 an : 9,5 kg, FC 110, FR 22-26","5 ans : 17,5 kg, FC 105, FR 18-22","12 ans : FC 95, FR 14-16","Besoins de base : 4 ml/kg/h jusqu'à 10 kg, puis 40 ml + 2 ml/kg au-delà de 10 kg, puis 60 ml + 1 ml/kg au-delà de 20 kg","Diurèse 1 à 3 ml/kg/h ; TRC < 2 s"]]],"p. 182",["constantes"]),
P("ped","doses","Posologies pédiatriques d'urgence","Doses par kilo",[["Repères",["Remplissage NaCl 0,9 % : 20 ml/kg","Adrénaline (AC) : 10 µg/kg ; atropine 15-20 µg/kg","Amiodarone 5 mg/kg ; midazolam 0,1 mg/kg ; kétamine analgésie 0,5 mg/kg","Suxaméthonium 1 mg/kg (2 mg/kg < 18 mois) ; cisatracurium 0,15 mg/kg","Défibrillation 4 J/kg ; Vt 10 ml/kg"]]],"p. 183-185"),
P("ped","nn","Évaluation et réanimation du nouveau-né","Apgar, Silverman, algorithme",[
 ["Apgar",["FC, respiration, tonus, réactivité, coloration ; ≥ 7 : va bien"]],
 ["Silverman",["Balancement, tirage, battement des ailes du nez, geignement, entonnoir xiphoïdien ; grave si > 5"]],
 ["Soins de base",["Sécher, peau à peau, couvrir (bonnet), pas d'aspiration systématique"]],
 ["Réanimation",["Voies aériennes en position neutre","5 insufflations, puis ventilation 30-40/min (25-30 cmH2O)","FC < 60 : 3 compressions pour 1 insufflation","Adrénaline 0,01-0,03 mg/kg IV","SpO2 attendue : 60 % à 1 min, 85 % à 5 min, 95 % à 10 min"]],
 ["Prématuré",["Prévenir l'hypothermie (sac < 28 SA), CPAP, traite du cordon si clampage précoce"]]],"p. 186-189"),
P("ped","purpura","Purpura fulminans","Prise en charge SMUR",[["Traitement",["O2, 2 VVP ou intraosseuse","C3G immédiatement (céfotaxime ou ceftriaxone)","Remplissage, noradrénaline si choc, paracétamol 15 mg/kg","Prévenir l'hypoglycémie"]]],"p. 190",["meningite"]),
P("ped","min","Mort inattendue du nourrisson","Conduite à tenir",[["Étapes",["Arrêt de la réanimation sur place si pas de reprise","Expliquer, annoncer le décès sans diagnostic, laisser un moment d'intimité","Recueillir les circonstances, la literie, le carnet de santé, la température","Certificat de décès sans cause, transport vers le centre de référence","Police si refus ou suspicion d'homicide"]]],"p. 190",["maltraitance"]),
P("ped","exception","Pédiatrie en situation d'exception","Doses et matériel",[["Repères",["AC : 15 compressions / 2 insufflations, adrénaline 0,01 mg/kg, choc 4 J/kg","ISR : kétamine 3-5 mg/kg, étomidate 0,5 mg/kg (> 2 ans), suxaméthonium 1-2 mg/kg","Remplissage 10-20 ml/kg ; CGR 10 ml/kg ; acide tranexamique 10 mg/kg","PAM cible : > 45 mmHg avant 2 ans, > 55 après (plus si TC)"]]],"p. 191-192",["polytrauma"]),
/* ===== Psychiatrie ===== */
P("psy","agitation","Sédation d'un patient agité","",[["Agitation psychiatrique",["IM : 2 ampoules de cyamémazine + 1 ampoule de diazépam, en 2 injections séparées","PO : 100 gouttes de cyamémazine + 10 mg de diazépam"]],["Ivresse agitée",["Diazépam ± contention ; examen médical systématique"]]],"p. 193, 196",["schizo","sevrage"]),
P("psy","soins-sc","Soins psychiatriques sans consentement","Péril imminent, tiers, représentant de l'État",[
 ["Péril imminent (SPPI)",["1 seul certificat médical, avec ou sans tiers disponible","La famille doit être prévenue sous 24 h"]],
 ["À la demande d'un tiers (SPDT)",["Demande manuscrite du tiers + pièce d'identité","2 certificats de moins de 15 jours, dont au moins un d'un médecin extérieur à l'établissement"]],
 ["Sur décision du représentant de l'État (SPDRE)",["Troubles compromettant la sûreté des personnes ou l'ordre public","Certificat d'un médecin non rattaché à l'établissement d'accueil"]],
 ["⚠ Cadre légal",["Vérifier les modèles de certificats et la loi en vigueur"]]],"p. 193-196",["schizo","crisesuicidaire"]),
/* ===== Perfusion, transfusion ===== */
P("perf","solutes","Solutés de remplissage","Cristalloïdes et colloïdes",[["Repères",["Cristalloïdes en 1re intention : salé 0,9 %, Ringer","SSH 7,5 % : petits volumes (hypovolémie, HTIC)","Colloïdes : albumine, gélatines","⚠ HEA très restreints (CI : sepsis, brûlé, insuffisance rénale, réanimation) ; leur usage a encore été limité depuis 2019 : suivre le protocole local"]]],"p. 197",["sepsis"]),
P("perf","vvc","Voies veineuses centrales","Sous-clavière et fémorale",[["Sous-clavière",["Trendelenburg, un travers de doigt sous la clavicule, union tiers interne-tiers moyen","Aiguille vers le haut et l'arrière en aspirant ; radio de contrôle (pneumothorax)"]],["Fémorale (Seldinger)",["2 cm sous l'arcade crurale, 1 cm en dedans de l'artère","Guide, dilatateur, cathéter, test de reflux, fixation"]]],"p. 198-199",["vvp"]),
P("perf","debits","Débits de perfusion","Cathéters et gouttes",[["Repères",["Débit selon le cathéter : 14 G ≈ 20 l/h ; 16 G ≈ 12 l/h ; 18 G ≈ 6 l/h ; 20 G ≈ 3 l/h","1 ml = 20 gouttes (sang : 15 gouttes)","Gouttes/min = débit en ml/h ÷ 3","500 ml en 1 h ≈ 166 gouttes/min ; 1 l en 24 h ≈ 14 gouttes/min"]]],"p. 200",["calculs"]),
P("perf","choc-hemo","Choc hémorragique","Objectifs hémodynamiques et coagulation",[
 ["Objectifs",["Sans TC : PAS 80-90, PAM 60-65","TC grave : PAS 110-120, PAM ≥ 90"]],
 ["Remplissage",["Salé 20 ml/kg (max 1 à 1,5 l) puis SSH 250 ml si échec ; noradrénaline précoce","V2 : plus d'HEA (suspendus en France depuis 2022)"]],
 ["Transfusion",["Risque vital : 2 à 4 CGR en moins de 30 min ; Hb cible 7-9 g/dl","Plasma/CGR entre 1/2 et 1/1 ; plaquettes > 50 G/l","Fibrinogène si ≤ 1,5 g/l ; calcium ; acide tranexamique ; PPSB si AVK ou AOD"]],
 ["Lutte contre l'hypothermie",["Réchauffer patient et solutés"]]],"p. 201",["chochemo"]),
P("perf","transfusion","Transfusion en SMUR","Organisation et contrôle ultime",[
 ["Organisation",["Packs de produits sanguins commandés par la régulation (CGR O− puis CGR + plasma, puis fibrinogène)","Prélèvement prétransfusionnel avant la 1re poche","Traçabilité de chaque poche, horodatage"]],
 ["Contrôle ultime au lit (CUPT)",["Test sur carte avec sérums anti-A et anti-B, sang du patient et de la poche","En urgence vitale, la poche doit être O"]]],"p. 202-204",["anemie"]),
/* ===== Divers ===== */
P("div","aggir","Grille AGGIR","Autonomie de la personne âgée",[["GIR",["GIR 1 : confiné au lit, fonctions mentales gravement altérées","GIR 2 à 4 : aide pour une partie des actes de la vie courante","GIR 5-6 : autonomie relative ou complète","GIR 1 à 4 : droit à l'APA"]]],"p. 205",["chute"]),
P("div","pancreatite","Pancréatite aiguë","Score de Ranson",[["Diagnostic",["Douleur épigastrique transfixiante, lipase ≥ 3 × normale","TDM plus contributive à 48-72 h"]],["Ranson",["À l'admission : âge > 55, glycémie > 2 g/l, GB > 16 000, LDH > 350, ASAT > 250","À 48 h : baisse Ht > 10 %, urée, calcémie < 2 mmol/l, PaO2 < 60, déficit en bases, séquestration > 6 l","> 3 : TDM en urgence, réanimation ou soins continus"]],["Traitement",["Antalgie selon l'EVA, O2, remplissage, à jeun 24 h (SNG si vomissements)"]]],"p. 206",["pancreatite"]),
P("div","colique","Colique néphrétique","",[["Traitement antalgique",["EVA < 4 : paracétamol ; > 4 : AINS ; échec ou CI : morphine titrée"]],["Simple",["Scanner non injecté, normo-hydratation, AINS 7 jours, consultation urologique"]],["Compliquée",["Fièvre, anurie, hyperalgie, rein unique, grossesse : scanner et avis urologique en urgence, ECBU"]]],"p. 207",["colique"]),
P("div","positions","Positions d'attente","",[["Selon la détresse",["Inconscient qui respire : PLS","3e trimestre de grossesse : décubitus latéral gauche","Détresse respiratoire ou cardiaque : demi-assis","Détresse circulatoire : jambes surélevées (Trendelenburg)","Traumatisé : axe tête-cou-tronc"]]],"p. 208",["constantes"]),
P("div","abcde","Méthode ABCDE","Évaluation initiale",[["Étapes",["A : liberté des voies aériennes, protection du rachis","B : FR, travail respiratoire, ventilation, SpO2","C : FC, PA, pouls, perfusion cutanée, jugulaires, contrôle des saignements","D : Glasgow, déficit, pupilles","E : déshabiller pour examiner, puis couvrir"]]],"p. 209",["polytrauma","constantes"])
);
