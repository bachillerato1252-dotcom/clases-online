/* Temporary holiday display. Moscow time: through 11 January 2027, inclusive. */
(() => {
  "use strict";
  const start = Date.parse("2026-12-21T00:00:00+03:00");
  const end = Date.parse("2027-01-12T00:00:00+03:00");
  let timer = 0;
  let banner = null;
  const makeOrnaments = side => {
    const group = document.createElement("span");
    group.className = "ny2027-ornaments " + side;
    group.setAttribute("aria-hidden", "true");
    for (let i=0;i<3;i++) {
      const ball = document.createElement("i");
      ball.className = "ny2027-ball";
      group.append(ball);
    }
    return group;
  };
  function sync() {
    clearTimeout(timer);
    const now = Date.now();
    const active = now >= start && now < end;
    document.documentElement.classList.toggle("ny2027", active);
    if (!active) {
      banner?.remove();
      banner = null;
      if (now < start) timer = setTimeout(sync, Math.min(start-now, 2147483647));
      return;
    }
    if (!banner) {
      const header = document.querySelector("body > header");
      const target = header || document.querySelector("body > main");
      if (target) {
        banner = document.createElement("div");
        banner.className = "ny2027-banner " + (header ? "ny2027-strip" : "ny2027-home");
        const copy = document.createElement("span");
        copy.className = "ny2027-copy";
        copy.lang = "es";
        for (const [star, wording] of [[true,"✦"],[false,"¡Felices fiestas!"],[true,"✦"]]) {
          const el = document.createElement("span");
          el.textContent = wording;
          if(star) {
            el.className="ny2027-star";
            el.setAttribute("aria-hidden","true");
          }
          copy.append(el);
        }
        if (!header) banner.append(makeOrnaments("left"),makeOrnaments("right"));
        banner.append(copy);
        target.prepend(banner);
      }
    }
    timer = setTimeout(sync, Math.min(end-now, 2147483647));
  }
  sync();
  document.addEventListener("visibilitychange", sync);
})();
