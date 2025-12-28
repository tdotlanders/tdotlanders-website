"use client";

import { useAudio } from "@/contexts/AudioContext";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  X,
  ShoppingCart,
  Headphones
} from "lucide-react";
import { useCallback, useState } from "react";
import styles from "./AudioPlayer.module.css";

// Format time in mm:ss
function formatTime(seconds: number): string {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function AudioPlayer() {
  const {
    currentTrack,
    isPlaying,
    duration,
    currentTime,
    volume,
    pause,
    resume,
    seek,
    setVolume,
    nextTrack,
    prevTrack,
    stop,
  } = useAudio();

  const [showVolume, setShowVolume] = useState(false);

  // Handle play/pause toggle
  const handlePlayPause = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      resume();
    }
  }, [isPlaying, pause, resume]);

  // Handle seek
  const handleSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    seek(time);
  }, [seek]);

  // Handle volume change
  const handleVolume = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
  }, [setVolume]);

  // Toggle mute
  const toggleMute = useCallback(() => {
    if (volume > 0) {
      setVolume(0);
    } else {
      setVolume(0.8);
    }
  }, [volume, setVolume]);

  // Don't render if no track
  if (!currentTrack) {
    return null;
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className={styles.player}>
      {/* Progress bar at top */}
      <div className={styles.progressContainer}>
        <div 
          className={styles.progressBar} 
          style={{ width: `${progress}%` }}
        />
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className={styles.progressSlider}
        />
      </div>

      <div className={styles.playerContent}>
        {/* Track Info */}
        <div className={styles.trackInfo}>
          <div className={styles.coverArt}>
            {currentTrack.coverUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={currentTrack.coverUrl} alt={currentTrack.title} />
            ) : (
              <Headphones size={24} />
            )}
          </div>
          <div className={styles.trackDetails}>
            <span className={styles.trackTitle}>{currentTrack.title}</span>
            <span className={styles.trackArtist}>{currentTrack.artist}</span>
          </div>
        </div>

        {/* Controls */}
        <div className={styles.controls}>
          <button 
            onClick={prevTrack} 
            className={styles.controlBtn}
            aria-label="Previous track"
          >
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={handlePlayPause} 
            className={styles.playPauseBtn}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} fill="currentColor" />}
          </button>
          
          <button 
            onClick={nextTrack} 
            className={styles.controlBtn}
            aria-label="Next track"
          >
            <SkipForward size={20} />
          </button>
        </div>

        {/* Time & Actions */}
        <div className={styles.rightSection}>
          <div className={styles.time}>
            <span>{formatTime(currentTime)}</span>
            <span className={styles.timeSeparator}>/</span>
            <span>{formatTime(duration)}</span>
          </div>

          {/* Volume */}
          <div 
            className={styles.volumeContainer}
            onMouseEnter={() => setShowVolume(true)}
            onMouseLeave={() => setShowVolume(false)}
          >
            <button 
              onClick={toggleMute} 
              className={styles.controlBtn}
              aria-label={volume > 0 ? "Mute" : "Unmute"}
            >
              {volume > 0 ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            {showVolume && (
              <div className={styles.volumeSliderContainer}>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={handleVolume}
                  className={styles.volumeSlider}
                />
              </div>
            )}
          </div>

          {/* Add to Cart Button */}
          {currentTrack.price && (
            <button className={styles.buyBtn}>
              <ShoppingCart size={16} />
              ${currentTrack.price}
            </button>
          )}

          {/* Close Button */}
          <button 
            onClick={stop} 
            className={styles.closeBtn}
            aria-label="Close player"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
