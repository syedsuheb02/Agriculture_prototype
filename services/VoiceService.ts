import * as Speech from 'expo-speech';

export class VoiceService {
  private static isListening = false;

  static async startListening(): Promise<string | null> {
    try {
      // Note: In a real app, you would use expo-speech-recognition or react-native-voice
      // For now, we'll simulate voice recognition
      this.isListening = true;
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate voice recognition result
      const simulatedResults = [
        'Show me weather information',
        'What crops should I plant',
        'Check market prices for rice',
        'Scan my crop for diseases',
        'मौसम की जानकारी दिखाएं',
        'कौन सी फसल लगानी चाहिए'
      ];
      
      const randomResult = simulatedResults[Math.floor(Math.random() * simulatedResults.length)];
      this.isListening = false;
      
      return randomResult;
    } catch (error) {
      console.error('Voice recognition error:', error);
      this.isListening = false;
      throw error;
    }
  }

  static stopListening(): void {
    this.isListening = false;
  }

  static speak(text: string, language: string = 'en'): void {
    try {
      const options = {
        language: language === 'hi' ? 'hi-IN' : 'en-US',
        pitch: 1.0,
        rate: 0.8,
      };
      
      Speech.speak(text, options);
    } catch (error) {
      console.error('Text-to-speech error:', error);
    }
  }

  static stop(): void {
    Speech.stop();
  }

  static async getAvailableLanguages(): Promise<string[]> {
    try {
      // Return supported languages for speech
      return ['en-US', 'hi-IN', 'kn-IN', 'ta-IN'];
    } catch (error) {
      console.error('Error getting available languages:', error);
      return ['en-US'];
    }
  }

  static isSpeaking(): boolean {
    return Speech.isSpeakingAsync() as unknown as boolean;
  }
}