"use strict";
const details = {
  de: {
    steps: {
      win: [
        [
          "Windows-Paket laden",
          "Hol dir die <a href='https://github.com/BockwurstWilly/doom-runner-releases/releases/latest/download/DoomRunner-Windows.zip'>ZIP-Datei</a> mit GZDoom, Freedoom und Doom Runner.",
        ],
        ["ZIP entpacken", "Klick mit der rechten Maustaste auf die ZIP-Datei und wähle „Alle extrahieren“."],
        [
          "Loslegen",
          "Öffne den entpackten Ordner und doppelklicke auf <code>Doom Runner.bat</code>. Findet der Starter keine Doom-II-Installation, startet er das Spiel mit Freedoom.",
        ],
      ],
      plus: [
        [
          "Doom II hinzufügen",
          "Entpacke das <a href='https://github.com/BockwurstWilly/doom-runner-releases/releases/latest/download/DoomRunner-Windows.zip'>Windows-Paket</a>. Kopiere <code>DOOM2.WAD</code> aus deinem Doom-II-Ordner neben <code>Doom Runner.bat</code>.",
        ],
        [
          "Brutal Doom laden",
          "Hol dir <a href='https://www.moddb.com/mods/brutal-doom'>Brutal Doom</a>. Leg die <code>.pk3</code>-Datei in denselben Ordner. Ihr Name muss mit <code>brutal</code> beginnen.",
        ],
        [
          "Mit beiden Mods starten",
          "Doppelklicke auf <code>Doom Runner.bat</code>. Das Skript lädt Brutal Doom automatisch mit.",
        ],
      ],
      pk3: [
        [
          "GZDoom vorbereiten",
          "Prüfe, ob du Doom II oder <a href='https://freedoom.github.io'>Freedoom</a> in <a href='https://github.com/ZDoom/gzdoom'>GZDoom</a> starten kannst.",
        ],
        [
          "Mod herunterladen",
          "Speichere <a href='https://github.com/BockwurstWilly/doom-runner-releases/releases/latest/download/DoomRunner.pk3'><code>DoomRunner.pk3</code></a>. Lass die Datei so, wie sie ist.",
        ],
        [
          "Mod laden",
          "Zieh <code>DoomRunner.pk3</code> auf <code>gzdoom.exe</code>. Falls GZDoom nachfragt, wähle Doom II oder Freedoom.",
        ],
      ],
    },
    faq: [
      [
        "Ist Doom Runner kostenlos? Brauche ich Doom II?",
        "Doom Runner ist kostenlos. Im Windows-Paket steckt das freie <a href='https://freedoom.github.io'>Freedoom</a>. Damit kannst du auch ohne Doom II direkt loslegen.",
      ],
      [
        "Wie steuere ich meinen Marine?",
        "Du läufst und schießt automatisch. Lenke mit dem linken Stick, der Maus, <kbd>A</kbd> und <kbd>D</kbd> oder den Pfeiltasten. Halte <kbd>LB</kbd>, <kbd>L1</kbd>, <kbd>F</kbd> oder die rechte Maustaste für Fokusfeuer. Lass los, um deinen Trupp aufzufächern.<br>Mit <kbd>A</kbd> auf dem Xbox-Pad oder <kbd>✕</kbd> auf dem PlayStation-Pad bestätigst du. <kbd>Y</kbd>, <kbd>△</kbd> oder die Leertaste starten den Lauf. Unter Optionen → Controller kannst du die Tastensymbole wechseln.",
      ],
      ["Bleibt mein Fortschritt erhalten?", "Ja. Behalte beim Update die Datei <code>DoomRunner.ini</code> im Spielordner. Sie enthält deinen Fortschritt und deine Einstellungen."],
      [
        "Kann ich die Sprache wechseln?",
        "Im Hauptmenü des Spiels kannst du jederzeit zwischen Deutsch und Englisch wechseln.",
      ],
      [
        "Wie spiele ich mit Brutal Doom?",
        "Doom II und Brutal Doom sind separat erhältlich. Kopiere deine <code>DOOM2.WAD</code> und die <code>.pk3</code> von <a href='https://www.moddb.com/mods/brutal-doom'>Brutal Doom</a> neben <code>Doom Runner.bat</code>. Der Dateiname der Mod muss mit <code>brutal</code> beginnen. Starte dann die BAT-Datei.",
      ],
      [
        "Credits und Lizenzen",
        "Doom Runner ist ein unabhängiges Fanprojekt von BockwurstWilly ohne Verbindung zu id Software oder Bethesda. Für die Mod gilt <a href='https://github.com/BockwurstWilly/doom-runner-releases/blob/main/LICENSE.md'>CC BY-NC 4.0</a>.<br>Das Windows-Paket enthält <a href='https://github.com/ZDoom/gzdoom'>GZDoom</a> (GPLv3) und <a href='https://freedoom.github.io'>Freedoom</a> (BSD). Die Rechte an Doom II und Brutal Doom liegen bei den jeweiligen Rechteinhabern.",
      ],
    ],
  },
  en: {
    steps: {
      win: [
        [
          "Download the Windows bundle",
          "Grab the <a href='https://github.com/BockwurstWilly/doom-runner-releases/releases/latest/download/DoomRunner-Windows.zip'>ZIP file</a> with GZDoom, Freedoom and Doom Runner.",
        ],
        ["Extract the ZIP", "Right-click the ZIP file, choose “Extract All” and pick a folder."],
        [
          "Jump in",
          "Open the extracted folder and double-click <code>Doom Runner.bat</code> to play. The launcher uses Freedoom if it cannot find Doom II.",
        ],
      ],
      plus: [
        [
          "Add Doom II",
          "Extract the <a href='https://github.com/BockwurstWilly/doom-runner-releases/releases/latest/download/DoomRunner-Windows.zip'>Windows bundle</a>. Copy <code>DOOM2.WAD</code> from your Doom II folder into the folder with <code>Doom Runner.bat</code>.",
        ],
        [
          "Get Brutal Doom",
          "Download <a href='https://www.moddb.com/mods/brutal-doom'>Brutal Doom</a>. Put its <code>.pk3</code> file in the same folder. The filename must start with <code>brutal</code>.",
        ],
        [
          "Launch both mods",
          "Double-click <code>Doom Runner.bat</code>. The script loads Brutal Doom automatically.",
        ],
      ],
      pk3: [
        [
          "Check your setup",
          "Make sure you can launch Doom II or <a href='https://freedoom.github.io'>Freedoom</a> with <a href='https://github.com/ZDoom/gzdoom'>GZDoom</a>.",
        ],
        [
          "Download the mod",
          "Save <a href='https://github.com/BockwurstWilly/doom-runner-releases/releases/latest/download/DoomRunner.pk3'><code>DoomRunner.pk3</code></a> and leave it packed.",
        ],
        [
          "Load the mod",
          "Drag <code>DoomRunner.pk3</code> onto <code>gzdoom.exe</code>. If prompted, choose Doom II or Freedoom.",
        ],
      ],
    },
    faq: [
      [
        "Is Doom Runner free? Do I need Doom II?",
        "Doom Runner is free. The Windows bundle includes <a href='https://freedoom.github.io'>Freedoom</a>, so you can jump straight in without owning Doom II.",
      ],
      [
        "How do I control my marine?",
        "Running and shooting are automatic. Steer with the left stick, mouse, <kbd>A</kbd> and <kbd>D</kbd> or the arrow keys. Hold <kbd>LB</kbd>, <kbd>L1</kbd>, <kbd>F</kbd> or the right mouse button to focus fire. Release to spread out.<br>Confirm with <kbd>A</kbd> on Xbox or <kbd>✕</kbd> on PlayStation. Start a run with <kbd>Y</kbd>, <kbd>△</kbd> or Space. Change button icons under Options → Controller.",
      ],
      ["Will I keep my progress?", "Yes. Keep <code>DoomRunner.ini</code> in your game folder when updating. It stores your progress and settings."],
      ["Can I change the language?", "Switch between English and German in the game’s main menu."],
      [
        "How do I play with Brutal Doom?",
        "Doom II and Brutal Doom are available separately. Put your <code>DOOM2.WAD</code> and the <code>.pk3</code> from <a href='https://www.moddb.com/mods/brutal-doom'>Brutal Doom</a> next to <code>Doom Runner.bat</code>. Make sure the mod filename starts with <code>brutal</code>, then run the BAT file.",
      ],
      [
        "Credits and licenses",
        "Doom Runner is an independent fan project by BockwurstWilly with no affiliation to id Software or Bethesda. The mod is licensed under <a href='https://github.com/BockwurstWilly/doom-runner-releases/blob/main/LICENSE.md'>CC BY-NC 4.0</a>.<br>The Windows bundle includes <a href='https://github.com/ZDoom/gzdoom'>GZDoom</a> (GPLv3) and <a href='https://freedoom.github.io'>Freedoom</a> (BSD). Doom II and Brutal Doom belong to their respective owners.",
      ],
    ],
  },
};

