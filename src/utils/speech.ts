/**
 * TTS (Text-to-Speech) Helper for Japanese Language Synthesis
 */
export function speak(text: string, onStart?: () => void, onEnd?: () => void) {
  if (!window.speechSynthesis) {
    alert("Speech is not supported in this browser.");
    return;
  }

  // Cancel any ongoing speech
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85; // Slightly slower for better comprehension
  utterance.pitch = 1;
  utterance.volume = 1;

  if (onStart) {
    utterance.onstart = onStart;
  }
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd; // Clear state on error too
  }

  speechSynthesis.speak(utterance);
}
