export function probeWebGLSupport() {
  if (typeof window === 'undefined') {
    return { canRender: false, reducedMotion: false, webgl2: false, webgl: false };
  }
  const force3D = new URLSearchParams(window.location.search).get('preview3d') === '1';
  const reducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  const saveData = Boolean(navigator.connection?.saveData);
  const memory = navigator.deviceMemory ?? null;
  const cores = navigator.hardwareConcurrency ?? null;

  let webgl2 = false;
  let webgl = false;
  try {
    const canvas = document.createElement('canvas');
    webgl2 = Boolean(window.WebGL2RenderingContext && canvas.getContext('webgl2'));
    webgl = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    webgl2 = false;
    webgl = false;
  }

  const weakDevice =
    saveData ||
    (typeof memory === 'number' && memory <= 1) ||
    (typeof cores === 'number' && cores <= 1);

  return {
    canRender: (force3D || (!reducedMotion && !weakDevice)) && (webgl2 || webgl),
    reducedMotion,
    saveData,
    memory,
    cores,
    webgl2,
    webgl,
  };
}
