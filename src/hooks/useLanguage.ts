import { createContext, useContext } from 'react'

export type Lang = 'en' | 'de'

export interface LanguageContextType {
  lang: Lang
  setLang: (l: Lang) => void
}

export const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
})

export const useLanguage = () => useContext(LanguageContext)
