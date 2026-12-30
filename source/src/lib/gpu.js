// true when the machine has a real graphics card for WebGL. Without one the 3D scenes would run on the
// processor at about one frame every two seconds and block the page, so they are left out there.
export const strong = (() => {
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch { return false; }
})();
