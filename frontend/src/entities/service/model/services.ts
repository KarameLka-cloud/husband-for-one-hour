import type { Service } from "./types";

export const SERVICES: readonly Service[] = [
  {
    id: "plumbing",
    icon: "🚿",
    title: "Сантехника",
    description: "Краны, смесители, засоры, унитазы и раковины.",
  },
  {
    id: "electrics",
    icon: "⚡",
    title: "Электрика",
    description: "Розетки, автоматы, люстры, поиск неисправностей.",
  },
  {
    id: "doors",
    icon: "🚪",
    title: "Двери и замки",
    description: "Врезка, замена, регулировка, доводчики.",
  },
  {
    id: "handyman",
    icon: "🪚",
    title: "Мелкий ремонт",
    description: "Полки, карнизы, сборка мебели, фурнитура.",
  },
  {
    id: "finishing",
    icon: "🎨",
    title: "Отделка",
    description: "Покраска, шпаклёвка, плитка, малярные работы.",
  },
  {
    id: "appliances",
    icon: "📺",
    title: "Техника",
    description: "ТВ, бойлеры, кондиционеры, бытовая техника.",
  },
];
