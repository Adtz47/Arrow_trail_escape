import { Platform } from 'react-native';
import mobileAds, {
  RewardedAd,
  RewardedAdEventType,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

// Real rewarded unit (production). We use Google's TEST unit whenever this is a
// dev build OR when EXPO_PUBLIC_USE_TEST_ADS=true (set for self-test builds),
// so we never serve real ads to ourselves (an AdMob policy violation).
const REAL_REWARDED_UNIT = 'ca-app-pub-8465557114131765/6168528537';
const useTestAds = __DEV__ || process.env.EXPO_PUBLIC_USE_TEST_ADS === 'true';
const adUnitId = useTestAds ? TestIds.REWARDED : REAL_REWARDED_UNIT;

let ad: RewardedAd | null = null;
let loaded = false;
let earnedThisShow = false;
let onEarnedCb: (() => void) | null = null;
let showPromise: Promise<boolean> | null = null;

/** Build a fresh rewarded ad and start loading it in the background. */
function preload() {
  if (Platform.OS === 'web') return;
  loaded = false;
  ad = RewardedAd.createForAdRequest(adUnitId, {
    requestNonPersonalizedAdsOnly: false,
  });
  ad.addAdEventListener(RewardedAdEventType.LOADED, () => {
    loaded = true;
  });
  ad.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
    earnedThisShow = true;
    // Fire the reward callback immediately (at video completion), so the
    // caller can apply the reward before the user dismisses the end-card —
    // making the result feel instant rather than waiting for CLOSED.
    onEarnedCb?.();
  });
  ad.addAdEventListener(AdEventType.ERROR, () => {
    loaded = false;
    // Back off, then try to have one ready again.
    setTimeout(preload, 4000);
  });
  try {
    ad.load();
  } catch {
    loaded = false;
  }
}

let initialized = false;

/** Initialize the Mobile Ads SDK once at app start and warm up an ad. */
export async function initAds(): Promise<void> {
  if (initialized || Platform.OS === 'web') return;
  initialized = true;
  try {
    await mobileAds().initialize();
  } catch {
    // ignore — ads simply won't show
  }
  preload();
}

function waitUntilLoaded(timeoutMs: number): Promise<boolean> {
  if (loaded) return Promise.resolve(true);
  if (!ad) preload();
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
 * Show a rewarded ad. Resolves `true` if the user earned the reward.
 * Concurrent calls (e.g. rapid taps) share the SAME in-flight ad, so only one
 * ad ever plays. Uses a preloaded ad for an instant show when possible.
 */
export function showRewardedAd(onEarned?: () => void): Promise<boolean> {
  if (Platform.OS === 'web') {
    onEarned?.();
    return Promise.resolve(true);
  }
  if (showPromise) return showPromise; // dedupe rapid taps

  showPromise = (async () => {
    const ready = await waitUntilLoaded(8000);
    if (!ready || !ad) {
      preload();
      return false;
    }
    earnedThisShow = false;
    onEarnedCb = onEarned ?? null;
    const current = ad;
    const result = await new Promise<boolean>((resolve) => {
      let done = false;
      const finish = (r: boolean) => {
        if (done) return;
        done = true;
        resolve(r);
      };
      current.addAdEventListener(AdEventType.CLOSED, () => finish(earnedThisShow));
      current.addAdEventListener(AdEventType.ERROR, () => finish(false));
      current.show().catch(() => finish(false));
    });
    onEarnedCb = null;
    // Mark consumed and warm up the next one.
    loaded = false;
    preload();
    return result;
  })();

  showPromise.finally(() => {
    showPromise = null;
  });
  return showPromise;
}
