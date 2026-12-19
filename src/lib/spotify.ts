export interface Track {
  title: string;
  artist: string;
  url: string;
  art?: string;
}

// Returns null until the three SPOTIFY_* variables are set, or when nothing is playing.
export async function fetchNowPlaying(): Promise<Track | null> {
  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env;
  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) return null;

  const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: SPOTIFY_REFRESH_TOKEN }),
    cache: 'no-store',
  });
  if (!tokenRes.ok) return null;
  const { access_token } = await tokenRes.json();

  const res = await fetch('https://api.spotify.com/v1/me/player/currently-playing', {
    headers: { Authorization: `Bearer ${access_token}` },
    cache: 'no-store',
  });
  if (res.status !== 200) return null;
  const { item } = await res.json();
  if (!item?.artists) return null;

  return {
    title: item.name,
    artist: item.artists.map((a: { name: string }) => a.name).join(', '),
    url: item.external_urls.spotify,
    art: item.album?.images?.at(-1)?.url,
  };
}
