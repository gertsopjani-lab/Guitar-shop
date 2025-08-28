import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import './Header.css';

export default function Header() {
  const { t, switchLanguage, language } = useLanguage();

  return (
    <header className="header">
      <nav>
        <Link to="/">{t.brands}</Link>
        <Link to="/models">{t.models}</Link>
      </nav>

      <div className="lang-switcher">
        <button
          className={language === 'en' ? 'active' : ''}
          onClick={() => switchLanguage('en')}
        >
          EN
        </button>
        <button
          className={language === 'mk' ? 'active' : ''}
          onClick={() => switchLanguage('mk')}
        >
          MK
        </button>
        <button
          className={language === 'sq' ? 'active' : ''}
          onClick={() => switchLanguage('sq')}
        >
          SQ
        </button>
      </div>
    </header>
  );
}
