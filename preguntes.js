// Configuració de PersonalityTrAIner. Les preguntes i els PDF són al servidor (full de Google), només per a usuaris autoritzats.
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
  // Adreça del servidor d'accés (Google Apps Script). Les preguntes i les diapositives només les rep qui està autoritzat.
  servidor: "https://script.google.com/macros/s/AKfycbxcbrUABrJBC2MWlfIaGD6fCnnfFnA5VZ608tVKH-6fzw31kU10Wi5XPQxyqOzcgXGg/exec",
  instruccionsTutor: "Fes servir exemples de la vida quotidiana d'estudiants universitaris quan calgui. Quan sigui pertinent, recorda la diferència entre teoria, constructe i instrument d'avaluació."
};
