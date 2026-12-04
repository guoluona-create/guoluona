// Your songs as Jiaoren. Add one object per song, newest first.
//
// embed: the player URL to show. For Spotify, open the track →
//   Share → Embed track → copy the URL inside src="..." (looks like
//   https://open.spotify.com/embed/track/XXXX). Apple Music, SoundCloud
//   and YouTube embed URLs work too.
// audio: or instead, drop an .mp3 into /public/audio/ and put '/audio/name.mp3' here.

export type Song = {
  title: string;
  date: string; // YYYY-MM-DD
  note?: string;
  embed?: string;
  audio?: string;
};

export const songs: Song[] = [
  // {
  //   title: 'Song title',
  //   date: '2026-12-01',
  //   note: 'A line about what this song is.',
  //   embed: 'https://open.spotify.com/embed/track/XXXX',
  // },
];
