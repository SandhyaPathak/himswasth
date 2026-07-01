import Tts from 'react-native-tts';

export const speakText = text => {
  if (text) {
    // You can configure the default language, rate, and pitch here if needed
    Tts.setDefaultLanguage('en-US');
    Tts.setDefaultRate(0.4);
    Tts.setDefaultPitch(1.0);

    // Use the TTS engine to speak the text
    Tts.speak(text);
  } else {
    console.warn('No text provided for TTS');
  }
};

// Optional: Stop speaking utility function if needed
export const stopSpeaking = () => {
  Tts.stop();
};
