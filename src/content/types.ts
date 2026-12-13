export type Locale = 'en' | 'ru'
export type Localized<T> = Record<Locale, T>

export interface ProfileText {
  firstName: string
  lastName: string
  role: string
  description: string
  intro: string
  thesis: string
  bio: string
  focus: { title: string; text: string }[]
  contactText: string
  imageAlt: string
  drawingAlt: string
}

export interface Profile extends Localized<ProfileText> {
  handle: string
  contact: {
    label: string
    url: string
    email: string
    telegram: string
  }
  image: string
  imageOutline: string
}

interface ProjectText {
  category: string
  question: string
  role: string
  solution: string
  result: string
}

interface Screenshot {
  file: string
  width: number
  height: number
  alt: Localized<string>
}

interface CodeStep extends Localized<string> {
  symbol: string
}

type Proof =
  | { kind: 'screenshots'; caption: Localized<string>; images: [Screenshot, ...Screenshot[]] }
  | { kind: 'code'; caption: Localized<string>; source: string; trace: [CodeStep, ...CodeStep[]] }

export interface Project extends Localized<ProjectText> {
  name: string
  repository?: { url: string; label: Localized<string> }
  site?: string
  install?: string
  proof?: Proof
}

export interface SkillGroup extends Localized<string> {
  items: string[]
}

export interface UiLabels {
  name: string
  language: string
  skip: string
  top: string
  navigation: string
  approach: string
  projects: string
  cta: string
  view: string
  volume: string
  section: string
  selected: string
  role: string
  solution: string
  result: string
  focus: string
  skills: string
  contact: string
  install: string
  sourceFile: string
  back: string
  visit: string
}

export interface Content {
  profile: Profile
  projects: Project[]
  skills: SkillGroup[]
  ui: Localized<UiLabels>
}
