<script>
  import { reveal } from "$lib/actions/reveal.js";

  /**
   * @prop location - route the entries link to, e.g. "constellations"
   * @prop items - entries from the API
   * @prop fields - [{ key, label, format? }] shown on each card
   * @prop subtitle - (item) => text shown under the name
   * @prop badge - (item) => short tag shown in the card corner
   * @prop sortOptions - [{ key, label }] fields the catalogue can be sorted by
   */
  let {
    location = "",
    noun = "entries",
    icon = "",
    items = null,
    error = null,
    fields = [],
    subtitle = () => "",
    badge = () => "",
    sortOptions = [],
  } = $props();

  let query = $state("");
  let sortKey = $state("name");

  // Missing values always sort last
  const compare = (a, b) => {
    if (a == null) return 1;
    if (b == null) return -1;
    return typeof a === "number" && typeof b === "number"
      ? a - b
      : String(a).localeCompare(String(b));
  };

  let visible = $derived(
    (items ?? [])
      .filter((item) => !query || item.name.toLowerCase().includes(query.toLowerCase()))
      .toSorted((a, b) => compare(a[sortKey], b[sortKey]))
  );
</script>

<section class="catalogue">
  <header class="catalogue-header">
    <div>
      <p class="voyage-series">The catalogue</p>
      <h2>
        {#if items}
          <span class="count">{visible.length}</span>
          {visible.length === 1 ? noun.replace(/s$/, "") : noun}
        {:else}
          {noun}
        {/if}
      </h2>
    </div>

    {#if items}
      <div class="controls">
        <label class="search">
          <span class="icon">{"\u{F0349}"}</span>
          <input type="search" placeholder="Search {noun}..." bind:value={query} />
        </label>
        <label class="sort">
          <span class="visually-hidden">Sort by</span>
          <select bind:value={sortKey}>
            <option value="name">Sort: Name</option>
            {#each sortOptions as option}
              <option value={option.key}>Sort: {option.label}</option>
            {/each}
          </select>
        </label>
      </div>
    {/if}
  </header>

  {#if !items}
    <div class="notice error">
      <span class="icon">{"\u{F0028}"}</span>
      <p>{error ?? `Could not load ${noun}.`}</p>
    </div>
  {:else if visible.length === 0}
    <div class="notice">
      <span class="icon">{"\u{F0B4E}"}</span>
      <p>No {noun} match "{query}".</p>
    </div>
  {:else}
    <div class="grid">
      {#each visible as item, i (item.id)}
        <a class="entry" href="/{location}/{item.id}" use:reveal style="--i: {i % 8}">
          <div class="entry-top">
            <span class="entry-icon">{icon}</span>
            {#if badge(item)}
              <span class="badge">{badge(item)}</span>
            {/if}
          </div>

          <h3>{item.name}</h3>
          {#if subtitle(item)}
            <p class="subtitle">{subtitle(item)}</p>
          {/if}

          <dl>
            {#each fields as field}
              <div>
                <dt>{field.label}</dt>
                <dd>{(field.format ? field.format(item[field.key], item) : item[field.key]) ?? "—"}</dd>
              </div>
            {/each}
          </dl>

          <span class="view">View entry <span>{"\u{F0142}"}</span></span>
        </a>
      {/each}
    </div>
  {/if}
</section>

<style>
  .catalogue {
    width: 100%;
    max-width: 72em;
    margin: 0 auto;
    padding: 2em 1.5em 5em;
  }

  .catalogue-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.5em;
    margin-bottom: 2em;
    padding-bottom: 1.5em;
    border-bottom: 1px solid var(--cloth-deep);
    box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04);
  }

  h2 {
    margin: 0.3em 0 0;
    font-size: clamp(1.4em, 4vw, 2em);
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: var(--text);
  }

  .count {
    color: var(--gold);
    font-weight: 600;
  }

  /* Search & sort */
  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8em;
  }

  .search {
    position: relative;
    display: flex;
    align-items: center;
  }

  .search .icon {
    position: absolute;
    left: 0.8em;
    color: var(--text-dim);
    pointer-events: none;
  }

  input,
  select {
    font: inherit;
    font-size: 0.9em;
    color: var(--text);
    background-color: var(--cloth-deep);
    border: 1px solid var(--cloth-raised);
    padding: 0.65em 0.9em;
    transition: border-color 0.3s ease;
  }

  input {
    width: min(18em, 70vw);
    padding-left: 2.3em;
  }

  input::placeholder {
    color: var(--text-dim);
  }

  input:focus,
  select:focus {
    outline: none;
    border-color: var(--gold);
  }

  select {
    cursor: pointer;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  /* Entry cards */
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 17em), 1fr));
    gap: 1.2em;
  }

  .entry {
    display: flex;
    flex-direction: column;
    padding: 1.4em;
    color: var(--text);
    background: var(--cloth-raised);
    border: 1px solid transparent;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.05),
      0 0.6em 1.5em rgba(0, 0, 0, 0.3);
    transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  }

  .entry:hover,
  .entry:focus-visible {
    outline: none;
    transform: translateY(-0.25em);
    border-color: rgba(217, 189, 115, 0.55);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.05),
      0 1em 2em rgba(0, 0, 0, 0.4),
      0 0 1.5em -0.5em rgba(217, 189, 115, 0.4);
  }

  .entry-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1em;
  }

  .entry-icon {
    font-size: 1.5em;
    color: var(--gold);
    transition: transform 0.3s ease;
  }

  .entry:hover .entry-icon {
    transform: scale(1.15) rotate(-8deg);
  }

  .badge {
    font-size: 0.75em;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--teal);
    border: 1px solid rgba(121, 190, 222, 0.4);
    padding: 0.2em 0.6em;
  }

  h3 {
    margin: 0;
    font-size: 1.25em;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: var(--gold);
  }

  .subtitle {
    margin: 0.3em 0 0;
    font-size: 0.85em;
    color: var(--text-dim);
  }

  dl {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.8em 1em;
    margin: 1.2em 0;
    padding-top: 1em;
    border-top: 1px solid var(--cloth-deep);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
  }

  dt {
    font-size: 0.7em;
    font-weight: 400;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--text-dim);
  }

  dd {
    margin: 0.2em 0 0;
    font-size: 0.95em;
  }

  .view {
    margin-top: auto;
    font-size: 0.8em;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--text-dim);
    transition: color 0.3s ease;
  }

  .view span {
    display: inline-block;
    transition: transform 0.3s ease;
  }

  .entry:hover .view {
    color: var(--gold);
  }

  .entry:hover .view span {
    transform: translateX(0.3em);
  }

  /* Error & empty states */
  .notice {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.8em;
    padding: 3em 1.5em;
    text-align: center;
    color: var(--text-dim);
    background: var(--cloth-deep);
    border: 1px solid var(--cloth-raised);
  }

  .notice .icon {
    font-size: 2.2em;
    color: var(--gold);
  }

  .notice.error .icon {
    color: #e3a58c;
  }

  .notice p {
    margin: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .entry:hover {
      transform: none;
    }
  }
</style>
