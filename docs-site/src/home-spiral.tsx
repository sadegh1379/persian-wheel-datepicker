import { lazy, Suspense, useSyncExternalStore } from 'react';

const LineSpiral = lazy(() => import('./react-bits/LineSpiral'));
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const colors = ['#c0f7e4', '#55bca7', '#42677b'];

function subscribeToMotionPreference(onChange: () => void) {
  motionPreference.addEventListener('change', onChange);
  return () => motionPreference.removeEventListener('change', onChange);
}

function prefersReducedMotion() {
  return motionPreference.matches;
}

export function HomeSpiral() {
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion);
  if (reducedMotion) return null;

  return (
    <div className="home-spiral" aria-hidden="true">
      <Suspense fallback={null}>
        <LineSpiral
          colors={colors}
          lines={5}
          layers={3}
          speed={0.52}
          spin={0.12}
          glow={0.75}
          brightness={0.8}
          fade={0.38}
          opacity={0.72}
          dpr={1}
          intro={false}
          clickBurst={false}
        />
      </Suspense>
    </div>
  );
}
