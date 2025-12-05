import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      appTitle: 'LMS Platform',
      welcome: 'Welcome back, {{name}}!',
      getStarted: 'Get Started',
      browseCourses: 'Browse Courses',
      dashboard: 'Dashboard',
      messages: 'Messages',
      calendar: 'Calendar',
      profile: 'Profile',
      payments: 'Payments',
      enrollNow: 'Enroll Now',
      learnMore: 'Learn More',
      landingHeadline: 'Learn Smarter, Achieve More',
      landingSub: 'A modern LMS with immersive dashboards, rich analytics, and engaging experiences for students, teachers, and admins.',
      studentSuccess: 'Student Success',
      teacherTools: 'Teacher Tools',
      adminInsights: 'Admin Insights',
    },
  },
  fr: {
    translation: {
      appTitle: 'Plateforme LMS',
      welcome: 'Bon retour, {{name}} !',
      getStarted: 'Commencer',
      browseCourses: 'Parcourir les cours',
      dashboard: 'Tableau de bord',
      messages: 'Messages',
      calendar: 'Calendrier',
      profile: 'Profil',
      payments: 'Paiements',
      enrollNow: 'S’inscrire',
      learnMore: 'En savoir plus',
      landingHeadline: 'Apprenez plus intelligemment, réussissez davantage',
      landingSub: 'Un LMS moderne avec des tableaux de bord immersifs, des analyses riches, et des expériences engageantes pour étudiants, enseignants et administrateurs.',
      studentSuccess: 'Réussite des étudiants',
      teacherTools: 'Outils pour enseignants',
      adminInsights: 'Analyses pour administrateurs',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('lng') || 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;