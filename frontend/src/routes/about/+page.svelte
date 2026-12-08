<script>
  let { data } = $props();
  const { mission, history } = data;

  import Header from "$lib/components/Header.svelte";
  import horizon from "$lib/Images/earth_horizon.jpg";

  // Nerd Font glyphs
  const icons = {
    telescope: "\u{F0B4E}",
    rocket: "\u{F0463}",
    history: "\u{F02DA}",
    chevron: "\u{F0140}",
    arrow: "\u{F0142}",
  };

  const story = [
    { ...mission, icon: icons.rocket },
    { ...history, icon: icons.history },
  ];

  const bodies = [
    { name: "Constellations", href: "/constellations", icon: "\u{E370}" },
    { name: "Galaxies", href: "/galaxies", icon: "\u{E243}" },
    { name: "Stars", href: "/stars", icon: "\u{EB59}" },
    { name: "Planets", href: "/planets", icon: "\u{E22E}" },
    { name: "Satellites", href: "/satellites", icon: "\u{F0471}" },
    { name: "Comets", href: "/comets", icon: "\u{E26D}" },
    { name: "Asteroids", href: "/asteroids", icon: "\u{F0018}" },
    { name: "Meteorites", href: "/meteorites", icon: "\u{EF23}" },
    { name: "Meteor Showers", href: "/meteor_showers", icon: "\u{F0629}" },
  ];

  // Seeded so the server and browser render the same starfield
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stars = Array.from({ length: 70 }, () => ({
    x: random() * 100,
    y: random() * 100,
    size: 1 + random() * 2,
    delay: random() * 4,
    duration: 2 + random() * 3,
  }));

  // Fade elements in as they scroll into view
  function reveal(node) {
    node.classList.add("reveal");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return { destroy: () => observer.disconnect() };
  }
</script>

