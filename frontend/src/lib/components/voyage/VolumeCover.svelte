<script>
  import Header from "$lib/components/Header.svelte";

  let { series = "", title = "", foil = "gold", image = "", alt = "" } = $props();
</script>

<section class="cover">
  <div class="breadcrumbs"><Header /></div>

  <div class="cover-content">
    <p class="voyage-series">{series}</p>
    <figure class="voyage-plate plate">
      <img src={image} {alt} />
    </figure>
    <h1 class="voyage-foil {foil}">{title}</h1>
  </div>

  <a href="#intro" class="scroll-cue {foil}" aria-label="Scroll to content">{"\u{F0140}"}</a>
</section>

<style>
  .cover {
    position: relative;
    min-height: 80vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 4.5em 1.5em 5em;
  }

  .breadcrumbs {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    text-align: left;
  }

  .breadcrumbs :global(header) {
    background: transparent;
  }

  .cover-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2em;
    animation: rise 1s ease-out both;
  }

  .plate {
    width: min(80vw, 28em);
    aspect-ratio: 3 / 2;
    animation: float 8s ease-in-out infinite;
  }

  h1 {
    font-size: clamp(2em, 7vw, 4em);
    font-weight: 400;
    margin: 0;
  }

  .scroll-cue {
    position: absolute;
    bottom: 1.5em;
    font-size: 2em;
    color: var(--gold);
    opacity: 0.7;
    animation: bob 2s ease-in-out infinite;
  }

  .scroll-cue.teal {
    color: var(--teal);
  }

  .scroll-cue:hover {
    opacity: 1;
  }

  @keyframes rise {
    from { opacity: 0; transform: translateY(1em); }
    to { opacity: 1; transform: none; }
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
    .cover-content,
    .plate,
    .scroll-cue {
      animation: none;
    }
  }
</style>
