import type { Lang } from "./i18n";

export type Category = "coffee" | "combos" | "savory" | "sweets";

export interface MenuItem {
  id: string;
  cat: Category;
  price: number;
  name: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export const CATEGORIES: Category[] = ["coffee", "combos", "savory", "sweets"];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "esp",
    cat: "coffee",
    price: 6.5,
    name: { pt: "Espresso Plantão", en: "On-Call Espresso", es: "Espresso de Guardia" },
    desc: {
      pt: "Dose curta e forte pra abrir o olho antes do plantão.",
      en: "A short, strong shot to snap you awake before rounds.",
      es: "Un shot corto y fuerte para despertar antes de la guardia.",
    },
  },
  {
    id: "cap",
    cat: "coffee",
    price: 9.9,
    name: { pt: "Cappuccino Anatomia", en: "Anatomy Cappuccino", es: "Capuchino de Anatomía" },
    desc: {
      pt: "Cremoso, com canela, pra aguentar a aula de anatomia até o fim.",
      en: "Creamy, cinnamon-dusted, built to survive a full anatomy lecture.",
      es: "Cremoso, con canela, para aguantar toda la clase de anatomía.",
    },
  },
  {
    id: "lat",
    cat: "coffee",
    price: 11.5,
    name: { pt: "Latte Turbo", en: "Turbo Latte", es: "Latte Turbo" },
    desc: {
      pt: "Dose dupla de café com leite, pra revisão que não pode esperar.",
      en: "Double-shot latte for the review session that can't wait.",
      es: "Doble shot con leche, para el repaso que no puede esperar.",
    },
  },
  {
    id: "cha",
    cat: "coffee",
    price: 7.0,
    name: { pt: "Chá do Interno", en: "Intern's Tea", es: "Té del Interno" },
    desc: {
      pt: "Blend quente pra pausa entre um caso clínico e outro.",
      en: "A warm blend for the break between clinical cases.",
      es: "Una infusión cálida para la pausa entre un caso clínico y otro.",
    },
  },
  {
    id: "c12",
    cat: "combos",
    price: 24.9,
    name: { pt: "Combo Plantão 12h", en: "12-Hour Shift Combo", es: "Combo Guardia 12h" },
    desc: {
      pt: "Café + misto quente + suco. Energia pro plantão inteiro.",
      en: "Coffee + grilled cheese + juice. Fuel for the whole shift.",
      es: "Café + sándwich caliente + jugo. Energía para toda la guardia.",
    },
  },
  {
    id: "cpf",
    cat: "combos",
    price: 19.9,
    name: { pt: "Combo Prova Final", en: "Final Exam Combo", es: "Combo Examen Final" },
    desc: {
      pt: "Espresso duplo + cookie cup. Reforço de última hora.",
      en: "Double espresso + cookie cup. Last-minute reinforcement.",
      es: "Doble espresso + cookie cup. Refuerzo de última hora.",
    },
  },
  {
    id: "can",
    cat: "combos",
    price: 17.5,
    name: { pt: "Combo Anatomia", en: "Anatomy Combo", es: "Combo Anatomía" },
    desc: {
      pt: "Cappuccino + salgado assado. Clássico entre aulas.",
      en: "Cappuccino + baked savory. A classic between classes.",
      es: "Capuchino + bocadillo horneado. Un clásico entre clases.",
    },
  },
  {
    id: "bur",
    cat: "savory",
    price: 18.9,
    name: { pt: "Hambúrguer do Dia", en: "Burger of the Day", es: "Hamburguesa del Día" },
    desc: {
      pt: "Pão brioche, blend da casa e queijo. Pediu, levou.",
      en: "Brioche bun, house blend patty and cheese. Ask and you shall receive.",
      es: "Pan brioche, carne de la casa y queso. Lo pediste, lo tienes.",
    },
  },
  {
    id: "mis",
    cat: "savory",
    price: 13.0,
    name: { pt: "Misto Quente Clínico", en: "Clinical Grilled Cheese", es: "Mixto Caliente Clínico" },
    desc: {
      pt: "Presunto e queijo na chapa, do jeito que acalma qualquer crise.",
      en: "Ham and cheese pressed hot — calms any crisis.",
      es: "Jamón y queso a la plancha, calma cualquier crisis.",
    },
  },
  {
    id: "sal",
    cat: "savory",
    price: 8.5,
    name: { pt: "Salgado Assado do Dia", en: "Baked Savory of the Day", es: "Bocadillo Horneado del Día" },
    desc: {
      pt: "Coxinha, esfirra ou enroladinho — pergunte no balcão.",
      en: "Coxinha, esfirra or roll-up — ask at the counter.",
      es: "Coxinha, esfirra o enrollado — pregunta en el mostrador.",
    },
  },
  {
    id: "cook",
    cat: "sweets",
    price: 15.9,
    name: { pt: "Cookie Cup + Cappuccino", en: "Cookie Cup + Cappuccino", es: "Cookie Cup + Capuchino" },
    desc: {
      pt: "Cookie quentinho em formato de xícara, com recheio de café.",
      en: "A warm cookie shaped like a cup, filled with coffee cream.",
      es: "Galleta tibia en forma de taza, rellena de crema de café.",
    },
  },
  {
    id: "oat",
    cat: "sweets",
    price: 12.0,
    name: { pt: "Overnight Oats", en: "Overnight Oats", es: "Overnight Oats" },
    desc: {
      pt: "Aveia de véspera com frutas — o café da manhã de quem dormiu 4h.",
      en: "Oats prepped the night before, with fruit — breakfast for the 4-hours-of-sleep crowd.",
      es: "Avena preparada la noche anterior, con fruta — el desayuno de quien durmió 4 horas.",
    },
  },
  {
    id: "bolo",
    cat: "sweets",
    price: 9.5,
    name: { pt: "Bolo do Dia", en: "Cake of the Day", es: "Torta del Día" },
    desc: {
      pt: "Fatia generosa, sabor muda todo dia. Pergunte qual é o de hoje.",
      en: "A generous slice, flavor changes daily. Ask what's on today.",
      es: "Porción generosa, el sabor cambia cada día. Pregunta cuál es el de hoy.",
    },
  },
];

export function findItem(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((i) => i.id === id);
}