const copy = {
  de: {
    home: "Übersicht",
    install: "Installation",
    label: "Kostenlose GZDoom-Mod · v1.2.0",
    changes: "Neu in 1.2.0",
    highlights: "Längere Runs, Formationswechsel, Controller-Support und ein Raketenwerfer mit fünf Schuss.",
    hook: "Diese Fake-Werbung für Handyspiele?",
    pitch: "Jetzt kannst du sie zocken.",
    punch: "In DOOM.",
    media: "Trailer & Bilder",
    size: "ZIP, ca. 33 MB",
    mod: "Nur die Mod (.pk3)",
    f1: "Lenke mit Stick, Maus oder Tastatur. Dein Marine feuert automatisch.",
    squad: "Dein Trupp",
    f2: "Halte LB oder L1, um das Feuer deiner Marines zu bündeln.",
    hordes: "Horden & Bosse",
    f3: "Fünf Raketen für die Horde. Danach hast du deine alte Waffe zurück.",
    gallery: "Galerie öffnen",
    watch: "Trailer ansehen (EN)",
    pack: "Komplettpaket",
    packbody: "Enthält GZDoom, Freedoom und die Mod. Entpacke die ZIP-Datei und starte Doom Runner.bat.",
    guide: "Zur Anleitung",
    forgz: "Für GZDoom",
    only: "Nur die Mod",
    modbody:
      "Du hast schon GZDoom und eine passende Spieldatei? Dann reicht die einzelne .pk3 für dein Setup.",
    tip: "Lust auf mehr Blut?",
    extra: "Probier Doom Runner mit Doom II und Brutal Doom. Beide sind separat erhältlich.",
    controls: "Steuerung",
    credits: "Credits & Lizenzen",
    prev: "Vorheriges Bild",
    next: "Nächstes Bild",
    photos: [
      [
        "Run & Gun",
        "Dein Marine läuft und schießt automatisch. Steuere nach links und rechts und lass die Fässer mitten in der Horde explodieren.",
        "Der Trupp sprengt eine Gruppe Zombies in die Luft.",
      ],
      [
        "Upgrade-Tore",
        "Schieß auf ein Tor, um den Bonus zu erhöhen. Hier bringt dir das grüne Tor mehr Reichweite für deine Waffe.",
        "Ein grünes Tor erhöht die Reichweite um zwei Punkte.",
      ],
      [
        "Horden & Bosse",
        "Baller dich durch die Zombies, sammle Seelen und rüste dich für den nächsten Boss. Mit Brutal Doom wird es besonders blutig.",
        "Doom Runner mit Brutal Doom und zwei Toren für Verstärkung und Gesundheit.",
      ],
      [
        "Dein Trupp",
        "In breiter Formation deckst du mehrere Spuren ab. Halte LB, L1, F oder die rechte Maustaste, um einen Boss gezielt unter Feuer zu nehmen.",
        "Ein Trupp blauer Marines rückt auf zwei grüne Tore vor.",
      ],
    ],
  },
  en: {
    home: "Overview",
    install: "How to play",
    label: "Free GZDoom mod · v1.2.0",
    changes: "New in 1.2.0",
    highlights: "Longer runs, squad formations, controller support and a five-shot rocket launcher.",
    hook: "You know those fake mobile game ads?",
    pitch: "Now you can play one.",
    punch: "In DOOM.",
    media: "Trailer & shots",
    size: "ZIP, about 33 MB",
    mod: "Mod only (.pk3)",
    f1: "Steer with a stick, mouse or keyboard. Your marine fires automatically.",
    squad: "Build your squad",
    f2: "Recruit marines and hold LB or L1 to focus their fire.",
    hordes: "Hordes & bosses",
    f3: "Fire five rockets into the horde, then switch back automatically.",
    gallery: "Open gallery",
    watch: "Watch trailer",
    pack: "Full bundle",
    packbody:
      "Includes GZDoom, Freedoom and the mod. Extract the ZIP and open Doom Runner.bat.",
    guide: "Setup guide",
    forgz: "For GZDoom",
    only: "Mod only",
    modbody: "Already have GZDoom and a compatible game file? Just grab the standalone .pk3 for your setup.",
    tip: "Want the full experience?",
    extra: "Play with Doom II and Brutal Doom. Both are available separately.",
    controls: "Controls",
    credits: "Credits & licenses",
    prev: "Previous screenshot",
    next: "Next screenshot",
    photos: [
      [
        "Run & Gun",
        "Your marine runs and fires automatically. Steer left and right to blow up barrels in the middle of the horde.",
        "The squad blasts a group of zombies.",
      ],
      [
        "Upgrade gates",
        "Shoot a gate to boost its bonus. Run through this green gate to extend the range of your weapon.",
        "A green gate adds two points to weapon range.",
      ],
      [
        "Hordes & bosses",
        "Blast through zombies, collect souls and gear up for the next boss. Add Brutal Doom for extra gore.",
        "An encounter in Brutal Doom with gates for reinforcements and health.",
      ],
      [
        "Build your squad",
        "Spread out to cover multiple lanes. Hold LB, L1, F or the right mouse button to concentrate your fire on a boss.",
        "A squad of marines in blue advances toward two green gates.",
      ],
    ],
  },
};

