<script>
  let { data } = $props();
  const { mission, history } = data;

  import "$lib/styles/voyage.css";
  import { reveal } from "$lib/actions/reveal.js";
  import Header from "$lib/components/Header.svelte";
  import horizon from "$lib/Images/earth_horizon.jpg";

  // Nerd Font glyphs
  const icons = {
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
  const stars = Array.from({ length: 50 }, () => ({
    x: random() * 100,
    y: random() * 100,
    size: 1 + random() * 1.5,
    delay: random() * 4,
    duration: 2 + random() * 3,
  }));
</script>

<main class="voyage">
  <section id="hero">
    <div class="starfield" aria-hidden="true">
      {#each stars as star}
        <span
          style="left: {star.x}%; top: {star.y}%; width: {star.size}px; height: {star.size}px; animation-delay: {star.delay}s; animation-duration: {star.duration}s"
        ></span>
      {/each}
    </div>

    <div class="breadcrumbs"><Header /></div>

    <div class="hero-content">
      <p class="voyage-series">Odyssey &middot; The story so far</p>
      <figure class="voyage-plate hero-plate">
        <img src={horizon} alt="Earth's horizon with the Moon rising" />
      </figure>
      <h1 class="voyage-foil teal">About Odyssey</h1>
    </div>

    <a href="#story" class="scroll-cue" aria-label="Scroll to content">{icons.chevron}</a>
  </section>

  <section id="story">
    {#each story as { header, text, icon }, i}
      <article class="story-card" use:reveal style="--i: {i}">
        <span class="card-icon">{icon}</span>
        <h2 class="voyage-foil">{header}</h2>
        <p>{text}</p>
      </article>
    {/each}
  </section>

  <section id="explore">
    <p class="voyage-series" use:reveal>Volumes</p>
    <h2 class="voyage-foil copper" use:reveal>What you can explore</h2>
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
  /* Hero */
  #hero {
    position: relative;
    min-height: 88vh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 4em 1.5em 5em;
  }

  .starfield {
    position: absolute;
    inset: 0;
  }

  .starfield span {
    position: absolute;
    border-radius: 50%;
    background: white;
    opacity: 0.15;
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
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2em;
    animation: rise 1s ease-out both;
  }

  .hero-plate {
    width: min(80vw, 30em);
    aspect-ratio: 16 / 9;
    animation: float 8s ease-in-out infinite;
  }

  h1 {
    font-size: clamp(1.8em, 6vw, 3.6em);
    font-weight: 400;
    margin: 0;
  }

  .scroll-cue {
    position: absolute;
    bottom: 1.5em;
    z-index: 1;
    font-size: 2em;
    color: var(--teal);
    opacity: 0.7;
    animation: bob 2s ease-in-out infinite;
  }

  .scroll-cue:hover {
    opacity: 1;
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

  .story-card {
    padding: 2em;
    background: var(--cloth-raised);
    border: 1px solid #34364330;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.05),
      0 0.8em 2em rgba(0, 0, 0, 0.35);
    transition: box-shadow 0.3s ease, transform 0.3s ease, border-color 0.3s ease;
  }

  .story-card:hover {
    border-color: rgba(217, 189, 115, 0.5);
    transform: translateY(-0.25em);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.05),
      0 1em 2.5em rgba(0, 0, 0, 0.45),
      0 0 1.5em -0.5em rgba(217, 189, 115, 0.4);
  }

  .card-icon {
    display: inline-grid;
    place-items: center;
    width: 2.4em;
    height: 2.4em;
    font-size: 1.4em;
    border: 1px solid var(--gold);
    border-radius: 50%;
    color: var(--gold);
    margin-bottom: 1em;
  }

  .story-card h2 {
    font-weight: 600;
    font-size: 1.6em;
    padding-bottom: 0.5em;
    border-bottom: 1px solid var(--cloth-deep);
    box-shadow: 0 1px 0 rgba(255, 255, 255, 0.05);
  }

  .story-card p {
    line-height: 1.8;
    margin: 1em 0 0;
  }

  /* Explore grid */
  #explore {
    width: 100%;
    max-width: 70em;
    margin: 0 auto;
    padding: 2em 1.5em 5em;
  }

  #explore h2 {
    font-weight: 600;
    font-size: clamp(1.4em, 4vw, 2em);
    margin: 0.3em 0 1.2em;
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
    background: var(--cloth-deep);
    border: 1px solid var(--cloth-raised);
    color: var(--text);
    letter-spacing: 0.05em;
    transition: border-color 0.3s ease, background 0.3s ease, transform 0.3s ease;
  }

  .tile-icon {
    font-size: 1.5em;
    color: var(--gold);
    transition: transform 0.3s ease;
  }

  .tile-name {
    flex: 1;
  }

  .tile-arrow {
    opacity: 0;
    transform: translateX(-0.5em);
    transition: opacity 0.3s ease, transform 0.3s ease;
    color: var(--gold);
  }

  .tile:hover {
    border-color: var(--gold);
    background: #1c1d25;
    transform: translateY(-0.2em);
  }

  .tile:hover .tile-icon {
    transform: scale(1.15) rotate(-8deg);
  }

  .tile:hover .tile-arrow {
    opacity: 1;
    transform: translateX(0);
  }

  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-0.5em); }
  }

  @keyframes twinkle {
    from { opacity: 0.1; }
    to { opacity: 0.8; }
  }

  @keyframes rise {
    from { opacity: 0; transform: translateY(1em); }
    to { opacity: 1; transform: none; }
  }

  @keyframes bob {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(0.4em); }
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-plate,
    .starfield span,
    .hero-content,
    .scroll-cue {
      animation: none;
    }
  }
</style>
