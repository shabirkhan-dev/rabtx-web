"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AudioLines, Square, Volume2, VolumeX } from "lucide-react";
import { iconButton } from "@/lib/icon-button";

const soundKey = "portfolio-click-sound";

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
}

function readPreference() {
  try {
    return localStorage.getItem(soundKey) !== "off";
  } catch {
    return true;
  }
}

// A single soft tap with a short attack and a quick drop in pitch.
function tap(context: AudioContext) {
  const tone = context.createOscillator();
  const gain = context.createGain();
  const start = context.currentTime;
  tone.frequency.setValueAtTime(900, start);
  tone.frequency.exponentialRampToValueAtTime(240, start + 0.04);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(0.065, start + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.045);
  tone.connect(gain).connect(context.destination);
  tone.start(start);
  tone.stop(start + 0.05);
}

export function ClickSound() {
  const audio = useRef<AudioContext | null>(null);
  const saved = useSyncExternalStore(subscribe, readPreference, () => true);
  const [session, setSession] = useState<boolean>();
  const enabled = session ?? saved;

  useEffect(() => {
    return () => {
      void audio.current?.close();
      audio.current = null;
    };
  }, []);

  function play() {
    if (!window.AudioContext) return;
    try {
      const context = (audio.current ??= new AudioContext());
      if (context.state === "running") tap(context);
      else void context.resume().then(() => tap(context)).catch(() => {});
    } catch {
      // A missing audio device must never prevent navigation.
    }
  }

  useEffect(() => {
    if (!enabled) return;
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest("button:enabled, a[href]");
      if (control && !control.hasAttribute("data-silent")) play();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);

  function toggle() {
    if (!enabled) play();
    setSession(!enabled);
    try {
      localStorage.setItem(soundKey, enabled ? "off" : "on");
    } catch {
      // Use the in-memory preference for this visit.
    }
  }

  const Icon = enabled ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      className={iconButton}
      data-silent
      aria-label="Click sounds"
      aria-pressed={enabled}
      title={enabled ? "Mute click sounds" : "Enable click sounds"}
      onClick={toggle}
    >
      <Icon className="size-4" aria-hidden />
    </button>
  );
}

export function ListenIntro({ text }: { text: string }) {
  const speech = useRef<SpeechSynthesisUtterance | null>(null);
  const [status, setStatus] = useState<"idle" | "playing" | "unavailable">("idle");

  useEffect(() => {
    function stop() {
      if (!speech.current) return;
      speech.current = null;
      window.speechSynthesis.cancel();
      setStatus("idle");
    }
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, []);

  function toggle() {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setStatus("unavailable");
      return;
    }

    if (speech.current) {
      speech.current = null;
      window.speechSynthesis.cancel();
      setStatus("idle");
      return;
    }

    const intro = new SpeechSynthesisUtterance(text);
    intro.lang = "en-US";
    speech.current = intro;
    setStatus("playing");
    function finish(next: "idle" | "unavailable") {
      if (speech.current !== intro) return;
      speech.current = null;
      setStatus(next);
    }
    intro.onend = () => finish("idle");
    intro.onerror = () => finish("unavailable");
    try {
      window.speechSynthesis.speak(intro);
    } catch {
      finish("unavailable");
    }
  }

  const playing = status === "playing";
  return (
    <>
      <button
        type="button"
        data-silent
        onClick={toggle}
        aria-label={playing ? "Stop introduction" : "Listen to introduction"}
        className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-surface px-2 min-[375px]:px-3 text-sm font-medium transition-colors hover-capable:hover:bg-raised"
      >
        {playing ? <Square className="size-3 fill-current" aria-hidden /> : <AudioLines className="size-4" aria-hidden />}
        {playing ? "Stop" : "Listen"}
      </button>
      {status === "unavailable" && (
        <span role="status" className="basis-full text-sm text-muted">
          Speech is unavailable on this device. You can read my introduction above.
        </span>
      )}
    </>
  );
}