const root = document.getElementById("doom-runner");
const one = (s) => root.querySelector(s),
  all = (s) => Array.from(root.querySelectorAll(s));
const screens = all("[data-screen]").map((el) => el.dataset.screen);
const photos = all(".dr-grid img");
all(".dr-grid button").forEach((el) => {
  const duplicate = el.cloneNode(true);
  duplicate.querySelector("svg").remove();
  one(".dr-thumbs").append(duplicate);
});
const state = { lang: "de", screen: "home", index: 0, method: "win", pkg: "win", faq: 0 };
// Short, shareable URLs, with browser back/forward support.
const routes = { home: "", play: "gameplay", install: "installation", download: "download", faq: "faq" };
function restorePage() {
  const name = location.hash.slice(1);
  const screen = screens.find((key) => routes[key] === name) || "home";
  const saved = history.state;
  state.screen = screen;
  if (saved?.screen === screen) {
    if (["win", "pk3", "plus"].includes(saved.method)) state.method = saved.method;
    if (["win", "pk3"].includes(saved.pkg)) state.pkg = saved.pkg;
    if (Number.isInteger(saved.index) && photos[saved.index]) state.index = saved.index;
    if (Number.isInteger(saved.faq) && saved.faq >= -1 && saved.faq < 6) state.faq = saved.faq;
  }
  render();
}
function persist() {
  const anchor = routes[state.screen];
  const url = location.pathname + location.search + (anchor ? "#" + anchor : "");
  const entry = {
    screen: state.screen,
    method: state.method,
    pkg: state.pkg,
    index: state.index,
    faq: state.faq,
  };
  if (location.protocol !== "file:") {
    if (location.hash.slice(1) === anchor) history.replaceState(entry, "", url);
    else history.pushState(entry, "", url);
  }
}
function setLanguage(lang) {
  state.lang = lang;
  try {
    localStorage.setItem("doom-runner-language", lang);
  } catch {}
  render();
}
function showLinks() {
  all("a").forEach((el) => {
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });
}
function paintPhoto() {
  const i = state.index,
    t = copy[state.lang],
    entry = t.photos[i];
  one("#dr-current").src = photos[i].src;
  one("#dr-current").alt = entry[2];
  one("#dr-number").textContent = "0" + (i + 1) + " / 04";
  one("#dr-scene").textContent = entry[0];
  one("#dr-story").textContent = entry[1];
  all("[data-slide]").forEach((el) => el.setAttribute("aria-label", +el.dataset.slide > 0 ? t.next : t.prev));
  all(".dr-grid button,.dr-thumbs button").forEach((el) => {
    const j = +el.dataset.shot;
    el.setAttribute("aria-label", t.photos[j][0] + " · " + (j + 1) + " / 4");
    if (el.closest(".dr-thumbs") && j === i) el.setAttribute("aria-current", "true");
    else el.removeAttribute("aria-current");
  });
}
function paintSteps() {
  all("[data-method]").forEach((el) =>
    el.setAttribute("aria-pressed", String(el.dataset.method === state.method)),
  );
  const panel = one(".dr-steps");
  panel.replaceChildren();
  details[state.lang].steps[state.method].forEach(([title, desc], i) => {
    const el = document.createElement("article");
    el.innerHTML = "<span>0" + (i + 1) + "</span><div><h3>" + title + "</h3><p>" + desc + "</p></div>";
    panel.append(el);
  });
  showLinks();
}
function updateAnswers() {
  all("[data-question]").forEach((el, i) => {
    const active = i === state.faq;
    el.setAttribute("aria-expanded", String(active));
    el.nextElementSibling.hidden = !active;
  });
}
function paintQuestions() {
  const panel = one(".dr-questions");
  panel.replaceChildren();
  details[state.lang].faq.forEach(([title, body], i) => {
    const el = document.createElement("article");
    el.innerHTML =
      '<button data-question="' +
      i +
      '" class="dr-question" aria-controls="dr-answer-' +
      i +
      '">' +
      title +
      '</button><p id="dr-answer-' +
      i +
      '">' +
      body +
      "</p>";
    panel.append(el);
  });
  updateAnswers();
}
function paintScreen() {
  const featured = one("[data-choice=" + state.pkg + "]");
  if (featured !== featured.parentNode.firstElementChild) featured.parentNode.prepend(featured);
  all("[data-screen]").forEach((el) => (el.hidden = el.dataset.screen !== state.screen));
  all("nav [data-go]").forEach((el) => {
    if (el.dataset.go === state.screen) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  all("[data-choice]").forEach((el) => {
    const active = state.pkg === el.dataset.choice;
    el.toggleAttribute("data-featured", active);
    const cta = el.querySelector(".dr-action");
    cta.classList.toggle("dr-main", active);
    cta.classList.toggle("dr-alt", !active);
  });
}
function render() {
  document.documentElement.lang = root.lang = state.lang;
  one(".dr-hero").setAttribute("aria-label", state.lang === "de" ? "Titelbild" : "Cover art");
  one(".dr-logo-button").setAttribute(
    "aria-label",
    state.lang === "de" ? "Doom Runner – Original-Logo umschalten" : "Doom Runner – Toggle original logo",
  );
  all("[data-lang]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.lang === state.lang)));
  all("[data-text]").forEach((el) => (el.textContent = copy[state.lang][el.dataset.text]));
  photos.forEach((el, i) => (el.alt = copy[state.lang].photos[i][2]));
  paintPhoto();
  paintQuestions();
  paintSteps();
  paintScreen();
}
function changePhoto(delta) {
  state.index = (state.index + delta + photos.length) % photos.length;
  paintPhoto();
  persist();
}
function go(screen, trigger) {
  const last = state.screen;
  state.screen = screen;
  paintScreen();
  if (last !== screen || trigger?.closest("footer")) {
    const next = screen === "home" ? one("nav [data-go=home]") : one("[data-screen=" + screen + "] .dr-back");
    if (!trigger?.closest("nav")) next.focus({ preventScroll: true });
    const box = root.getBoundingClientRect();
    if (box.top < 0 || trigger?.closest(".dr-shots,footer,.dr-band"))
      root.scrollIntoView({ block: "start", behavior: "instant" });
  }
}
root.addEventListener("click", (event) => {
  const el = event.target.closest("button");
  if (!el) return;
  const d = el.dataset;
  if (d.lang) {
    setLanguage(d.lang);
  } else if (d.shot != null) {
    state.index = +d.shot;
    paintPhoto();
    go("play", el);
  } else if (d.slide) {
    changePhoto(+d.slide);
    return;
  } else if (d.method) {
    state.method = d.method;
    paintSteps();
  } else if (d.question != null) {
    state.faq = state.faq === +d.question ? -1 : +d.question;
    updateAnswers();
  } else if (d.go) {
    if (d.go === "download")
      state.pkg = d.pkg || (state.screen === "install" && state.method === "pk3" ? "pk3" : "win");
    if (d.mode) {
      state.method = d.mode;
      paintSteps();
    }
    if (d.faq != null) {
      state.faq = +d.faq;
      updateAnswers();
    }
    go(d.go, el);
  }
  persist();
});
root.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === "Escape" && state.screen !== "home") {
    event.preventDefault();
    go("home");
    persist();
  }
  if (state.screen !== "play") return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    changePhoto(event.key === "ArrowLeft" ? -1 : 1);
  }
});
let start;
one(".dr-full").addEventListener(
  "touchstart",
  (e) => {
    start = e.touches[0];
  },
  { passive: true },
);
one(".dr-full").addEventListener(
  "touchend",
  (e) => {
    if (!start) return;
    const end = e.changedTouches[0],
      dx = end.clientX - start.clientX,
      dy = end.clientY - start.clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) changePhoto(dx < 0 ? 1 : -1);
    start = null;
  },
  { passive: true },
);

