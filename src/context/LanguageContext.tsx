"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  translations,
  type Language,
  type Translation,
} from "@/data/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: Translation;
  isLoaded: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>("en");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved language
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem("hilink-language");

      if (savedLanguage === "en" || savedLanguage === "de") {
        setLanguageState(savedLanguage);
      }
    } catch (error) {
      console.error("Could not load saved language:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save language and update HTML lang attribute
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem("hilink-language", language);
    } catch (error) {
      console.error("Could not save language:", error);
    }

    document.documentElement.lang = language;
  }, [language, isLoaded]);

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
  };

  const toggleLanguage = () => {
    setLanguageState((currentLanguage) =>
      currentLanguage === "en" ? "de" : "en",
    );
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    toggleLanguage,
    t: translations[language],
    isLoaded,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}
