// The home page's moving parts. Without this file every word and picture is still there.
(() => {
  const all = (selector, from = document) => [...from.querySelectorAll(selector)];
  const one = (selector, from = document) => from.querySelector(selector);

  /** Puts new words in a speech bubble and lets it arrive again. */
  const say = (bubble, words) => {
    bubble.textContent = words;
    bubble.classList.remove("new");
    void bubble.offsetWidth;
    bubble.classList.add("new");
  };

  // Frank greets people by their own clock, and has something to say when he is tapped.
  const greeting = one("#greeting");
  const hour = new Date().getHours();
  const hello = hour >= 5 && hour < 12 ? "Good morning." : hour >= 12 && hour < 17 ? "Good afternoon." : hour >= 17 && hour < 21 ? "Good evening." : "Up late too?";
  const lines = [`${hello}\nWhat’s acting up?`, "The printer again?\nI’m ready.", "No such thing as\na silly question.", "Yes, I’ll wait while\nyou find the remote.", "Off and on again?\nJust checking.", "Go on, press the\ngreen button."];
  let line = 0;
  say(greeting, lines[0]);
  one(".frank-tap").addEventListener("click", () => { line = (line + 1) % lines.length; say(greeting, lines[line]); });

  // The header gets its glass once the page moves under it.
  const header = one(".site-header");
  new IntersectionObserver(([entry]) => header.classList.toggle("away", !entry.isIntersecting), { rootMargin: "40px 0px 0px" }).observe(one("#top"));

  // The phone beside the three moments of a call shows the one being read.
  const shown = one("[data-shown]");
  const moments = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) shown.dataset.shown = entry.target.dataset.moment;
  }, { rootMargin: "-48% 0px -48% 0px" });
  all(".moment").forEach((moment) => moments.observe(moment));

  // Frank steps up when his scene comes into view.
  const arrivals = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("seen"); arrivals.unobserve(entry.target); }
  }, { threshold: 0.35 });
  all(".board").forEach((board) => arrivals.observe(board));

  // The four scenes people can play with. Each part names the steps it belongs to in data-at.
  for (const board of all("[data-says]")) {
    const says = JSON.parse(board.dataset.says);
    const steps = Number(board.dataset.steps);
    const bubble = one(".says", board);
    let step = 0;
    const show = (next) => {
      const from = document.activeElement;
      const line = says[next] ?? "";
      const spoken = says[step] ?? "";
      step = next;
      for (const part of all("[data-at]", board)) part.hidden = !part.dataset.at.split(" ").includes(String(step));
      board.classList.toggle("on", step === steps - 1);
      bubble.hidden = !line;
      if (line && line !== spoken) say(bubble, line);
      // The button that was just pressed may be gone. Keep the keyboard in the scene.
      if (board.contains(from) && from.closest("[hidden]")) one("button:not([hidden] *, [hidden])", board)?.focus({ preventScroll: true });
    };
    board.addEventListener("click", (event) => {
      const go = event.target.closest("[data-go]")?.dataset.go;
      if (go === "next") show((step + 1) % steps);
      else if (go === "back") show(Math.max(0, step - 1));
      else if (go) show(Number(go));
    });
  }

  // New tools: press one and Frank answers, a word at a time.
  const answer = one(".answer");
  const words = one("#answer");
  let quiet = 0;
  const talk = (button) => {
    all(".tool").forEach((tool) => tool.setAttribute("aria-pressed", String(tool === button)));
    const spoken = button.dataset.answer.split(" ");
    words.replaceChildren(...spoken.flatMap((word, at) => {
      const span = document.createElement("span");
      span.style.setProperty("--n", at);
      span.textContent = word;
      return at ? [" ", span] : [span];
    }));
    words.classList.remove("new");
    void words.offsetWidth;
    words.classList.add("new");
    answer.classList.add("talking");
    window.clearTimeout(quiet);
    quiet = window.setTimeout(() => answer.classList.remove("talking"), spoken.length * 75 + 900);
  };
  all(".tool").forEach((tool) => tool.addEventListener("click", () => talk(tool)));
})();