let seed = 123456,
  chips = "";
function rng() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
for (let i = 0; i < 2550; i++) {
  const x = (rng() * 418) | 0,
    y = (rng() * 221) | 0,
    w = Math.ceil(Math.pow(rng(), 5) * 3),
    h = rng() < 0.13 ? 2 : 1;
  chips += "M" + x + " " + y + "h" + w + "v" + h + "h-" + w + "Z";
  if (i % 42 === 0) chips += "M" + x + " " + y + "l" + (2 + Math.floor(rng() * 12)) + " -3 -4 2 -6 3Z";
}
one("#dr-chips").setAttribute("d", chips);

// Match the visitor's language on first visit. The DE / EN switch takes precedence.
state.lang = navigator.language?.toLowerCase().startsWith("de") ? "de" : "en";
try {
  const saved = localStorage.getItem("doom-runner-language");
  if (saved === "de" || saved === "en") state.lang = saved;
} catch {}
restorePage();
window.addEventListener("popstate", restorePage);

one(".dr-logo-button").addEventListener("click", () => {
  const previous = one(".dr-logo img").hidden;
  one(".dr-logo img").hidden = !previous;
  one(".dr-logo svg").toggleAttribute("hidden", previous);
  one(".dr-logo-button").setAttribute("aria-pressed", String(previous));
});

// Keep the project's original counter, including both release downloads.
fetch("https://api.github.com/repos/BockwurstWilly/doom-runner-releases/releases?per_page=100")
  .then((response) => (response.ok ? response.json() : []))
  .then((releases) => {
    const count = releases
      .flatMap((r) => r.assets || [])
      .reduce((sum, a) => sum + (a.download_count || 0), 0);
    if (count > 0) {
      one("#dl").textContent = String(count);
      one("#dl").hidden = false;
    }
  })
  .catch(() => {});
