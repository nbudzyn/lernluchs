import { useId, useRef, useState } from "react";
import "./PodcastPlayer.css";

export function useAudioPlayer() {
  const [episodeTitle, setEpisodeTitle] = useState<string | null>(null);
  const [playbackFailed, setPlaybackFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const titleId = useId();

  function play(title: string, url: string) {
    const audio = audioRef.current;
    if (!audio) return;
    setEpisodeTitle(title);
    setPlaybackFailed(false);
    if (audio.getAttribute("src") !== url) audio.src = url;
    void audio.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      if (audio.getAttribute("src") === url) setPlaybackFailed(true);
    });
  }

  function close() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.removeAttribute("src");
    audio.load();
    setEpisodeTitle(null);
  }

  return {
    play,
    panel: (
      <section
        className="podcast-player"
        aria-label="Podcast-Player"
        hidden={episodeTitle === null}
      >
        <div className="podcast-player-header">
          <strong id={titleId} title={episodeTitle ?? undefined}>
            {episodeTitle}
          </strong>
          <button
            type="button"
            onClick={close}
            aria-label="Podcast-Player schließen"
          >
            Schließen
          </button>
        </div>
        <audio
          ref={audioRef}
          aria-labelledby={titleId}
          controls
          preload="none"
          onError={() => setPlaybackFailed(true)}
          onPlaying={() => setPlaybackFailed(false)}
        />
        {episodeTitle !== null && playbackFailed && (
          <p role="status">
            Die Wiedergabe konnte nicht gestartet werden.{" "}
            <button type="button" onClick={() => window.location.reload()}>
              App neu laden
            </button>
          </p>
        )}
      </section>
    ),
  };
}
