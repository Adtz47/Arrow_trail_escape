import { Audio } from 'expo-av';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type SfxKey = 'tap' | 'fire' | 'win' | 'lose' | 'hint' | 'star';

// CDN URLs — all freely hotlinkable / royalty-free.
// If a URL fails to load, the audio system silently skips it.
const SFX_URLS: Record<SfxKey, string> = {
  tap: 'https://cdn.pixabay.com/audio/2022/03/15/audio_2cd5be95cd.mp3',
  fire: 'https://cdn.pixabay.com/audio/2022/03/10/audio_270f0d4d92.mp3',
  win: 'https://cdn.pixabay.com/audio/2021/08/04/audio_dc39bde045.mp3',
  lose: 'https://cdn.pixabay.com/audio/2022/03/15/audio_19fb02a4d9.mp3',
  hint: 'https://cdn.pixabay.com/audio/2021/08/04/audio_c6ccf3232f.mp3',
  star: 'https://cdn.pixabay.com/audio/2022/03/15/audio_b6c0c2bba7.mp3',
};

const MUSIC_URL =
  'https://cdn.pixabay.com/audio/2023/06/18/audio_4d0d0ff1a4.mp3';

type SoundsState = {
  sfx: Partial<Record<SfxKey, Audio.Sound | null>>;
  music: Audio.Sound | null;
  loaded: boolean;
  soundEnabled: boolean;
  musicEnabled: boolean;
};

const state: SoundsState = {
  sfx: {},
  music: null,
  loaded: false,
  soundEnabled: true,
  musicEnabled: true,
};

let initPromise: Promise<void> | null = null;

async function loadOne(url: string): Promise<Audio.Sound | null> {
  try {
    const { sound } = await Audio.Sound.createAsync(
      { uri: url },
      { volume: 0.6, shouldPlay: false }
    );
    return sound;
  } catch (e) {
    // Silently skip — game continues without audio
    return null;
  }
}

export async function initAudio(soundEnabled: boolean, musicEnabled: boolean) {
  state.soundEnabled = soundEnabled;
  state.musicEnabled = musicEnabled;
  if (initPromise) return initPromise;
  initPromise = (async () => {
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });
    } catch {
      // ignore
    }
    // Load SFX in parallel
    const keys = Object.keys(SFX_URLS) as SfxKey[];
    const results = await Promise.all(keys.map((k) => loadOne(SFX_URLS[k])));
    keys.forEach((k, i) => {
      state.sfx[k] = results[i];
    });
    // Load music
    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: MUSIC_URL },
        { volume: 0.25, isLooping: true, shouldPlay: false }
      );
      state.music = sound;
    } catch {
      state.music = null;
    }
    state.loaded = true;
  })();
  return initPromise;
}

export function setSoundEnabled(v: boolean) {
  state.soundEnabled = v;
}

export function setMusicEnabled(v: boolean) {
  state.musicEnabled = v;
  if (v) {
    void playMusic();
  } else {
    void stopMusic();
  }
}

export async function playSfx(key: SfxKey) {
  if (!state.soundEnabled) return;
  const s = state.sfx[key];
  if (!s) return;
  try {
    await s.setPositionAsync(0);
    await s.playAsync();
  } catch {
    // ignore
  }
}

export async function playMusic() {
  if (!state.musicEnabled) return;
  const m = state.music;
  if (!m) return;
  try {
    const status = await m.getStatusAsync();
    if (status.isLoaded && !status.isPlaying) {
      await m.playAsync();
    }
  } catch {
    // ignore
  }
}

export async function stopMusic() {
  const m = state.music;
  if (!m) return;
  try {
    await m.pauseAsync();
  } catch {
    // ignore
  }
}
