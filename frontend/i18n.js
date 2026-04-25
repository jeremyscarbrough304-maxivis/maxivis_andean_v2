import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "title": "mAxIvis Ecosystem V2",
      "gov": "Governance: King MAXIMUS & Queen mAxIvis",
      "dashboard": "EXECUTIVE DASHBOARD",
      "tev": "Total Ecosystem Value",
      "equity": "Immutable Equity Split",
      "trust": "mAxIvis Trust (50%)",
      "kairos": "Kairos (25%)",
      "maddie": "Maddie (25%)",
      "input_act": "Activity (e.g., '12V Microgrid Install')",
      "input_val": "Value (USD)",
      "btn_micro": "Log Microgrid",
      "btn_digital": "Log Digital/Voice",
      "sys_log": "System Log:"
    }
  },
  'es-VE': {
    translation: {
      "title": "Ecosistema mAxIvis V2",
      "gov": "Gobernanza: King MAXIMUS y Queen mAxIvis",
      "dashboard": "PANEL EJECUTIVO",
      "tev": "Valor Total del Ecosistema",
      "equity": "Distribución de Capital Inmutable",
      "trust": "Fideicomiso mAxIvis (50%)",
      "kairos": "Kairos (25%)",
      "maddie": "Maddie (25%)",
      "input_act": "Actividad (ej. 'Instalación Microred 12V')",
      "input_val": "Valor (USD)",
      "btn_micro": "Reg. Microred",
      "btn_digital": "Reg. Digital/Voz",
      "sys_log": "Registro del Sistema:"
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'es-VE', // Default to Venezuelan Spanish
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;
