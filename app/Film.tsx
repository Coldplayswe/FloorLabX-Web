"use client";
import { useRef, useState } from "react";
export default function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  function play() {
    const player = video.current;
    if (!player) return;
    setStarted(true);
    player.play().catch(() => {
      if (player.error) setError(true);
    });
  }
  return (
    <div className="player">
      {error ? (
        <a className="button button-primary" href="/floorlabx.mp4">
          Åpne filmen
        </a>
      ) : (
        <>
          <button
            hidden={started}
            id="play"
            onClick={play}
            type="button"
            aria-label="Spill av FloorLabX på 45 sekunder"
          >
            <i />
            <b>Oppdag FloorLabX</b>
            <small>0:45</small>
          </button>
          <video
            ref={video}
            hidden={!started}
            controls
            playsInline
            preload="none"
            aria-label="FloorLabX på 45 sekunder"
            src="/floorlabx.mp4"
            onEnded={() => setStarted(false)}
            onError={() => setError(true)}
          />
        </>
      )}
    </div>
  );
}
