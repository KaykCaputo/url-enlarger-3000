const phrases = [
  "and-it-keeps-going",
  "this-was-a-terrible-idea",
  "why-are-you-still-clicking",
  "this-url-is-now-sentient",
  "it-refuses-to-stop",
  "you-could-have-closed-the-tab",
  "this-is-your-life-now",
  "it-just-keeps-growing",
  "no-one-can-stop-this",
  "even-the-browser-is-concerned",
  "this-should-have-been-a-shortener",
  "congratulations-you-made-it-worse",
  "it-learned-your-patterns",
  "there-is-no-safe-length",
  "the-parameter-count-is-angry",
  "entropy-is-winning",
  "the-link-became-a-crowbar",
  "this-hash-is-crying",
  "stop-feeding-it-clicks",
  "browser-fan-speed-intensifies",
  "url-has-its-own-agenda",
  "you-opened-the-chaos-portal",
  "query-strings-gone-rogue",
  "it-is-growing-fangs",
  "metrics-team-is-horrified",
  "you-clicked-past-reason"
];

const tickerMessages = [
  "THIS WILL NEVER STOP",
  "YOU DID THIS",
  "IT KEEPS GROWING",
  "WHY ARE YOU STILL CLICKING",
  "THIS IS YOUR FAULT",
  "NO ESCAPE",
  "THE URL IS ALIVE",
  "STOP CLICKING (YOU WON'T)",
  "THIS IS POINTLESS",
  "AND YET YOU CONTINUE",
  "YOUR HISTORY TAB IS NERVOUS",
  "THE PARAMETERS MULTIPLY",
  "REALITY NEEDS A RESTART",
  "THE HASH HAS FEELINGS",
  "THIS IS A BAD BENCHMARK",
  "LINK SIZE APPROACHING ORBIT",
  "NOBODY ASKED FOR THIS",
  "IT HAS BECOME SELF-AWARE",
  "YOUR CLIPBOARD FEARS YOU",
  "THIS TOOL IS PURE REGRET",
  "THE URL DEMANDS MORE",
  "YOU ARE FEEDING THE MONSTER",
  "DETERMINISM LEFT THE CHAT",
  "THIS IS NOW PERFORMANCE ART"
];

const chaosMessages = [
  "THIS IS FINE",
  "THIS IS GETTING BAD",
  "STOP NOW",
  "BROWSER IS PANICKING",
  "YOU BROKE REALITY",
  "NO RETURN",
  "TIME IS A FLAT QUERY STRING",
  "EVERY CLICK COSTS A DIMENSION",
  "THE TAB HAS BECOME A BOSS FIGHT",
  "THE URL NOW PAYS RENT",
  "CONGRATS YOU INVENTED DIGITAL SPAGHETTI",
  "THE CLIPBOARD FILED A COMPLAINT",
  "YOU ARE NOW FRIENDS WITH CHAOS",
  "THIS IS NO LONGER A LINK",
  "THE HASH SUMMONED SOMETHING"
];

const floatingWords = [
  "WHY",
  "OOPS",
  "CHAOS",
  "LONGER",
  "REGRET",
  "SPAGHETTI",
  "NOPE",
  "PANIC",
  "AGAIN",
  "WILDER",
  "UNHINGED",
  "ABSURD",
  "MAXED",
  "OVERLOAD"
];

const dom = {
  input: document.getElementById("inputUrl"),
  output: document.getElementById("outputUrl"),
  counter: document.getElementById("counter"),
  message: document.getElementById("message"),
  track: document.getElementById("tickerTrack")
};

function randomString(length = 16) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function randomPhrase() {
  return randomItem(phrases);
}

