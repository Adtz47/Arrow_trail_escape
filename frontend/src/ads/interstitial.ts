import { Platform } from 'react-native';
import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

// Real interstitial unit (production). Falls back to Google's TEST unit in dev
// builds, in self-test builds (EXPO_PUBLIC_USE_TEST_ADS=true), or until a real
// unit ID is set below.
const REAL_INTERSTITIAL_UNIT = 'ca-app-pub-8465557114131765/4404322043';
const useTestAds =
  __DEV__ ||
  process.env.EXPO_PUBLIC_USE_TEST_ADS === 'true' ||
  !REAL_INTERSTITIAL_UNIT;
const adUnitId = useTestAds ? TestIds.INTERSTITIAL : REAL_INTERSTITIAL_UNIT;

let ad: InterstitialAd | null = null;
let loaded = false;
let showPromise: Promise<void> | null = null;

/** Build a fresh interstitial and start loading it in the background. */
export function preloadInterstitial() {
  if (Platform.OS === 'web') return;
  loaded = false;
  ad = InterstitialAd.createForAdRequest(adUnitId, {
    requestNonPersonalizedAdsOnly: false,
  });
  ad.addAdEventListener(AdEventType.LOADED, () => {
    loaded = true;
  });
  ad.addAdEventListener(AdEventType.ERROR, () => {
    loaded = false;
    setTimeout(preloadInterstitial, 4000);
  });
  try {
    ad.load();
  } catch {
    loaded = false;
  }
}

function waitUntilLoaded(timeoutMs: number): Promise<boolean> {
  if (loaded) return Promise.resolve(true);
  if (!ad) preloadInterstitial();
  return new Promise((resolve) => {
    const start = Date.now();
    const iv = setInterval(() => {
      if (loaded) {
        clearInterval(iv);
        resolve(true);
      } else if (Date.now() - start > timeoutMs) {
        clearInterval(iv);
        resolve(false);
      }
    }, 100);
  });
}

/**
 * Show one interstitial ad. Resolves when it's closed, or immediately if it
 * can't be shown (so navigation is never blocked). Concurrent calls share the
 * same in-flight ad. Uses a preloaded ad for an instant show when possible.
 */
export function showInterstitial(): Promise<void> {
  if (Platform.OS === 'web') return Promise.resolve();
  if (showPromise) return showPromise;

  showPromise = (async () => {
    const ready = await waitUntilLoaded(6000);
    if (!ready || !ad) {
      preloadInterstitial();
      return;
    }
    const current = ad;
    await new Promise<void>((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      current.addAdEventListener(AdEventType.CLOSED, finish);
      current.addAdEventListener(AdEventType.ERROR, finish);
      current.show().catch(finish);
    });
    loaded = false;
    preloadInterstitial();
  })();

  showPromise.finally(() => {
    showPromise = null;
  });
  return showPromise;
}
