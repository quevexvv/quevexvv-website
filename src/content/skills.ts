import type { SkillGroup } from './types'

export const skills = [
  { ru: "Языки", en: "Languages", items: ["Python", "Java", "C", "TypeScript"] },
  { ru: "Интерфейсы", en: "Interfaces", items: ["Vue.js", "Electron", "Unity"] },
  { ru: "Сервер и данные", en: "Backend and data", items: ["FastAPI", "PostgreSQL", "Supabase"] },
  { ru: "Инструменты", en: "Tools", items: ["Linux", "Docker", "Git"] }
] satisfies SkillGroup[]
