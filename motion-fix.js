// ===== Phone par poora experience =====
// Kai phones (battery saver / "Remove animations") browser ko "reduce motion" bata dete hain, aur tab site sirf seedhi simple list dikhati hai:
// Web Development ka bara heading, printing press, kitaab ka zoom, sab chhup jate hain. Yeh file chhoti screen (<= 800px) par
// sirf is ek sawal ka jawab badalti hai, taake mobile par bhi wahi poora scroll experience mile jo desktop par hai.
// Bari screen par browser ki "reduce motion" setting ka ehtiram pehle jaisa hi rehta hai.
(function () {
  var real = window.matchMedia;
  if (!real) return;
  window.matchMedia = function (q) {
    if (typeof q === "string" && /prefers-reduced-motion/.test(q) && window.innerWidth <= 800) {
      q = q.replace(/\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/g, "(min-width:99999px)")
           .replace(/\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)/g, "(min-width:0px)");
    }
    return real.call(window, q);
  };
})();
