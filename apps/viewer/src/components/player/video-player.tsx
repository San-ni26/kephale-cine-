'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, ArrowLeft, SkipForward } from 'lucide-react';
import Link from 'next/link';

interface VideoPlayerProps {
  id: string;
}

export function VideoPlayer({ id }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  // Mock video — à remplacer par vrai player HLS/DASH
  const videoTitle = 'Touki Bouki';
  const mockDuration = 85 * 60; // 85 min

  useEffect(() => {
    setDuration(mockDuration);
  }, []);

  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(Number(e.target.value));
  };
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(e.target.value));
    setIsMuted(false);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return h > 0
      ? `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
      : `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Simuler la lecture (mock)
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentTime((t) => (t < duration ? t + 1 : t));
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  return (
    <div
      className="relative w-screen h-screen bg-black overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      {/* Video mock — à remplacer par <video> ou lib player */}
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-950 to-black">
        {/* Cercles KÉPHALÉ */}
        {[600, 450, 320].map((s, i) => (
          <div key={i} className="absolute rounded-full border border-kephale-gold/5"
            style={{ width: s, height: s }} />
        ))}
        <div className="text-center z-10">
          <div className="text-6xl font-bold text-gradient-gold mb-4">KÉPHALÉ</div>
          <p className="text-gray-500 text-sm">Lecteur vidéo — demo sans source</p>
          <p className="text-gray-600 text-xs mt-2">En production, intégrer video.js ou Plyr avec HLS/DASH</p>
        </div>
      </div>

      {/* Overlay + contrôles */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
          <Link href={`/films/${id}`} className="flex items-center gap-2 text-white hover:text-kephale-gold transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Retour</span>
          </Link>
          <div className="text-right">
            <h1 className="text-lg font-semibold">{videoTitle}</h1>
            <p className="text-xs text-gray-400">1973 • Drame</p>
          </div>
        </div>

        {/* Play/pause central */}
        {!isPlaying && (
          <button
            onClick={togglePlay}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all"
          >
            <Play className="w-10 h-10 text-white fill-white ml-1" />
          </button>
        )}

        {/* Contrôles */}
        <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4">
          {/* Barre de progression */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-white min-w-[3rem]">{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration}
              value={currentTime}
              onChange={handleSeek}
              className="flex-1 h-1 bg-gray-700 rounded-full appearance-none cursor-pointer accent-kephale-gold [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-kephale-gold"
            />
            <span className="text-xs text-white min-w-[3rem] text-right">{formatTime(duration)}</span>
          </div>

          {/* Boutons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Play/Pause */}
              <button onClick={togglePlay} className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
                {isPlaying
                  ? <Pause className="w-5 h-5 text-white" />
                  : <Play className="w-5 h-5 text-white ml-0.5" />}
              </button>

              {/* Skip intro (mock) */}
              <button className="px-4 py-2 rounded-md bg-gray-800/50 hover:bg-gray-700/50 backdrop-blur-sm flex items-center gap-2 text-sm transition-colors">
                <SkipForward className="w-4 h-4" />
                Passer l'intro
              </button>

              {/* Volume */}
              <div className="flex items-center gap-2 group">
                <button onClick={toggleMute} className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
                  {isMuted || volume === 0
                    ? <VolumeX className="w-5 h-5 text-white" />
                    : <Volume2 className="w-5 h-5 text-white" />}
                </button>
                <div className="w-0 group-hover:w-24 overflow-hidden transition-all duration-300">
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-24 h-1 bg-gray-700 rounded-full appearance-none cursor-pointer accent-white [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:h-2.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Paramètres */}
              <button className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
                <Settings className="w-5 h-5 text-white" />
              </button>

              {/* Plein écran */}
              <button className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
                <Maximize className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
