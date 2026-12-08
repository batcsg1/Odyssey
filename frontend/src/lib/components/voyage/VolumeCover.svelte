<script>
  import Header from "$lib/components/Header.svelte";

  let {
    series = "",
    title = "",
    subtitle = "",
    foil = "gold",
    image = "",
    alt = "",
    icon = "\u{F0B4E}",
    next = "#intro",
    compact = false,
  } = $props();
</script>

<section class="cover" class:compact>
  <div class="breadcrumbs"><Header /></div>

  <div class="cover-content">
    <p class="voyage-series">{series}</p>
    <figure class="voyage-plate plate">
      {#if image}
        <img src={image} {alt} />
      {:else}
        <div class="placeholder" aria-hidden="true">
          <span>{icon}</span>
        </div>
      {/if}
    </figure>
    <h1 class="voyage-foil {foil}">{title}</h1>
    {#if subtitle}
      <p class="subtitle">{subtitle}</p>
    {/if}
  </div>

  <a href={next} class="scroll-cue {foil}" aria-label="Scroll to content">{"\u{F0140}"}</a>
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

  .cover.compact {
    min-height: 65vh;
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

  .compact .plate {
    width: min(70vw, 20em);
  }

  .placeholder {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    background:
      radial-gradient(circle at 50% 40%, rgba(217, 189, 115, 0.08), transparent 60%),
      var(--cloth-deep);
    border: 1px solid var(--cloth-raised);
    box-shadow: 0 0.6em 2em rgba(0, 0, 0, 0.55);
  }

  .placeholder span {
    font-size: 4em;
    color: var(--gold);
    opacity: 0.6;
  }

  h1 {
    font-size: clamp(2em, 7vw, 4em);
    font-weight: 400;
    margin: 0;
  }

  .compact h1 {
    font-size: clamp(1.8em, 6vw, 3.2em);
  }

  .subtitle {
    margin: -1em 0 0;
    color: var(--text-dim);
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
