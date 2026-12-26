// Bitotchi "coming soon" page: the pixel clouds and the phone that walks through the app's pages.
"use strict";
(() => {
  const CLOUD = ["....xxxx........", "..xxxxxxxx.xxx..", ".xxxxxxxxxxxxxxx", "xxxxxxxxxxxxxxxx", ".yyyyyyyyyyyyyy."];
  document.querySelectorAll(".cloud").forEach((cv) => {
    cv.width = 16 * 6; cv.height = 5 * 6;
    drawMap(cv.getContext("2d"), 6, CLOUD, { x: "#ffffff", y: "#eee4f6" }, 0, 0, false);
  });
  const shots = [...document.querySelectorAll("#screens img")];
  let at = 0;
  setInterval(() => {
    if (document.hidden) return;
    const next = shots[(at + 1) % shots.length];
    if (!next.complete) return;                 // a slow connection: wait for the picture
    shots[at].classList.remove("on"); next.classList.add("on");
    at = (at + 1) % shots.length;
  }, 3200);
})();
