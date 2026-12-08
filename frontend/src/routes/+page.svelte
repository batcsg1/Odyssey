<script>
  import "$lib/styles/voyage.css";
  import { reveal } from "$lib/actions/reveal.js";
  import Quotes from "$lib/components/Quotes.svelte";
  import Voyager_Saturn from "$lib/GIFs/Voyager_Saturn_encounter_animation.gif";
  import Horizon from "$lib/Images/horizon.jpg";
</script>

<div class="voyage">
  <section id="cover">
    <p class="voyage-series">Odyssey &middot; Explore the cosmos</p>

    <figure class="voyage-plate cover-plate">
      <img src={Voyager_Saturn} alt="Voyager's approach to Saturn" />
    </figure>

    <h1 class="voyage-foil" aria-label="Odyssey">Ødyssey</h1>
    <p class="cover-tagline">To infinity and beyond!</p>

    <a href="#quote" class="scroll-cue" aria-label="Scroll to content">{"\u{F0140}"}</a>
  </section>

  <section id="quote" use:reveal>
    <Quotes />
  </section>

  <section id="welcome">
    <figure class="voyage-plate welcome-plate" use:reveal>
      <img src={Horizon} alt="The horizon seen from orbit" />
    </figure>

    <div class="welcome-text" use:reveal style="--i: 1">
      <p class="voyage-series">Begin here</p>
      <h2 class="voyage-foil teal">Welcome to Odyssey!</h2>
      <p>
        Welcome to your one-stop shop for all the information about our solar
        system and the wider cosmos. Discover and/or contribute to the latest
        information about all the fascinating entities that reside throughout the
        universe, such as red supergiant stars, spiral shaped galaxies,
        exoplanets, red dwarfs any many more.
      </p>
      <a href="/the-universe" class="voyage-button">Explore <span>{"\u{F0142}"}</span></a>
    </div>
  </section>
</div>

<style>
  /* Cover */
  #cover {
    position: relative;
    min-height: 92vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2em;
    padding: 3em 1.5em 5em;
    text-align: center;
  }

  .cover-plate {
    width: min(70vw, 22em);
    aspect-ratio: 4 / 3;
    animation: float 8s ease-in-out infinite;
  }

  h1 {
    font-size: clamp(2.4em, 9vw, 5em);
    font-weight: 400;
    margin: 0;
  }

  .cover-tagline {
    margin: -1em 0 0;
    color: var(--text-dim);
    font-weight: 300;
    letter-spacing: 0.1em;
  }

  .scroll-cue {
    position: absolute;
    bottom: 1.5em;
    font-size: 2em;
    color: var(--gold);
    opacity: 0.7;
    animation: bob 2s ease-in-out infinite;
  }

  .scroll-cue:hover {
    opacity: 1;
  }

  /* Quote */
  #quote {
    background-color: var(--cloth-deep);
    border-block: 1px solid var(--cloth-raised);
  }

  /* Welcome */
  #welcome {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 22em), 1fr));
    align-items: center;
    gap: 4em;
    width: 100%;
    max-width: 70em;
    margin: 0 auto;
    padding: 6em 1.5em 7em 3em;
  }

  .welcome-plate {
    aspect-ratio: 16 / 9;
  }

  .welcome-plate img {
    object-position: center 55%;
  }

  .welcome-text h2 {
    font-size: clamp(1.6em, 4vw, 2.4em);
    font-weight: 600;
    margin: 0.4em 0 0.8em;
    letter-spacing: 0.08em;
  }

  .welcome-text p:not(.voyage-series) {
    line-height: 1.8;
    margin-bottom: 2em;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-0.5em); }
  }

  @keyframes bob {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(0.4em); }
  }

  @media (prefers-reduced-motion: reduce) {
    .cover-plate,
    .scroll-cue {
      animation: none;
    }
  }
</style>
