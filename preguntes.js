// =====================================================================
//  BANC DE PREGUNTES — Psicologia de la Personalitat (UdG)
//  Aquest és l'únic fitxer que cal editar per afegir o canviar preguntes.
// =====================================================================

window.CONFIG = {
  nom: "PersonalityTrAIner",
  assignatura: "Psicologia de la Personalitat",
  universitat: "Universitat de Girona",
  // Instruccions addicionals per al tutor IA (opcional). Ho llegeix a cada conversa.
  instruccionsTutor: "Fes servir exemples de la vida quotidiana d'estudiants universitaris quan calgui. Quan sigui pertinent, recorda la diferència entre teoria, constructe i instrument d'avaluació."
};

// Cada pregunta:
//   id        identificador únic (text o número)
//   tema      nom del tema (serveix per filtrar)
//   tipus     "test" o "oberta"
//   enunciat  text de la pregunta
//   opcions   (només tipus test) llista de respostes possibles
//   correcta  (només tipus test) posició de la resposta correcta, començant per 0
//   resposta  resposta model o explicació (l'alumne la pot veure quan vulgui; el tutor la fa servir per guiar)
//   pistes    (opcional) conceptes clau o errors típics que el tutor hauria de tenir en compte; l'alumne no els veu

window.PREGUNTES = [
  // ---------- EXEMPLES: substituïu-los pel vostre banc ----------
  {
    id: 1,
    tema: "Model dels Cinc Grans",
    tipus: "test",
    enunciat: "Una persona que tendeix a experimentar ansietat, irritabilitat i inestabilitat emocional puntuaria alt en quin factor del model dels Cinc Grans?",
    opcions: ["Extraversió", "Neuroticisme", "Responsabilitat", "Obertura a l'experiència"],
    correcta: 1,
    resposta: "Neuroticisme (o, en el pol oposat, estabilitat emocional). Agrupa la tendència a experimentar afecte negatiu: ansietat, hostilitat, depressió, vulnerabilitat a l'estrès.",
    pistes: "Error típic: confondre introversió amb neuroticisme. Són dimensions independents."
  },
  {
    id: 2,
    tema: "Teoria d'Eysenck",
    tipus: "test",
    enunciat: "Segons Eysenck, la base biològica de l'extraversió-introversió es troba principalment en:",
    opcions: [
      "El sistema límbic i el llindar d'activació emocional",
      "El sistema d'activació reticular ascendent (SARA) i el nivell d'activació cortical",
      "Els nivells de serotonina",
      "La mida de l'amígdala"
    ],
    correcta: 1,
    resposta: "El SARA: els introvertits tindrien un nivell d'activació cortical basal més alt i, per tant, buscarien menys estimulació; els extravertits, més baix, i en buscarien més.",
    pistes: "El sistema límbic s'associa al neuroticisme, no a l'extraversió. Fer que l'alumne relacioni nivell d'activació i cerca d'estimulació."
  },
  {
    id: 3,
    tema: "Perspectiva humanista",
    tipus: "oberta",
    enunciat: "Explica què entén Carl Rogers per «congruència» i per què és important per al desenvolupament de la persona.",
    resposta: "La congruència és el grau de coincidència entre el jo (autoconcepte) i l'experiència real de l'organisme. Quan hi ha incongruència, la persona percep amenaça i activa defenses (distorsió, negació). Les condicions de valor imposades pels altres afavoreixen la incongruència; la consideració positiva incondicional afavoreix la congruència i el funcionament ple.",
    pistes: "Conceptes clau: autoconcepte, experiència organísmica, condicions de valor, consideració positiva incondicional, persona plenament funcional."
  },
  {
    id: 4,
    tema: "Perspectiva sociocognitiva",
    tipus: "oberta",
    enunciat: "Què vol dir el determinisme recíproc de Bandura? Posa'n un exemple.",
    resposta: "La conducta, els factors personals (cognicions, expectatives, autoeficàcia) i l'ambient s'influeixen mútuament. Exemple: un estudiant amb alta autoeficàcia en matemàtiques s'apunta a una optativa difícil (persona → conducta), això el posa en un entorn exigent (conducta → ambient) que, si li va bé, reforça la seva autoeficàcia (ambient → persona).",
    pistes: "Assegurar que l'exemple té les tres direccions d'influència, no només ambient → conducta (això seria conductisme clàssic)."
  },
  {
    id: 5,
    tema: "Perspectiva psicodinàmica",
    tipus: "test",
    enunciat: "Una persona que sent hostilitat cap a un company però creu que és el company qui l'odia a ella està utilitzant el mecanisme de defensa de:",
    opcions: ["Desplaçament", "Formació reactiva", "Projecció", "Racionalització"],
    correcta: 2,
    resposta: "Projecció: s'atribueixen a una altra persona impulsos o sentiments propis que són inacceptables per al jo.",
    pistes: "Contrastar amb desplaçament (canvi d'objecte de l'impuls) i formació reactiva (expressar el contrari de l'impuls)."
  }
];