function appendChaosParams(url) {
  url.searchParams.append("utm_source", "definitely_not_tracking");
  url.searchParams.append("utm_medium", "overengineered_solution");
  url.searchParams.append("session_id", randomString(64));
  url.searchParams.append("tracking_token", randomString(64));
  url.searchParams.append("cache_bust", String(Date.now()));
  url.searchParams.append("note", "this_was_a_bad_idea");
  url.searchParams.append("chaos_index", randomString(12));
  url.searchParams.append("debug_mode", randomItem(["on", "over_on", "impossibly_on"]));
  url.searchParams.append("latency_budget", randomString(10));
  url.searchParams.append("panic_level", String(Math.floor(Math.random() * 99999)));
  url.searchParams.append("crumbs", randomString(32));
  url.searchParams.append("echo", randomString(18));
}

function mutateHash(url) {
  const currentHash = url.hash.replace("#", "");
  const extra = `${randomPhrase()}-${randomPhrase()}-${randomString(8)}`;
  url.hash = currentHash ? `${currentHash}-${extra}` : extra;
}

function chaosBurst(baseLength) {
  const amount = Math.max(3, Math.min(16, Math.floor(baseLength / 180) + 3));
  for (let i = 0; i < amount; i += 1) {
    spawnFloatingText();
  }
}

function enlarge() {
  const input = dom.input.value.trim();

  try {
    const url = new URL(input);

    appendChaosParams(url);
    mutateHash(url);

    const result = url.toString();
    dom.output.value = result;

    updateMeta(result.length);
    chaosBurst(result.length);
  } catch {
    dom.output.value = "invalid url";
    updateMeta(0);
  }
}

function updateMeta(length) {
  dom.counter.textContent = `${length} CHARACTERS`;

  if (length === 0) {
    dom.message.textContent = "INVALID URL, CHAOS HAS NOWHERE TO LIVE";
  } else if (length < 200) {
    dom.message.textContent = chaosMessages[0];
  } else if (length < 500) {
    dom.message.textContent = chaosMessages[1];
  } else if (length < 1000) {
    dom.message.textContent = chaosMessages[2];
  } else if (length < 2000) {
    dom.message.textContent = chaosMessages[3];
  } else if (length < 5000) {
    dom.message.textContent = chaosMessages[4];
  } else {
    dom.message.textContent = randomItem(chaosMessages.slice(5));
  }

  const duration = Math.max(3.5, 18 - length / 750);
  dom.track.style.animationDuration = `${duration}s`;
}

async function copyOutput() {
  const text = dom.output.value;
  if (!text) {
    dom.message.textContent = "NOTHING TO COPY, PRESS MAKE IT WORSE";
    return;
  }

  let copied = false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    temp.setSelectionRange(0, temp.value.length);
    copied = document.execCommand("copy");
    temp.remove();
  }

  dom.message.textContent = copied
    ? "COPIED SUCCESSFULLY, USE WITH QUESTIONABLE RESPONSIBILITY"
    : "COPY FAILED, TRY AGAIN";

  if (copied) {
    chaosBurst(Math.max(800, text.length));
  }
}

function again() {
  const current = dom.output.value;
  if (current) {
    dom.input.value = current;
    enlarge();
  } else {
    dom.message.textContent = "THERE IS NO MONSTER TO GROW YET";
  }
}

function spawnFloatingText() {
  const el = document.createElement("div");
  el.className = "floating";
  el.style.setProperty("--x-start", `${Math.floor(Math.random() * 60 - 30)}vw`);
  el.style.setProperty("--x-end", `${Math.floor(Math.random() * 80 - 40)}vw`);
  el.style.left = `${Math.floor(Math.random() * 100)}vw`;
  el.textContent = randomItem(floatingWords);
  document.body.appendChild(el);
  window.setTimeout(() => el.remove(), 6400);
}

function initTicker() {
  let content = "";
  for (let i = 0; i < 40; i += 1) {
    content += `<span>${randomItem(tickerMessages)}</span>`;
  }
  dom.track.innerHTML = content + content;
}

window.enlarge = enlarge;
window.again = again;
window.copyOutput = copyOutput;

initTicker();
updateMeta(0);
