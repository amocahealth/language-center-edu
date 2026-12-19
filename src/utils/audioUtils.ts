export class AudioRecorderService {
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private stream: MediaStream | null = null;

  async startRecording(): Promise<void> {
    this.audioChunks = [];
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Microphone access is not supported in this browser.");
    }

    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        sampleRate: 44100,
      },
    });

    // Pick best supported mimeType
    let mimeType = "audio/webm";
    if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) {
      mimeType = "audio/webm;codecs=opus";
    } else if (MediaRecorder.isTypeSupported("audio/mp4")) {
      mimeType = "audio/mp4";
    } else if (MediaRecorder.isTypeSupported("audio/ogg")) {
      mimeType = "audio/ogg";
    }

    this.mediaRecorder = new MediaRecorder(this.stream, { mimeType });
    this.mediaRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        this.audioChunks.push(event.data);
      }
    };

    this.mediaRecorder.start(250); // Slice every 250ms
  }

  stopRecording(): Promise<{ blob: Blob; base64: string; mimeType: string }> {
    return new Promise((resolve, reject) => {
      if (!this.mediaRecorder) {
        return reject(new Error("No active recording session."));
      }

      this.mediaRecorder.onstop = async () => {
        try {
          const mimeType = this.mediaRecorder?.mimeType || "audio/webm";
          const blob = new Blob(this.audioChunks, { type: mimeType });

          // Stop all audio tracks
          if (this.stream) {
            this.stream.getTracks().forEach((track) => track.stop());
            this.stream = null;
          }

          const base64 = await this.blobToBase64(blob);
          resolve({ blob, base64, mimeType });
        } catch (err) {
          reject(err);
        }
      };

      this.mediaRecorder.stop();
    });
  }

  cancelRecording(): void {
    if (this.mediaRecorder && this.mediaRecorder.state !== "inactive") {
      this.mediaRecorder.stop();
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    this.audioChunks = [];
  }

  private blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        // remove data URL prefix if present
        const base64 = result.includes(",") ? result.split(",")[1] : result;
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }
}

/**
 * Text-to-Speech playback for luxury hotel cadence and pronunciation model
 * Supports British English (UK), American English (US), and French (FR)
 */
export function playHospitalitySpeech(text: string, accent: "uk" | "us" | "fr" = "uk") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    console.warn("Speech synthesis is not supported on this browser.");
    return;
  }

  window.speechSynthesis.cancel(); // Stop ongoing speech

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.92; // Slightly measured, refined luxury pace
  utterance.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  let selectedVoice = null;

  if (accent === "fr") {
    utterance.lang = "fr-FR";
    selectedVoice =
      voices.find((v) => v.lang.includes("fr-FR") && (v.name.includes("Thomas") || v.name.includes("Amélie") || v.name.includes("Audrey") || v.name.includes("Natural") || v.name.includes("France"))) ||
      voices.find((v) => v.lang.startsWith("fr")) ||
      voices.find((v) => v.lang.includes("fr"));
  } else if (accent === "uk") {
    utterance.lang = "en-GB";
    selectedVoice =
      voices.find((v) => v.lang.includes("en-GB") && (v.name.includes("Natural") || v.name.includes("Serena") || v.name.includes("George") || v.name.includes("Oliver") || v.name.includes("UK"))) ||
      voices.find((v) => v.lang.includes("en-GB")) ||
      voices.find((v) => v.lang.startsWith("en"));
  } else {
    utterance.lang = "en-US";
    selectedVoice =
      voices.find((v) => v.lang.includes("en-US") && (v.name.includes("Natural") || v.name.includes("Samantha") || v.name.includes("Guy") || v.name.includes("US"))) ||
      voices.find((v) => v.lang.includes("en-US")) ||
      voices.find((v) => v.lang.startsWith("en"));
  }

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  window.speechSynthesis.speak(utterance);
}
