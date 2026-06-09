/* ============ THEATRE PORTFOLIO · INTERACTIONS ============ */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const esc = (t) => (t == null ? "" : String(t).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m])));
  const yearOf = (d) => { const m = String(d || "").match(/(20\d{2}|19\d{2})/g); return m ? m[m.length - 1] : ""; };
  const yearNum = (...parts) => { const m = parts.join(" ").match(/(20\d{2}|19\d{2})/g); return m ? Math.max(...m.map(Number)) : 0; };

  document.addEventListener("DOMContentLoaded", () => {
    const yrEl = $("#yr"); if (yrEl) yrEl.textContent = new Date().getFullYear();
    buildFeatured();
    buildBTS();
    buildTimeline();
    buildWork();
    buildNowNext();
    buildArchive();
    buildPortfolio();
    buildPress();
    buildPosters();
    buildCertificates();
    initNav();
    initReveal();
    initCounters();
    initHeroSlider();
    initLightbox();
    initShowreel();
    initSearch();
    initContactForm();
    initToTop();
  });

  /* ---- Hero slider (cinematic, per-slide timing, auto + manual + pause + keyboard) ---- */
  function initHeroSlider() {
    const hero = $("#home"); if (!hero) return;
    const slides = $$(".hero-slide", hero); if (slides.length < 2) return;
    const dotsWrap = $(".hero-dots", hero), prev = $(".hero-prev", hero), next = $(".hero-next", hero);
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0, timer = null, paused = false;
    if (dotsWrap) dotsWrap.innerHTML = slides.map((s, k) =>
      `<button role="tab" type="button" aria-label="Slide ${k + 1}" class="${k === 0 ? "active" : ""}" data-k="${k}"></button>`).join("");
    const dots = dotsWrap ? $$("button", dotsWrap) : [];
    const schedule = () => {
      clearTimeout(timer);
      if (reduce || paused) return;
      const dur = +slides[i].dataset.dur || 5000;
      timer = setTimeout(() => show(i + 1), dur);
    };
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
      dots.forEach((d, k) => { d.classList.toggle("active", k === i); d.setAttribute("aria-selected", k === i); });
      schedule();
    };
    if (prev) prev.addEventListener("click", () => show(i - 1));
    if (next) next.addEventListener("click", () => show(i + 1));
    dots.forEach(d => d.addEventListener("click", () => show(+d.dataset.k)));
    hero.addEventListener("mouseenter", () => { paused = true; clearTimeout(timer); });
    hero.addEventListener("mouseleave", () => { paused = false; schedule(); });
    document.addEventListener("keydown", e => {
      if (window.scrollY > window.innerHeight * 0.9) return;          // only while the hero is on screen
      if (e.key === "ArrowLeft") show(i - 1); else if (e.key === "ArrowRight") show(i + 1);
    });
    document.addEventListener("visibilitychange", () => { if (document.hidden) clearTimeout(timer); else schedule(); });
    // touch swipe (mobile)
    let sx = 0, sy = 0;
    hero.addEventListener("touchstart", e => { const t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; paused = true; clearTimeout(timer); }, { passive: true });
    hero.addEventListener("touchend", e => {
      const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(dx < 0 ? i + 1 : i - 1);
      paused = false; schedule();
    }, { passive: true });
    show(0);
  }

  function fmClass(f) {
    const s = f.size || (f.big ? "big" : f.wide ? "wide" : f.tall ? "tall" : "");
    return s === "big" ? "fm-big" : s === "wide" ? "fm-wide" : s === "tall" ? "fm-tall" : "";
  }
  function buildFeatured() {
    const grid = $("#featured-grid"); if (!grid || !window.FEATURED) return;
    const spot = window.FEATURED.find(f => f.spotlight);
    const rest = window.FEATURED.filter(f => !f.spotlight);
    const spotEl = $("#featured-spotlight");
    if (spotEl && spot) {
      spotEl.innerHTML = `<figure class="fm-spotlight" data-img="${esc(spot.img)}" data-cap="${esc(spot.cap)}">
        <img loading="lazy" src="${esc(spot.img)}" alt="${esc(spot.cap)}">
        <figcaption><span class="fm-spot-tag">★ ${esc(spot.tag || "Spotlight")}</span><span class="fm-spot-cap">${esc(spot.cap)}</span><span class="fm-spot-go">View full-screen →</span></figcaption>
      </figure>`;
    }
    grid.innerHTML = rest.map(f => {
      return `<figure class="fm ${fmClass(f)}" data-img="${esc(f.img)}" data-cap="${esc(f.cap)}">
        <img loading="lazy" src="${esc(f.img)}" alt="${esc(f.cap)}">
        <figcaption><span class="fm-tag">${esc(f.tag || "")}</span><span class="fm-cap">${esc(f.cap)}</span></figcaption>
      </figure>`;
    }).join("");
    bindLightboxTargets();
  }

  /* ---- Behind the Scenes ---- */
  function buildBTS() {
    const grid = $("#bts-grid"); if (!grid) return;
    const items = window.BTS || [];
    if (!items.length) { const e = $("#bts-empty"); if (e) e.hidden = false; return; }
    grid.innerHTML = items.map((b, i) =>
      `<figure class="fm ${i % 6 === 0 ? "fm-wide" : ""}" data-img="${esc(b.img)}" data-cap="${esc(b.cap)}">
        <img loading="lazy" src="${esc(b.img)}" alt="${esc(b.cap)}">
        <figcaption><span class="fm-tag">Behind the Scenes</span><span class="fm-cap">${esc(b.cap)}</span></figcaption>
      </figure>`).join("");
    bindLightboxTargets();
  }

  /* ---- Press / Media Coverage ---- */
  function buildPress() {
    const grid = $("#press-grid"); if (!grid || !window.PRESS) return;
    // published coverage newest -> oldest; forthcoming/unreleased coverage sinks to the bottom
    const pk = d => { const v = dateKey(d); return v >= 999900 ? -1 : v; };
    const items = window.PRESS.slice().sort((a, b) => pk(b.date) - pk(a.date));
    const yearOfP = p => { const y = Math.floor(dateKey(p.date) / 100); return y >= 9999 ? "Upcoming" : (y || "—"); };
    const years = ["All", ...Array.from(new Set(items.map(yearOfP)))];        // newest-first (items already sorted)
    const pubs = ["All", ...Array.from(new Set(items.map(p => p.pub)))];
    const yEl = $("#press-years"), pEl = $("#press-pubs"), sEl = $("#press-search"), cnt = $("#press-count");
    if (yEl) yEl.innerHTML = years.map((y, i) => `<button data-py="${esc(y)}" class="${i === 0 ? "active" : ""}">${esc(y)}</button>`).join("");
    if (pEl) pEl.innerHTML = pubs.map((p, i) => `<button data-pp="${esc(p)}" class="${i === 0 ? "active" : ""}">${esc(p)}</button>`).join("");
    const state = { q: "", year: "All", pub: "All" };
    const card = p => {
      const link = p.link ? `<a class="pr-link" href="${esc(p.link)}" target="_blank" rel="noopener">Read the coverage ↗</a>` : "";
      return `<article class="pr">
        <div class="pr-thumb" data-img="${esc(p.img)}" data-cap="${esc(p.pub)} · ${esc(p.headline)}"><img loading="lazy" src="${esc(p.img)}" alt="${esc(p.headline)}"></div>
        <div class="pr-body"><div class="pr-top"><span class="pr-pub">${esc(p.pub)}</span><span class="pr-type">${esc(p.type)}</span></div>
        <h3>${esc(p.headline)}</h3><div class="pr-meta">${esc(p.date)} · ${esc(p.event)}</div>
        <p class="pr-context">${esc(p.context)}</p>${link}</div></article>`;
    };
    const match = p => {
      if (state.year !== "All" && yearOfP(p) !== state.year) return false;
      if (state.pub !== "All" && p.pub !== state.pub) return false;
      if (state.q) { const hay = `${p.pub} ${p.headline} ${p.type} ${p.context} ${p.event} ${p.date}`.toLowerCase(); if (!hay.includes(state.q)) return false; }
      return true;
    };
    const render = () => {
      const list = items.filter(match);
      grid.innerHTML = list.length ? list.map(card).join("")
        : `<p class="lede center" style="grid-column:1/-1">No coverage matches, clear the filters or search to see everything.</p>`;
      if (cnt) cnt.textContent = `${list.length} of ${items.length} items`;
      bindLightboxTargets();
    };
    if (yEl) $$("#press-years button").forEach(b => b.addEventListener("click", () => {
      $$("#press-years button").forEach(x => x.classList.remove("active")); b.classList.add("active"); state.year = b.dataset.py; render();
    }));
    if (pEl) $$("#press-pubs button").forEach(b => b.addEventListener("click", () => {
      $$("#press-pubs button").forEach(x => x.classList.remove("active")); b.classList.add("active"); state.pub = b.dataset.pp; render();
    }));
    if (sEl) sEl.addEventListener("input", () => { state.q = sEl.value.trim().toLowerCase(); render(); });
    render();
  }
  function findEventKey(title) {
    const t = (title || "").toLowerCase(), map = window.EVENTKEYMAP || {};
    for (const sub in map) if (t.includes(sub)) return map[sub];
    return null;
  }

  /* ---- Journey Explorer (visual timeline · newest first · every event) ---- */
  const TF_GROUPS = { shortform: ["skit", "mime"], screenvoice: ["screen", "voice"] };
  const MONTHS = { jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12 };
  function dateKey(d) {
    const s = String(d || ""), up = /upcoming/i.test(s);
    const ys = (s.match(/(20\d{2}|19\d{2})/g) || []).map(Number);
    const y = up ? 9999 : (ys.length ? Math.max(...ys) : 0);
    const mm = s.toLowerCase().match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/);
    const m = mm ? MONTHS[mm[0]] : (up ? 13 : 6);
    return y * 100 + m;
  }
  function dispYear(d) { const y = Math.floor(dateKey(d) / 100); return y >= 9999 ? "Upcoming" : (y || ""); }
  const FEATURED_IMGS = new Set((window.FEATURED || []).map(f => f.img));
  function eventThumb(e) {
    const key = findEventKey(e.title);
    const m = key && window.EVENTMEDIA ? window.EVENTMEDIA[key] : null;
    if (m && m.hero && m.hero.file) {
      // de-duplicate: don't repeat a Featured-Moments photo as the timeline thumbnail
      if (FEATURED_IMGS.has(m.hero.file) && m.gallery && m.gallery[0] && m.gallery[0].file)
        return m.gallery[0].file;
      return m.hero.file;
    }
    if (e.doc) return e.doc;
    return null;
  }
  let TL_STATE = { cat: "all", year: "all", q: "" };
  function buildTimeline() {
    const track = $("#timeline-track"); if (!track || !window.JOURNEY) return;
    const J = window.JOURNEY.map((e, i) => ({ ...e, _i: i, _k: dateKey(e.date), _yr: dispYear(e.date) }))
                            .sort((a, b) => b._k - a._k || String(a.title).localeCompare(String(b.title)));
    const cnt = $("#tl-count"); if (cnt) cnt.textContent = `${J.length} documented events, newest first.`;

    // year chips (newest first; Upcoming on top if present)
    const yrs = Array.from(new Set(J.map(e => e._yr)));
    yrs.sort((a, b) => (b === "Upcoming" ? 1e9 : +b) - (a === "Upcoming" ? 1e9 : +a));
    const yearsBar = $("#tl-years");
    if (yearsBar) yearsBar.innerHTML = `<button data-y="all" class="active">All years</button>` +
      yrs.map(y => `<button data-y="${esc(y)}">${esc(y)}</button>`).join("");

    const matches = (e) => {
      const set = TF_GROUPS[TL_STATE.cat];
      if (TL_STATE.cat !== "all" && (set ? !set.includes(e.cat) : e.cat !== TL_STATE.cat)) return false;
      if (TL_STATE.year !== "all" && String(e._yr) !== String(TL_STATE.year)) return false;
      if (TL_STATE.q) {
        const hay = `${e.title} ${e.role} ${e.org} ${e.venue} ${e.city} ${e.playwright || ""} ${e.date} ${e.cat}`.toLowerCase();
        if (!hay.includes(TL_STATE.q)) return false;
      }
      return true;
    };
    const card = (e) => {
      const t = eventThumb(e);
      const media = t
        ? `<div class="tl2-media"><img loading="lazy" src="${esc(t)}" alt="${esc(e.title)}"><span class="tl2-cat">${esc(e.cat)}</span></div>`
        : `<div class="tl2-media noimg"><span class="tl2-ph">${esc(String(e.title || "·").trim().charAt(0))}</span><span class="tl2-cat">${esc(e.cat)}</span></div>`;
      return `<article class="tl2-card ${e.milestone ? "mile" : ""}" data-i="${e._i}" tabindex="0" role="button" aria-label="${esc(e.title)}">
        ${media}
        <div class="tl2-body">
          <span class="tl2-date">${esc(e.date)}${e.milestone ? ` &nbsp;·&nbsp; <b class="tl2-mile">★ Milestone</b>` : ""}</span>
          <h3 class="tl2-title">${esc(e.title)}</h3>
          ${e.playwright ? `<span class="tl2-pw">by ${esc(e.playwright)}</span>` : ""}
          <span class="tl2-role">${esc(e.role)}</span>
          <span class="tl2-org">${esc(e.org)}${e.city ? " · " + esc(e.city) : ""}</span>
          <span class="tl2-view">Open the full record →</span>
        </div>
      </article>`;
    };
    const render = () => {
      const items = J.filter(matches);
      if (!items.length) { track.innerHTML = `<p class="lede center">No events match. Clear the filters or search to see everything.</p>`; return; }
      let html = "", curYr = null;
      items.forEach(e => { if (e._yr !== curYr) { curYr = e._yr; html += `<div class="tl2-yr"><span>${esc(curYr)}</span></div>`; } html += card(e); });
      track.innerHTML = html;
      $$(".tl2-card", track).forEach(el => {
        const open = () => openEventModal(J.find(x => x._i === +el.dataset.i));
        el.addEventListener("click", open);
        el.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); } });
      });
      revealObserve($$(".tl2-card", track));
    };

    $$("#timeline-filters button").forEach(b => b.addEventListener("click", () => {
      $$("#timeline-filters button").forEach(x => x.classList.remove("active")); b.classList.add("active");
      TL_STATE.cat = b.dataset.tf; render();
    }));
    $$("#tl-years button").forEach(b => b.addEventListener("click", () => {
      $$("#tl-years button").forEach(x => x.classList.remove("active")); b.classList.add("active");
      TL_STATE.year = b.dataset.y; render();
    }));
    const search = $("#tl-search");
    if (search) search.addEventListener("input", () => { TL_STATE.q = search.value.trim().toLowerCase(); render(); });
    render();
  }

  /* ---- Event modal gallery ---- */
  function galleryHTML(e) {
    const key = findEventKey(e.title);
    const m = key && window.EVENTMEDIA ? window.EVENTMEDIA[key] : null;
    if (m) {
      const all = [m.hero, ...(m.gallery || []), ...(m.bts || [])].filter(Boolean);
      if (all.length) return `<div class="em-shots">` + all.map(x =>
        `<figure class="em-shot" data-img="${esc(x.file)}" data-cap="${esc(x.caption)}"><img loading="lazy" src="${esc(x.file)}" alt="${esc(x.caption)}"></figure>`).join("") + `</div>`;
    }
    return "";
  }

  /* ---- Event modal (mini case study) ---- */
  function openEventModal(e) {
    const meta = [e.venue, e.city].filter(Boolean).join(", ");
    const body = `
      <span class="em-badge">${esc(e.cat)}</span>
      <h2>${esc(e.title)}</h2>
      ${e.playwright ? `<p class="em-pw">by ${esc(e.playwright)}</p>` : ""}
      <div class="em-meta">
        <div><span>Date</span>${esc(e.date)}</div>
        <div><span>Role</span>${esc(e.role)}</div>
        <div><span>Organisation</span>${esc(e.org)}</div>
        ${meta ? `<div><span>Venue</span>${esc(meta)}</div>` : ""}
      </div>
      ${e.significance ? `<p class="em-sig">${esc(e.significance)}</p>` : ""}
      ${e.doc ? `<img class="em-doc" src="${esc(e.doc)}" alt="${esc(e.docCap || e.title)}" data-img="${esc(e.doc)}" data-cap="${esc(e.docCap || e.title)}">
        <p class="em-doccap">${esc(e.docCap || "Supporting document")} · click to enlarge</p>` : ""}
      ${galleryHTML(e)}`;
    $("#emBody").innerHTML = body;
    const modal = $("#eventModal");
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    bindLightboxTargets();
  }
  (function initModal() {
    const modal = $("#eventModal");
    $("#emClose").addEventListener("click", () => closeModal());
    modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
    window.closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
  })();

  /* ---- Work grid ---- */
  function buildWork() {
    const grid = $("#work-grid"); if (!grid || !window.PRODUCTIONS) return;
    const render = (f) => {
      grid.innerHTML = window.PRODUCTIONS.filter(p => f === "all" || p.cat === f).map(p => {
        const img = p.img ? `<div class="card-img" style="background-image:url('${esc(p.img)}')"><span class="card-cat">${esc(p.cat)}</span></div>`
          : `<div class="card-img noimg"><span class="card-cat">${esc(p.cat)}</span><span class="ph">${esc(p.title)}</span></div>`;
        return `<article class="card" ${p.img ? `data-img="${esc(p.img)}" data-cap="${esc(p.title)} (${esc(p.playwright)}) · ${esc(p.venue)}"` : ""}>
          ${img}<div class="card-body"><h3>${esc(p.title)}</h3><div class="card-pw">${esc(p.playwright)}</div>
          <div class="card-meta">${esc(p.role)} · ${esc(p.year)} · ${esc(p.venue)}</div>
          <p class="card-note">${esc(p.note || "")}</p></div></article>`;
      }).join("");
      bindLightboxTargets();
    };
    $$("#filters button").forEach(b => b.addEventListener("click", () => {
      $$("#filters button").forEach(x => x.classList.remove("active")); b.classList.add("active"); render(b.dataset.f);
    }));
    render("all");
  }

  /* ---- The Work, In Motion · Now & Next (current / ongoing / forthcoming) ---- */
  function buildNowNext() {
    const grid = $("#nownext-grid"); if (!grid || !window.NOWNEXT) return;
    grid.innerHTML = window.NOWNEXT.map(v => {
      const thumb = v.img ? `<div class="mv-thumb" style="background-image:url('${esc(v.img)}')"></div>` : `<div class="mv-thumb noimg"></div>`;
      return `<article class="mv nn" data-cap="${esc(v.title)}">
        ${thumb}<div class="mv-veil"></div><span class="mv-soon">${esc(v.status)}</span>
        <div class="mv-body"><span class="mv-cat">${esc(v.cat)}</span><h3>${esc(v.title)}</h3>
        <div class="mv-meta">${esc(v.date)}</div><p class="mv-desc">${esc(v.desc || "")}</p></div></article>`;
    }).join("");
    $$(".mv.nn", grid).forEach((el, idx) => {
      const v = window.NOWNEXT[idx]; el.style.cursor = "pointer";
      el.addEventListener("click", () => {
        if (v.key) { const e = (window.JOURNEY || []).find(x => findEventKey(x.title) === v.key); if (e) { openEventModal(e); return; } }
        if (v.go) location.href = v.go;
      });
    });
  }

  /* ---- From the Archive · full-length productions + street-theatre repertoire ---- */
  function buildArchive() {
    const fg = $("#fullplays-grid");
    if (fg && window.FULLPLAYS) {
      const FP = window.FULLPLAYS.slice().sort((a, b) => b.year - a.year);
      fg.innerHTML = FP.map(p =>
        `<article class="fp" tabindex="0" role="button" aria-label="${esc(p.title)}, ${esc(p.playwright)}">
          <div class="fp-media"><img loading="lazy" src="${esc(p.img)}" alt="${esc(p.title)}"><span class="fp-badge">▶ Full play</span></div>
          <div class="fp-body"><h4>${esc(p.title)}</h4><span class="fp-pw">${esc(p.playwright)} · ${esc(p.year)}</span>
          <span class="fp-venue">${esc(p.venue)}</span><span class="fp-rec">${esc(p.rec)}</span>
          <span class="fp-go">Open gallery &amp; case study →</span></div></article>`).join("");
      $$(".fp", fg).forEach((el, idx) => {
        const p = FP[idx];
        const open = () => { const e = (window.JOURNEY || []).find(x => findEventKey(x.title) === p.key); if (e) openEventModal(e); };
        el.addEventListener("click", open);
        el.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); } });
      });
    }
    const sg = $("#street-grid");
    if (sg && window.JOURNEY) {
      const streets = window.JOURNEY.filter(e => e.cat === "street")
        .map(e => ({ ...e, _k: dateKey(e.date) })).sort((a, b) => b._k - a._k);
      sg.innerHTML = streets.map(e => {
        const key = findEventKey(e.title);
        const hasMedia = !!(key && window.EVENTMEDIA && window.EVENTMEDIA[key]);
        const img = e.doc || (hasMedia ? window.EVENTMEDIA[key].hero.file : "");
        const media = img ? `<img loading="lazy" src="${esc(img)}" alt="${esc(e.title)}">`
          : `<span class="st-ph">${esc(String(e.title || "·").trim().charAt(0))}</span>`;
        return `<article class="st" tabindex="0" role="button" aria-label="${esc(e.title)}">
          <div class="st-media ${img ? "" : "noimg"}">${media}<span class="st-soon">Coming soon</span></div>
          <div class="st-body"><h4>${esc(e.title)}</h4><span class="st-org">${esc(e.org)}</span>
          <span class="st-date">${esc(e.date)}${e.city ? " · " + esc(e.city) : ""}</span></div></article>`;
      }).join("");
      $$(".st", sg).forEach((el, idx) => {
        const e = streets[idx], key = findEventKey(e.title);
        const hasMedia = !!(key && window.EVENTMEDIA && window.EVENTMEDIA[key]);
        const open = () => {
          if (hasMedia) openEventModal(e);
          else if (e.doc) openGallery([{ src: e.doc, cap: `${e.title} (${e.date})` }], 0);
        };
        el.addEventListener("click", open);
        el.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); } });
      });
    }
  }

  /* ---- Portfolio · casting / editorial portraits (full-screen browsable gallery) ---- */
  function buildPortfolio() {
    const grid = $("#portfolio-grid"); if (!grid || !window.PORTFOLIO) return;
    grid.innerHTML = window.PORTFOLIO.map(p =>
      `<figure class="pf-item" data-img="${esc(p.img)}" data-cap="${esc(p.cap)}">
        <img loading="lazy" src="${esc(p.img)}" alt="${esc(p.cap)}">
        <figcaption><span class="pf-tag">${esc(p.tag || "")}</span><span class="pf-cap">${esc(p.cap)}</span></figcaption>
      </figure>`).join("");
    bindLightboxTargets();
  }

  /* ---- Poster archive ---- */
  function buildPosters() {
    const grid = $("#poster-grid"); if (!grid || !window.POSTERS) return;
    const getPosterDateKey = (p) => {
      if (p.date) return dateKey(p.date);
      const docPath = `poster-${p.n}.jpg`;
      let match = (window.JOURNEY || []).find(e => e.doc && e.doc.includes(docPath));
      if (!match) {
        const pKey = findEventKey(p.title);
        if (pKey) {
          match = (window.JOURNEY || []).find(e => findEventKey(e.title) === pKey);
        }
      }
      if (match) return dateKey(match.date);
      if (p.n === "01") return 201801;
      if (p.n === "05") return 201901;
      return yearNum(p.year) * 100 + 6;
    };
    const POS = window.POSTERS.slice().sort((a, b) => getPosterDateKey(b) - getPosterDateKey(a));
    const render = (f) => {
      grid.innerHTML = POS.filter(p => f === "all" || p.cat === f).map(p =>
        `<div class="poster" data-img="${esc(p.img)}" data-cap="${esc(p.title)} (${esc(p.year)}) · ${esc(p.role)}">
          <img loading="lazy" src="${esc(p.img)}" alt="${esc(p.title)} poster">
          <div class="pmeta"><b>${esc(p.title)}</b><span>${esc(p.year)} · ${esc(p.role)}</span></div></div>`).join("");
      bindLightboxTargets();
    };
    $$("#poster-filters button").forEach(b => b.addEventListener("click", () => {
      $$("#poster-filters button").forEach(x => x.classList.remove("active")); b.classList.add("active"); render(b.dataset.pf);
    }));
    render("all");
  }

  /* ---- Certificate archive ---- */
  function buildCertificates() {
    const grid = $("#cert-grid"); if (!grid || !window.CERTIFICATES) return;
    const CERTS = window.CERTIFICATES.slice().sort((a, b) => yearNum(b.year, b.title) - yearNum(a.year, a.title));
    const render = (f) => {
      grid.innerHTML = CERTS.filter(c => f === "all" || c.cat === f).map(c => {
        const cap = (c.title + (c.year ? " · " + c.year : ""));
        return `<figure class="cert" data-img="${esc(c.img)}" data-cap="${esc(cap)}">
          <div class="cert-thumb"><img loading="lazy" src="${esc(c.img)}" alt="${esc(c.title)}"></div>
          <figcaption><span class="cert-cat">${esc(c.cat)}</span>${esc(c.title)}</figcaption></figure>`;
      }).join("");
      bindLightboxTargets();
    };
    $$("#cert-filters button").forEach(b => b.addEventListener("click", () => {
      $$("#cert-filters button").forEach(x => x.classList.remove("active")); b.classList.add("active"); render(b.dataset.cf);
    }));
    render("all");
  }

  /* ---- Lightbox / Gallery ---- */
  let lb, lbImg, lbCap, lbDl, lbVideo, lbStage, lbPrev, lbNext, lbCount, lbThumbs;
  // Containers whose [data-img] children form one browsable gallery.
  const GAL_CONTAINERS = "#featured-grid,#bts-grid,#poster-grid,#cert-grid,#press-grid,#portfolio-grid,.em-shots,.ott-stills,#work-grid";
  let GAL = { items: [], i: 0 };
  function initLightbox() {
    lb = $("#lightbox"); lbImg = $("#lbImg"); lbCap = $("#lbCap"); lbDl = $("#lbDownload");
    lbVideo = $("#lbVideo"); lbStage = $(".lb-stage");
    lbPrev = $("#lbPrev"); lbNext = $("#lbNext"); lbCount = $("#lbCount"); lbThumbs = $("#lbThumbs");
    $("#lbClose").addEventListener("click", close);
    lb.addEventListener("click", e => { if (e.target === lb || e.target === lbStage) close(); });
    lbPrev.addEventListener("click", e => { e.stopPropagation(); step(-1); });
    lbNext.addEventListener("click", e => { e.stopPropagation(); step(1); });
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    });
    lbImg.addEventListener("click", e => { e.stopPropagation(); lbImg.classList.toggle("zoom"); });
    // swipe (touch)
    let tx = 0, ty = 0;
    lbStage.addEventListener("touchstart", e => { const t = e.changedTouches[0]; tx = t.clientX; ty = t.clientY; }, { passive: true });
    lbStage.addEventListener("touchend", e => {
      const t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    }, { passive: true });
    bindLightboxTargets();
  }
  function bindLightboxTargets() {
    $$("[data-img]").forEach(el => {
      if (el._b) return; el._b = true; el.style.cursor = "zoom-in";
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const container = el.closest(GAL_CONTAINERS);
        const nodes = container ? $$("[data-img]", container) : [el];
        const items = nodes.map(n => ({ src: n.dataset.img, cap: n.dataset.cap }));
        const i = Math.max(0, nodes.indexOf(el));
        openGallery(items, i);
      });
    });
  }
  function openGallery(items, i) {
    GAL.items = items.filter(x => x.src); GAL.i = Math.min(i, GAL.items.length - 1);
    if (!GAL.items.length) return;
    lbVideo.innerHTML = ""; lbVideo.style.display = "none"; lbStage.style.display = "";
    renderThumbs();
    showAt(GAL.i);
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
  }
  function showAt(i) {
    const n = GAL.items.length; GAL.i = (i + n) % n;
    const it = GAL.items[GAL.i];
    lbImg.classList.remove("zoom"); lbImg.src = it.src; lbImg.setAttribute("alt", it.cap || "Image preview");
    lbCap.textContent = it.cap || "";
    lbDl.href = it.src;
    lbDl.setAttribute("download", (it.cap || "document").replace(/[^a-z0-9]+/gi, "-").toLowerCase().slice(0, 60) + it.src.slice(it.src.lastIndexOf(".")));
    lbDl.style.display = "";
    const multi = n > 1;
    lbPrev.style.display = lbNext.style.display = multi ? "" : "none";
    lbThumbs.style.display = multi ? "" : "none";
    lbCount.style.display = multi ? "" : "none";
    lbCount.textContent = multi ? `${GAL.i + 1} of ${n}` : "";
    $$(".lb-thumb", lbThumbs).forEach((t, k) => {
      t.classList.toggle("active", k === GAL.i);
      if (k === GAL.i) t.scrollIntoView({ block: "nearest", inline: "center" });
    });
  }
  function step(d) { if (GAL.items.length > 1) showAt(GAL.i + d); }
  function renderThumbs() {
    lbThumbs.innerHTML = GAL.items.map((it, k) =>
      `<button class="lb-thumb" data-k="${k}" aria-label="Image ${k + 1}"><img loading="lazy" src="${esc(it.src)}" alt=""></button>`).join("");
    $$(".lb-thumb", lbThumbs).forEach(t => t.addEventListener("click", e => { e.stopPropagation(); showAt(+t.dataset.k); }));
  }
  function openVideo(url, cap, raw) {
    GAL.items = [];
    lbStage.style.display = "none"; lbDl.style.display = "none"; lbVideo.style.display = "flex";
    lbPrev.style.display = lbNext.style.display = "none"; lbThumbs.style.display = "none"; lbCount.style.display = "none";
    lbVideo.innerHTML = raw ? `<video src="${esc(url)}" controls autoplay playsinline preload="auto"></video>`
      : `<iframe src="${esc(url)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
    lbCap.textContent = cap || ""; lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
  }
  function close() {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    lbImg.src = ""; lbImg.classList.remove("zoom"); lbVideo.innerHTML = ""; GAL.items = [];
  }

  /* ---- Showreel (opens the modal video player; reliable on mobile + desktop) ---- */
  function initShowreel() {
    const play = e => { e.preventDefault(); openVideo("media/video/showreel.mp4", "My Theatre Showreel", true); };
    $$("[data-showreel]").forEach(el => {
      el.addEventListener("click", play);
      el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") play(e); });
    });
  }

  /* ---- Global search ---- */
  function initSearch() {
    const overlay = $("#search"), input = $("#searchInput"), out = $("#searchResults"); if (!overlay) return;
    const open = () => { overlay.classList.add("open"); overlay.setAttribute("aria-hidden", "false"); setTimeout(() => input.focus(), 50); };
    const close = () => { overlay.classList.remove("open"); overlay.setAttribute("aria-hidden", "true"); };
    $("#navSearch").addEventListener("click", open);
    $("#searchClose").addEventListener("click", close);
    overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); open(); } });
    const idx = [];
    (window.JOURNEY || []).forEach(e => idx.push({ t: e.title, s: `${e.role} · ${e.org} · ${e.date}`, k: "Journey", go: "#timeline" }));
    (window.PRODUCTIONS || []).forEach(p => idx.push({ t: p.title, s: `${p.playwright} · ${p.venue}`, k: "Production", go: "#timeline" }));
    (window.VIDEOS || []).forEach(v => idx.push({ t: v.title, s: `${v.cat} · ${v.event}`, k: "Media", go: "#watch" }));
    (window.POSTERS || []).forEach(p => idx.push({ t: p.title, s: `Poster · ${p.year}`, k: "Poster", go: "#posters" }));
    (window.CERTIFICATES || []).forEach(c => idx.push({ t: c.title, s: `${c.cat}${c.year ? " · " + c.year : ""}`, k: "Certificate", go: "#credentials" }));
    const hint = `<p class="sr-hint">Type at least two letters… (${idx.length} items indexed)</p>`;
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) { out.innerHTML = hint; return; }
      const hits = idx.filter(x => (x.t + " " + x.s).toLowerCase().includes(q)).slice(0, 50);
      out.innerHTML = hits.length ? hits.map(h => `<a class="sr-item" href="${h.go}"><span class="sr-k">${esc(h.k)}</span><span class="sr-t">${esc(h.t)}</span><span class="sr-s">${esc(h.s)}</span></a>`).join("")
        : `<p class="sr-hint">No matches for “${esc(q)}”.</p>`;
      $$(".sr-item", out).forEach(a => a.addEventListener("click", close));
    });
    out.innerHTML = hint;
  }

  /* ---- Contact form (mailto) ---- */
  function initContactForm() {
    const f = $("#contactForm"); if (!f) return;
    f.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(f);
      const subj = encodeURIComponent(d.get("subject") || `Enquiry from ${d.get("name")}`);
      const body = encodeURIComponent(`${d.get("message")}\n\n${d.get("name")} (${d.get("email")})`);
      window.location.href = `mailto:roshan77_ssd@jnu.ac.in?subject=${subj}&body=${body}`;
    });
  }

  /* ---- Nav + back to top ---- */
  function initNav() {
    const nav = $("#nav"), menu = $("#nav nav"), toggle = $("#navToggle");
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 60);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    toggle.addEventListener("click", () => menu.classList.toggle("show"));
    $$("#nav nav a").forEach(a => a.addEventListener("click", () => menu.classList.remove("show")));
  }
  function initToTop() {
    const b = $("#toTop"); if (!b) return;
    window.addEventListener("scroll", () => b.classList.toggle("show", window.scrollY > 700), { passive: true });
    b.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---- Reveal + counters ---- */
  let revealObs;
  function initReveal() {
    revealObs = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); } }), { threshold: .12 });
    revealObserve($$(".reveal"));
  }
  function revealObserve(els) { if (revealObs) els.forEach(el => revealObs.observe(el)); }
  function initCounters() {
    const els = $$(".stats b[data-count]"); if (!els.length) return;
    const obs = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count; let n = 0;
      const step = Math.max(1, Math.round(target / 40));
      const t = setInterval(() => { n += step; if (n >= target) { n = target; clearInterval(t); } el.textContent = n + "+"; }, 28);
      obs.unobserve(el);
    }), { threshold: .6 });
    els.forEach(el => obs.observe(el));
  }
})();
