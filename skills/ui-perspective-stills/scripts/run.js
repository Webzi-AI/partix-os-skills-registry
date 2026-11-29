// Boots the stage and publishes the stills for the renderer:
//   window.stillAt(n)      draw STILLS[n - 1]
//
// The page opens on the first still, so a browser pointed at index.html shows a shot at once.
buildLayers();
afterBuild();

window.stillAt = (n) => {
  const still = STILLS[n - 1];
  if (!still) throw new Error(`no still ${n}; STILLS has ${STILLS.length}`);
  grain(n);
  placeCamera(still.cam);
  still.state();
  applyFocus(still.cam, still.focus ?? camFocus(still.cam));
};

if (STILLS.length) window.stillAt(1);
