import { createContext, useContext } from 'react';

// Taal van de AI-workshopvideo. Scènes lezen die met useL(); standaard Nederlands.
export type Lang = 'nl' | 'en';
export const LangContext = createContext<Lang>('nl');

/** Geeft L(nl, en) terug: de tekst in de taal van de video. */
export const useL = () => {
  const lang = useContext(LangContext);
  return <T,>(nl: T, en: T): T => (lang === 'en' ? en : nl);
};
