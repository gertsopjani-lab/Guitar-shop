import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import "./Footer.css";

export default function Footer() {
  const { language, switchLanguage } = useLanguage();

  return (
    <footer>
      <button onClick={() => switchLanguage("en")} disabled={language === "en"}>EN</button>
      <button onClick={() => switchLanguage("mk")} disabled={language === "mk"}>MK</button>
      <button onClick={() => switchLanguage("al")} disabled={language === "al"}>AL</button>
    </footer>
  );
}
