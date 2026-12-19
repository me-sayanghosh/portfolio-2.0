'use client';

import { useEffect, useState } from 'react';
import { Music } from 'lucide-react';
import type { Track } from '../lib/spotify';

export default function NowPlaying() {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    fetch('/api/now-playing')
      .then((res) => res.json())
      .then((data) => setTrack(data.track))
      .catch(() => {});
  }, []);

  if (!track) return null;

  return (
    <a href={track.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 mb-4 text-xs text-gray-400 hover:underline underline-offset-4">
      {track.art ? <img src={track.art} alt="" className="w-6 h-6 rounded" /> : <Music className="w-4 h-4" />}
      <span className="truncate">{track.title} · {track.artist}</span>
    </a>
  );
}
