"use client";

import { createContext, useContext, useState, useCallback, useRef, useEffect, ReactNode } from "react";
import { Howl } from "howler";

// Types
export interface Track {
  id: string;
  title: string;
  artist: string;
  coverUrl?: string;
  audioUrl: string;
  bpm?: number;
  key?: string;
  genre?: string;
  price?: number;
}

interface AudioContextType {
  currentTrack: Track | null;
  isPlaying: boolean;
  duration: number;
  currentTime: number;
  volume: number;
  playlist: Track[];
  play: (track: Track) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setPlaylist: (tracks: Track[]) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [playlist, setPlaylist] = useState<Track[]>([]);
  
  const howlRef = useRef<Howl | null>(null);
  const animationRef = useRef<number | null>(null);

  // Update current time
  const updateTime = useCallback(() => {
    if (howlRef.current && isPlaying) {
      const time = howlRef.current.seek() as number;
      setCurrentTime(time);
      animationRef.current = requestAnimationFrame(updateTime);
    }
  }, [isPlaying]);

  // Play a track
  const play = useCallback((track: Track) => {
    // Stop current track if exists
    if (howlRef.current) {
      howlRef.current.stop();
      howlRef.current.unload();
    }

    // Create new Howl instance
    const howl = new Howl({
      src: [track.audioUrl],
      html5: true,
      volume: volume,
      onplay: () => {
        setIsPlaying(true);
        setDuration(howl.duration());
        animationRef.current = requestAnimationFrame(updateTime);
      },
      onend: () => {
        setIsPlaying(false);
        setCurrentTime(0);
        // Auto play next track
        const currentIndex = playlist.findIndex(t => t.id === track.id);
        if (currentIndex < playlist.length - 1) {
          play(playlist[currentIndex + 1]);
        }
      },
      onpause: () => {
        setIsPlaying(false);
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      },
      onstop: () => {
        setIsPlaying(false);
        setCurrentTime(0);
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      },
      onloaderror: (id, error) => {
        console.error("Error loading audio:", error);
      },
    });

    howlRef.current = howl;
    setCurrentTrack(track);
    howl.play();
  }, [volume, playlist, updateTime]);

  // Pause
  const pause = useCallback(() => {
    if (howlRef.current) {
      howlRef.current.pause();
    }
  }, []);

  // Resume
  const resume = useCallback(() => {
    if (howlRef.current) {
      howlRef.current.play();
    }
  }, []);

  // Stop
  const stop = useCallback(() => {
    if (howlRef.current) {
      howlRef.current.stop();
      setCurrentTrack(null);
    }
  }, []);

  // Seek
  const seek = useCallback((time: number) => {
    if (howlRef.current) {
      howlRef.current.seek(time);
      setCurrentTime(time);
    }
  }, []);

  // Set volume
  const setVolume = useCallback((newVolume: number) => {
    setVolumeState(newVolume);
    if (howlRef.current) {
      howlRef.current.volume(newVolume);
    }
  }, []);

  // Next track
  const nextTrack = useCallback(() => {
    if (playlist.length === 0 || !currentTrack) return;
    const currentIndex = playlist.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % playlist.length;
    play(playlist[nextIndex]);
  }, [playlist, currentTrack, play]);

  // Previous track
  const prevTrack = useCallback(() => {
    if (playlist.length === 0 || !currentTrack) return;
    const currentIndex = playlist.findIndex(t => t.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1;
    play(playlist[prevIndex]);
  }, [playlist, currentTrack, play]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (howlRef.current) {
        howlRef.current.unload();
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <AudioContext.Provider
      value={{
        currentTrack,
        isPlaying,
        duration,
        currentTime,
        volume,
        playlist,
        play,
        pause,
        resume,
        stop,
        seek,
        setVolume,
        nextTrack,
        prevTrack,
        setPlaylist,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
}
