/* Schémas (algorithmes) du Guide SMUR version 2, redessinés pour Soignote.
   Format : liste d'étapes. "texte" = étape ; {q:"…"} = question ; {a:"…"} = alerte ; {o:"…"} = issue ;
   {b:[["Étiquette", étapes…], …]} = embranchement en colonnes. */
const SMUR_FLOWS={
"smur-acr":{t:"Arrêt cardiaque (ERC 2025)",n:[
 "Inconscient, ne respire pas normalement → alerte, défibrillateur",
 "RCP 30 : 2 · 100-120/min · 5-6 cm · relais toutes les 2 min",
 {q:"Analyse du rythme"},
 {b:[["Choquable : FV / TV sans pouls","Choc (biphasique 150-200 J)","RCP 2 min puis analyse","Après le 3e choc : adrénaline 1 mg + amiodarone 300 mg","Adrénaline toutes les 3-5 min ; amiodarone 150 mg après le 5e choc"],
     ["Non choquable : asystolie / AESP","RCP 2 min","Adrénaline 1 mg dès que possible","Puis toutes les 3-5 min","Analyse toutes les 2 min"]]},
 "Pendant la RCP : voie IV ou IO, intubation ou dispositif supraglottique, capnographie, massage continu une fois intubé",
 {a:"Chercher et traiter 4 H et 4 T : hypoxie, hypovolémie, hypo/hyperkaliémie, hypothermie · thrombose coronaire ou pulmonaire, pneumothorax suffocant, tamponnade, toxiques"},
 {o:"Reprise d'activité : ABCDE, SpO2 94-98 %, PAM ≥ 65, ECG 12 dérivations, prévenir la fièvre 72 h"}]},
"smur-tachy":{t:"Tachycardie avec pouls",n:[
 "ABCDE, O2 si besoin, VVP, scope, ECG 12 dérivations",
 {q:"Signes de gravité ? choc, syncope, ischémie, insuffisance cardiaque"},
 {b:[["Oui : instable","Choc électrique synchronisé, jusqu'à 3 essais, sous sédation","Échec : amiodarone 300 mg en 10-20 min puis nouveau choc"],
     ["Non : stable",{q:"QRS fins ou larges ? réguliers ?"},
      {b:[["QRS fins réguliers","Manœuvres vagales (Valsalva modifié)","Adénosine 6 → 12 → 18 mg"],["QRS fins irréguliers (FA)","Bêtabloquant ou amiodarone","Anticoagulation selon CHA2DS2-VASc"],["QRS larges","TV : amiodarone 300 mg en 20 min","Torsades : magnésium 2 g en 10 min"]]}]]}]},
"smur-brady":{t:"Bradycardie avec pouls",n:[
 "ABCDE, O2 si besoin, VVP, scope, ECG ; traiter la cause (hyperkaliémie, toxique…)",
 {q:"Signes de gravité ? choc, syncope, ischémie, insuffisance cardiaque"},
 {b:[["Oui","Atropine 0,5 mg IV, à répéter (max 3 mg)",{q:"Efficace ?"},{b:[["Non","Isoprénaline ou adrénaline IVSE","Entraînement électrosystolique externe","Avis cardiologue"],["Oui",{o:"Surveillance scope"}]]}],
     ["Non",{q:"Risque d'asystolie ? asystolie récente, Mobitz II, BAV 3 à QRS larges, pause > 3 s"},{b:[["Oui","Préparer l'entraînement, avis cardiologue"],["Non",{o:"Surveiller"}]]}]]}]},
"smur-eme":{t:"État de mal épileptique",n:[
 "PLS, protection, O2, glycémie capillaire, chronométrer",
 {q:"Crise > 5 min"},
 "Benzodiazépine : clonazépam 1 mg IV (ou diazépam 10 mg, midazolam IM/intranasal sans voie)",
 {q:"Persistance à 5 min"},"2e benzodiazépine",
 {q:"Persistance à 10-20 min"},
 "Antiépileptique de 2e ligne : fosphénytoïne, valproate, lévétiracétam ou phénobarbital (voir outil État de mal)",
 {q:"Persistance à 30 min"},
 {a:"État de mal réfractaire : intubation et anesthésie (thiopental, propofol ou midazolam), réanimation"}]},
"smur-intubation":{t:"Intubation en séquence rapide",n:[
 "Préparer : monitorage, aspiration, matériel d'intubation difficile, éphédrine prête",
 "Préoxygéner 3 min (FiO2 100 %, VNI si besoin)",
 {b:[["Hypnotique","Étomidate 0,3-0,5 mg/kg","ou kétamine 2-3 mg/kg (choc, asthme)"],["Curare","Suxaméthonium 1 mg/kg","ou rocuronium 1,2 mg/kg (antidote sugammadex)"]]},
 "Laryngoscopie, Sellick si besoin, intubation",
 "Vérifier : capnographie (courbe), auscultation, gonfler le ballonnet, fixer",
 {a:"Collapsus de reventilation : éphédrine, remplissage prudent"},
 {o:"Sédation d'entretien : midazolam + fentanyl ou sufentanil"}]},
"smur-id":{t:"Intubation difficile",n:[
 "Monitorage, préoxygénation, position de Jackson amendée",
 {q:"Critères d'intubation difficile ? (Mallampati > 2, MACOCHA > 3…)"},
 {b:[["Non","ISR, 2 laryngoscopies directes ± mandrin d'Eschmann"],["Oui","ISR (kétamine) ou maintien de la ventilation spontanée","2 laryngoscopies ± Eschmann"]]},
 {q:"Échec"},"Vidéolaryngoscope ou masque laryngé (Fastrach)",
 {q:"Ventilation au masque efficace ?"},
 {b:[["Oui",{o:"Appel à l'aide, fibroscopie, réveil possible"}],["Non",{a:"Abord trachéal : cricothyrotomie"}]]}]},
"smur-sca-strat":{t:"SCA ST+ : reperfusion",n:[
 "ECG qualifiant (< 10 min) : sus-décalage ST ou BBG nouveau",
 "Aspirine 250 mg IV + anticoagulant (énoxaparine ou HNF) ; morphine titrée ; O2 si SpO2 < 94 %",
 {q:"Délai ECG → ballon < 120 min ?"},
 {b:[["Oui","Angioplastie primaire","P2Y12 (prasugrel, ticagrélor) selon protocole local","Transfert direct en salle de coronarographie"],
     ["Non, et pas de contre-indication","Thrombolyse < 10 min : ténectéplase (dose ml = poids ÷ 10)","Clopidogrel 300 mg (75 mg après 75 ans)","Transfert vers un centre d'angioplastie",{q:"Échec à 60-90 min ?"},"Angioplastie de sauvetage"]]}]},
"smur-sepsis":{t:"Choc septique (SSC 2021)",n:[
 "Reconnaître : infection + PAM < 65, marbrures, lactates > 2",
 "Hémocultures (sans retarder), lactates, bilan",
 "Antibiotique probabiliste dans l'heure",
 "Cristalloïdes ≈ 30 ml/kg en 3 h, par bolus réévalués",
 {q:"PAM < 65 mmHg ?"},
 {b:[["Oui","Noradrénaline sans attendre la fin du remplissage","Objectif PAM ≥ 65, lactates en baisse"],["Non",{o:"Réévaluer, contrôler la source"}]]},
 {a:"Pas d'HEA · avis réanimateur"}]},
"smur-anaphylaxie":{t:"Anaphylaxie",n:[
 "Arrêter l'allergène, appeler à l'aide",
 "Adrénaline IM 0,01 mg/kg (max 0,5 mg), cuisse ; répéter à 5 min si besoin",
 {b:[["Détresse circulatoire","Jambes surélevées, O2","Salé 20 ml/kg","Titration IV : bolus 50 µg puis IVSE 0,05-0,1 µg/kg/min"],
     ["Détresse respiratoire","Demi-assis, O2 haute concentration","Bronchospasme : aérosol β2","Œdème laryngé : aérosol d'adrénaline, anticiper l'intubation"]]},
 "Puis corticoïde et antihistaminique",
 {o:"Tryptase à 30 min et 2 h · surveillance 6 à 24 h · stylo d'adrénaline"}]},
"smur-aag":{t:"Asthme aigu grave",n:[
 "Demi-assis, O2 (SpO2 ≥ 95 %), DEP, scope",
 "Aérosol salbutamol 5 mg + ipratropium 0,5 mg, à répéter",
 "Corticoïde : méthylprednisolone 1-2 mg/kg",
 {q:"Amélioration ?"},
 {b:[["Oui",{o:"Aérosols à la demande, surveillance"}],["Non","Sulfate de magnésium 2 g en 20 min","Salbutamol IVSE",{a:"Épuisement, troubles de conscience, silence auscultatoire : ventilation"}]]}]},
"smur-ep":{t:"Embolie pulmonaire suspectée",n:[
 {q:"Choc ou hypotension ?"},
 {b:[["Oui","Échographie cardiaque au lit",{q:"Dysfonction du VD ?"},{b:[["Oui","Thrombolyse (altéplase 100 mg) ou embolectomie"],["Non","Chercher une autre cause"]]}],
     ["Non","Score de Wells",{q:"Probabilité"},{b:[["Faible ou intermédiaire","D-dimères","< 500 µg/l : EP exclue","> 500 : angioscanner"],["Forte","Angioscanner d'emblée"]]},{o:"EP confirmée : anticoagulation"}]]}]},
"smur-oap":{t:"OAP cardiogénique",n:[
 "Demi-assis, O2, scope, ECG (SCA ?), VVP",
 {q:"PAS ?"},
 {b:[["PAS > 110","VNI : CPAP ou VS-AI-PEP (PEP 5-8)","Dérivé nitré : isosorbide dinitrate bolus 3 mg/5 min","Furosémide 1 mg/kg IV"],["PAS < 110","Choc cardiogénique : dobutamine","Avis cardiologue, ventilation si besoin"]]},
 {a:"Pas d'amélioration ou épuisement : intubation"}]},
"smur-tc-leger":{t:"Traumatisme crânien léger : scanner ?",n:[
 {q:"Glasgow < 15 à 2 h, déficit, convulsion, > 1 vomissement, anticoagulant/antiagrégant, suspicion de fracture ?"},
 {b:[["Oui",{a:"Scanner en urgence"}],["Non",{q:"Haute cinétique, PC/amnésie après 65 ans, amnésie > 30 min ?"},{b:[["Oui","Scanner à la 6e heure"],["Non",{o:"Retour à domicile avec consignes si entourage adapté"}]]}]]}]},
"smur-sauv":{t:"Polytraumatisé : accueil",n:[
 "Trauma-leader, 2 VVP, radio thorax et bassin au lit, échographie FAST",
 {q:"Hémodynamique ?"},
 {b:[["Instable (niveau 3)",{q:"FAST positive ?"},{b:[["Oui",{a:"Bloc en urgence"}],["Non, bassin instable","Ceinture pelvienne, embolisation"]]}],
     ["Stable (niveau 2)","Body-scanner (TDM corps entier)","Selon le bilan : bloc, embolisation ou surveillance"]]},
 "Transfusion précoce, acide tranexamique < 3 h, lutte contre l'hypothermie"]},
"smur-damage":{t:"Damage control : MARCHE",n:[
 {a:"M · Hémorragie massive : garrot, pansement compressif"},
 "A · Voies aériennes",
 "R · Respiration : O2, exsufflation ou drainage",
 "C · Circulation : 2 VVP ou IO, hypotension permissive (PAS 90, 120 si TC), transfusion, acide tranexamique",
 "H · Tête et hypothermie : Glasgow, couvrir, réchauffer",
 {o:"E · Évacuation rapide vers un plateau chirurgical"}]},
"smur-malinas":{t:"Accouchement imminent ?",n:[
 "Score de Malinas : parité, durée du travail, durée et intervalle des contractions, perte des eaux",
 {q:"Envie de pousser ou col > 8 cm ?"},
 {b:[["Oui",{a:"Accouchement sur place : préparer, ne pas transporter"}],["Non",{q:"Malinas ?"},{b:[["< 5","Transport en ambulance, décubitus latéral gauche"],["≥ 5","SMUR ± sage-femme"]]}]]},
 {o:"Prématurité ≤ 37 SA, jumeaux, présentation anormale : SMUR et pédiatre"}]},
"smur-nn":{t:"Réanimation du nouveau-né",n:[
 "Sécher, couvrir (bonnet), stimuler · 30 s",
 {q:"Respire, crie, tonique ?"},
 {b:[["Oui",{o:"Peau à peau avec la mère"}],["Non","Voies aériennes en position neutre","5 insufflations de 2-3 s","Ventilation 30/min",{q:"FC < 60 après 30 s de ventilation efficace ?"},{b:[["Oui","Compressions 3 : 1 (90 + 30/min)","Adrénaline 0,01-0,03 mg/kg IV"],["Non","Poursuivre la ventilation, surveiller SpO2"]]}]]}]},
"smur-hyperglycemie":{t:"Hyperglycémie > 3 g/l : orientation",n:[
 "Glycémie capillaire et cétonémie",
 {b:[["Cétonémie ≥ 3 + acidose",{a:"Acidocétose : salé, potassium, insuline IVSE (protocole du service)"}],["Cétonémie 0,6 à 3","Insuline SC selon la cétonémie, contrôle à 2 h"],["Cétonémie < 0,6",{q:"Osmolarité > 320-350 ?"},{b:[["Oui","État hyperosmolaire : réhydratation lente"],["Non","Insuline IVSE classique"]]}]]}]},
"smur-meningite":{t:"Syndrome méningé fébrile",n:[
 {q:"Purpura extensif ?"},
 {b:[["Oui",{a:"Purpura fulminans : C3G immédiatement, avant tout examen"}],["Non",{q:"Troubles de conscience, signes focaux, crise ?"},{b:[["Oui","Hémocultures, dexaméthasone + C3G, puis TDM, PL après"],["Non","PL immédiate puis dexaméthasone + antibiotique selon l'examen direct"]]}]]},
 {o:"Délai d'antibiothérapie < 1 h"}]},
"smur-strategie":{t:"Stratégie antalgique",n:[
 "Évaluer : EN, EVA, échelle adaptée",
 {b:[["EN ≤ 3","Palier 1 : paracétamol ± AINS"],["EN 4-5","Palier 2 : tramadol + palier 1"],["EN ≥ 6","Morphine titrée ou kétamine + palier 1"]]},
 "Réévaluer toutes les 5 min sous morphine",
 {a:"Somnolence ou FR < 10 : stimuler, O2, naloxone"}]},
"smur-avk-hemo":{t:"Hémorragie sous AVK",n:[
 {q:"Hémorragie grave ou chirurgie urgente ?"},
 {b:[["Oui","PPSB 25 UI/kg (1 ml/kg) sans attendre l'INR","Vitamine K 10 mg","INR à 30 min : objectif ≤ 1,5"],["Non : surdosage isolé","INR 4-6 : sauter une prise","INR 6-10 : arrêt + vitamine K 1-2 mg PO","INR ≥ 10 : arrêt + vitamine K 5 mg PO"]]}]},
"smur-aod-hemo":{t:"Hémorragie grave sous AOD",n:[
 "Geste d'hémostase, dosage si disponible (sans retarder)",
 {q:"Molécule ?"},
 {b:[["Dabigatran","Idarucizumab (Praxbind) 5 g IV"],["Anti-Xa (rivaroxaban, apixaban)","PPSB 50 UI/kg ± demi-dose"]]},
 "Acide tranexamique 1 à 2 g IV · charbon si prise < 4 h"]},
"smur-choc-hemo":{t:"Choc hémorragique",n:[
 "Contrôler le saignement : compression, garrot, ceinture pelvienne",
 "Remplissage salé 20 ml/kg, puis noradrénaline précoce",
 {b:[["Sans TC","PAS 80-90, PAM 60-65"],["TC grave","PAS 110-120, PAM ≥ 90"]]},
 "Transfusion : CGR + plasma (1/1 à 1/2), plaquettes, fibrinogène si ≤ 1,5 g/l, calcium",
 "Acide tranexamique < 3 h",
 {a:"Lutter contre la triade létale : hypothermie, acidose, coagulopathie"}]},
"smur-iu":{t:"Cystite",n:[
 {q:"Facteur de risque de complication ? homme, grossesse, > 65 ans fragile, anomalie urologique, immunodépression"},
 {b:[["Non : cystite simple","Bandelette","Fosfomycine 3 g en dose unique","2e intention : pivmécillinam 5 j"],["Oui","ECBU","Antibiotique adapté à l'antibiogramme"]]},
 {a:"Fièvre ou douleur lombaire : pyélonéphrite"}]},
"smur-tc-grave":{t:"Traumatisme crânien grave",n:[
 "Glasgow ≤ 8 : intubation (ISR), axe tête-cou-tronc",
 "Prévenir les ACSOS : SpO2 ≥ 95 %, PAM ≥ 80-90, PaCO2 35-40 mmHg, glycémie, température",
 "Tête proclive 30°, salé isotonique (pas de glucosé)",
 {q:"Anisocorie ou signes d'engagement ?"},
 {b:[["Oui",{a:"Mannitol 20 % ou SSH 7,5 %, neurochirurgien"}],["Non","Scanner, avis neurochirurgical"]]}]}
};