<main>
  <section id="hero">
    <div class="backdrop" style="background-image: url({horizon})"></div>
    <div class="starfield" aria-hidden="true">
      {#each stars as star}
        <span
          style="left: {star.x}%; top: {star.y}%; width: {star.size}px; height: {star.size}px; animation-delay: {star.delay}s; animation-duration: {star.duration}s"
        ></span>
      {/each}
    </div>

    <div class="breadcrumbs"><Header /></div>

    <div class="hero-content">
      <p class="prompt"><span class="icon">{icons.telescope}</span> ~/about<span class="cursor">_</span></p>
      <h1>About Odyssey</h1>
      <p class="tagline">To infinity and beyond!</p>
    </div>

    <a href="#story" class="scroll-cue" aria-label="Scroll to content">{icons.chevron}</a>
  </section>

  <section id="story">
    {#each story as { header, text, icon }, i}
      <article class="card" use:reveal style="--i: {i}">
        <span class="card-icon">{icon}</span>
        <h2>{header}</h2>
        <p>{text}</p>
      </article>
    {/each}
  </section>

  <section id="explore">
    <h2 use:reveal>What you can explore</h2>
    <div class="grid">
      {#each bodies as body, i}
        <a href={body.href} class="tile" use:reveal style="--i: {i}">
          <span class="tile-icon">{body.icon}</span>
          <span class="tile-name">{body.name}</span>
          <span class="tile-arrow">{icons.arrow}</span>
        </a>
      {/each}
    </div>
  </section>
</main>

<style>
  main {
    --accent: rgb(2, 227, 2);
    --accent-glow: rgba(2, 227, 2, 0.35);
    --border: #222;
    background-color: black;
    color: white;
  }

  /* Hero */
  #hero {
    position: relative;
    height: 75vh;
    min-height: 26em;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  .backdrop {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    animation: drift 30s ease-in-out infinite alternate;
  }

  #hero::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.35) 45%, #000 100%);
  }

  .starfield {
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  .starfield span {
    position: absolute;
    border-radius: 50%;
    background: white;
    opacity: 0.2;
    animation: twinkle ease-in-out infinite alternate;
  }

  .breadcrumbs {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2;
    text-align: left;
  }

  .breadcrumbs :global(header) {
    background: transparent;
  }

  .hero-content {
    position: relative;
    z-index: 2;
    padding: 0 1em;
    animation: rise 1s ease-out both;
  }

  .prompt {
    color: var(--accent);
    font-weight: 300;
    letter-spacing: 0.05em;
    margin-bottom: 0.5em;
  }

  .cursor {
    animation: blink 1s steps(1) infinite;
  }

  h1 {
    font-size: clamp(2.5em, 8vw, 5em);
    font-weight: 900;
    margin: 0;
    background: linear-gradient(#ffffff, #8f8b8b);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .tagline {
    margin-top: 0.75em;
    font-weight: 200;
    font-size: 1.2em;
    color: #ccc;
  }

  .scroll-cue {
    position: absolute;
    bottom: 1.5em;
    z-index: 2;
    font-size: 2em;
    color: white;
    opacity: 0.7;
    animation: bob 2s ease-in-out infinite;
  }

  .scroll-cue:hover {
    opacity: 1;
    color: var(--accent);
  }

  /* Mission & history */
  #story {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 22em), 1fr));
    gap: 1.5em;
    width: 100%;
    max-width: 70em;
    margin: 0 auto;
    padding: 3em 1.5em;
  }

  .card {
    position: relative;
    padding: 2em;
    border: 1px solid var(--border);
    border-radius: 1em;
    background: linear-gradient(160deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01));
    transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
  }

  .card:hover {
    border-color: var(--accent);
    box-shadow: 0 0 2em -0.5em var(--accent-glow);
    transform: translateY(-0.25em);
  }

  .card-icon {
    display: inline-grid;
    place-items: center;
    width: 2.4em;
    height: 2.4em;
    font-size: 1.4em;
    border-radius: 50%;
    color: var(--accent);
    background: rgba(2, 227, 2, 0.1);
    margin-bottom: 0.75em;
  }

  .card h2 {
    font-weight: 600;
    font-size: 2em;
    color: var(--accent);
    border-bottom: 0.05em dashed #333;
    padding-bottom: 0.3em;
  }

  .card p {
    color: #ccc;
    line-height: 1.7;
    margin: 0;
  }

  /* Explore grid */
  #explore {
    width: 100%;
    max-width: 70em;
    margin: 0 auto;
    padding: 1em 1.5em 4em;
  }

  #explore h2 {
    font-weight: 600;
    font-size: 2em;
    margin-bottom: 1em;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 13em), 1fr));
    gap: 1em;
  }

  .tile {
    display: flex;
    align-items: center;
    gap: 0.8em;
    padding: 1.1em 1.2em;
    border: 1px solid var(--border);
    border-radius: 0.75em;
    color: white;
    font-weight: 400;
    background: rgba(255, 255, 255, 0.02);
    transition: border-color 0.3s ease, background 0.3s ease, transform 0.3s ease;
  }

  .tile-icon {
    font-size: 1.5em;
    color: var(--accent);
    transition: transform 0.3s ease;
  }

  .tile-name {
    flex: 1;
  }

  .tile-arrow {
    opacity: 0;
    transform: translateX(-0.5em);
    transition: opacity 0.3s ease, transform 0.3s ease;
    color: var(--accent);
  }

  .tile:hover {
    border-color: var(--accent);
    background: rgba(2, 227, 2, 0.06);
    transform: translateY(-0.2em);
  }

  .tile:hover .tile-icon {
    transform: scale(1.15) rotate(-8deg);
  }

  .tile:hover .tile-arrow {
    opacity: 1;
    transform: translateX(0);
  }

  /* Scroll reveal: the class is only added once JS runs, so content stays visible without it */
  main :global(.reveal) {
    opacity: 0;
  }

  main :global(.reveal.visible) {
    opacity: 1;
    animation: rise 0.7s ease backwards;
    animation-delay: calc(var(--i, 0) * 70ms);
  }

  @keyframes drift {
    from { transform: scale(1); }
    to { transform: scale(1.12) translateY(-2%); }
  }

  @keyframes twinkle {
    from { opacity: 0.15; }
    to { opacity: 0.9; }
  }

  @keyframes rise {
    from { opacity: 0; transform: translateY(1.5em); }
    to { opacity: 1; transform: none; }
  }

  @keyframes blink {
    50% { opacity: 0; }
  }

  @keyframes bob {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(0.4em); }
  }

  @media (prefers-reduced-motion: reduce) {
    .backdrop,
    .starfield span,
    .hero-content,
    .cursor,
    .scroll-cue {
      animation: none;
    }

    main :global(.reveal) {
      opacity: 1;
      animation: none;
    }
  }
</style>
