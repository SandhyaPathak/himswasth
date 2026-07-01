import Theme from './Theme';
import mountainAnimation from '../assets/animations/mountain.json';
import climbbAnimation from '../assets/animations/climbb.json';
import healthAnimation from '../assets/animations/health.json';

export const onboardingData = [
  {
    id: 1,
    animation: mountainAnimation,
    title: 'Discover Your Altitude Readiness',
    textColor: Theme.COLORS.GREENTEXTONB,
    backgroundColor: Theme.COLORS.PINKBGOBG,
    desc: "Welcome to HimSWASTH, your trusted companion for assessing your readiness to ascend to high altitudes. Whether you're a trekker, traveler, or sports enthusiast, we've got you covered. Let's ensure a safe and enjoyable journey together!",
  },
  // {
  //   id: 2,
  //   animation: climbbAnimation,
  //   title: 'Personalized AMS Assessment',
  //   textColor: Theme.COLORS.BLUEONBTEXT,
  //   backgroundColor: Theme.COLORS.LIGHTBLUEBGONB,
  //   desc: "Our assessment process helps you understand your risk of Acute Mountain Sickness (AMS) at high altitudes. Answer a few questions about your health, experience, and travel plans. We'll calculate your AMS risk score and provide tailored recommendations.",
  // },
  {
    id: 2,
    animation: healthAnimation,
    title: 'Stay Informed, Stay Safe',
    textColor: Theme.COLORS.WHITE,
    backgroundColor: Theme.COLORS.REDBGONB,
    desc: 'Disclaimer: This content including advice provides generic information only. It is in no way a substitute for qualified medical opinion. Always consult a specialist or your own doctor for more information.',
  },
];
