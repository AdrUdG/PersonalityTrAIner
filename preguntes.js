// Configuració de PersonalityTrAIner. Les preguntes són a la carpeta temes/ (un fitxer per tema).
window.CONFIG = {
  nom: "PersonalityTrAIner",
  assignatura: "Psicologia de la Personalitat",
  universitat: "Universitat de Girona",
  anyInici: 2026,
  sessions: [
    { num: 2,  data: "23/09", temes: ["1.1", "1.2", "1.3"] },
    { num: 4,  data: "07/10", temes: ["1.4"] },
    { num: 6,  data: "21/10", temes: ["1.5"] },
    { num: 8,  data: "04/11", temes: ["1.6"] },
    { num: 11, data: "25/11", temes: ["1.7", "1.8"] },
    { num: 13, data: "09/12", titol: "Laboratori · simulacre d'examen", simulacre: 20 },
    { num: 15, data: "03/02", temes: ["1.9"] },
    { num: 17, data: "17/02", temes: ["1.10"] },
    { num: 19, data: "03/03", temes: ["1.11"] },
    { num: 21, data: "17/03", temes: ["1.12"] },
    { num: 23, data: "07/04", temes: ["1.13"] }
  ],
  // Diapositives de cada tema (fitxers PDF a la carpeta materials/). "#page=N" obre el PDF directament a la pàgina N.
  // Si el fitxer encara no hi és, el botó «material» no apareix.
  materials: {
    "1.1": "materials/Temes_1.1-1.3.pdf#page=4",
    "1.2": "materials/Temes_1.1-1.3.pdf#page=16",
    "1.3": "materials/Temes_1.1-1.3.pdf#page=23",
    "1.4": "materials/Tema_1.4.pdf",
    "1.5": "materials/Tema_1.5.pdf",
    "1.6": "materials/Tema_1.6.pdf",
    "1.7": "materials/Temes_1.7-1.8.pdf#page=5",
    "1.8": "materials/Temes_1.7-1.8.pdf#page=26"
  },
  instruccionsTutor: "Fes servir exemples de la vida quotidiana d'estudiants universitaris quan calgui. Quan sigui pertinent, recorda la diferència entre teoria, constructe i instrument d'avaluació."
};
