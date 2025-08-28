// src/context/LanguageContext.jsx
import { createContext, useContext, useState } from "react";

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const switchLanguage = (lang) => setLanguage(lang);

  const translations = {
    en: {
      brands: "Brands",
      loading: "Loading...",
      models: "Models",
      specs: "Specs",
      musicians: "Musicians",
      price: "Price",
      description: "Description",
    },
    mk: {
      brands: "Брендови",
      loading: "Вчитување...",
      models: "Модели",
      specs: "Спецификации",
      musicians: "Музичари",
      price: "Цена",
      description: "Опис",
    },
    al: {
      brands: "Markat",
      loading: "Duke u ngarkuar...",
      models: "Modelet",
      specs: "Specifikime",
      musicians: "Muzikantët",
      price: "Çmimi",
      description: "Përshkrimi",
    },
  };

  // fallback in case something is missing
  const t = translations[language] || translations["en"];

  return (
    <LanguageContext.Provider value={{ language, switchLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
