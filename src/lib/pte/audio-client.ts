import { synthesizeSpeech } from "@/lib/ai/pte-ai";

const urlCache = new Map<string, string>();

export async function playBeep(freq = 880, ms = 180) {
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  osc.type = "sine";
  gain.gain.value = 0.08;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  await new Promise((r) => setTimeout(r, ms));
  osc.stop();
  await ctx.close();
}

function speakBrowser(text: string) {
  return new Promise<void>((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.92;
    u.lang = "en-GB";
    const voices = window.speechSynthesis.getVoices();
    const pick = voices.find((v) => v.lang.startsWith("en-GB")) ?? voices.find((v) => v.lang.startsWith("en"));
    if (pick) u.voice = pick;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  });
}

export async function playPrompt(text: string, voice = "eve") {
  const cacheKey = `${voice}::${text}`;
  const cached = urlCache.get(cacheKey);
  if (cached) {
    await playUrl(cached);
    return;
  }
  try {
    const res = await synthesizeSpeech({ data: { text, voice } });
    if (res.ok) {
      urlCache.set(cacheKey, res.audio);
      await playUrl(res.audio);
      return;
    }
  } catch {
    /* fall through */
  }
  await speakBrowser(text);
}

function playUrl(url: string) {
  return new Promise<void>((resolve, reject) => {
    const audio = new Audio(url);
    audio.onended = () => resolve();
    audio.onerror = () => reject(new Error("audio"));
    void audio.play().catch(reject);
  });
}

export function stopSpeech() {
  window.speechSynthesis?.cancel();
}

export type LiveRec = {
  stop: () => Promise<{ blob: Blob; transcript: string }>;
};

type Recog = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  start: () => void;
  stop: () => void;
};

export async function startRecording(): Promise<LiveRec> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
    ? "audio/webm;codecs=opus"
    : MediaRecorder.isTypeSupported("audio/mp4")
      ? "audio/mp4"
      : "";
  const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
  const chunks: BlobPart[] = [];
  rec.ondataavailable = (e) => {
    if (e.data.size) chunks.push(e.data);
  };
  let live = "";
  const SR = (window as unknown as { SpeechRecognition?: new () => Recog; webkitSpeechRecognition?: new () => Recog })
    .SpeechRecognition ??
    (window as unknown as { webkitSpeechRecognition?: new () => Recog }).webkitSpeechRecognition;
  let recognition: Recog | null = null;
  if (SR) {
    recognition = new SR();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (ev) => {
      let t = "";
      for (let i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript + " ";
      live = t.trim();
    };
    try {
      recognition.start();
    } catch {
      recognition = null;
    }
  }
  rec.start();
  return {
    stop: () =>
      new Promise((resolve) => {
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          try {
            recognition?.stop();
          } catch {
            /* ignore */
          }
          const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
          resolve({ blob, transcript: live });
        };
        if (rec.state === "inactive") {
          stream.getTracks().forEach((t) => t.stop());
          resolve({ blob: new Blob(chunks, { type: "audio/webm" }), transcript: live });
          return;
        }
        rec.stop();
      }),
  };
}

export async function blobToBase64(blob: Blob) {
  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}
