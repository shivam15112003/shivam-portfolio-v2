import { useEffect, useRef, useState } from "react";

const audioUrl = `${import.meta.env.BASE_URL}audio/quiet-orbit.mp3?v=low`;

const SoundToggle = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const interactionRef = useRef<AbortController | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(audioUrl);
    audio.loop = true;
    audio.preload = "auto";
    audioRef.current = audio;

    const interaction = new AbortController();
    interactionRef.current = interaction;
    const play = () => {
      void audio.play().then(() => interaction.abort(), () => {});
    };
    const playAfterInteraction = (event: Event) => {
      if (event.target instanceof Node && buttonRef.current?.contains(event.target)) return;
      interaction.abort();
      play();
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    window.addEventListener("click", playAfterInteraction, { signal: interaction.signal });
    window.addEventListener("keydown", playAfterInteraction, { signal: interaction.signal });
    play();

    return () => {
      interaction.abort();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audioRef.current = null;
      interactionRef.current = null;
    };
  }, []);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    interactionRef.current?.abort();
    if (audio.paused) {
      void audio.play().catch(console.error);
    } else {
      audio.pause();
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className="sound-toggle"
      data-active={isPlaying}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Pause ambient sound" : "Play ambient sound"}
      onClick={handleToggle}
    >
      <span className="sound-toggle__dot" aria-hidden="true"></span>
      <span className="sound-toggle__text">
        <span className="sound-toggle__label">
          {isPlaying ? "Ambient sound on" : "Ambient sound off"}
        </span>
        <span className="sound-toggle__hint">
          {isPlaying ? "Click to pause" : "Click to play"}
        </span>
      </span>
    </button>
  );
};

export default SoundToggle;
