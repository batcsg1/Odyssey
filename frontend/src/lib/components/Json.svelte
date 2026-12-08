<script>
  let { object = $bindable({}), error = "" } = $props();
</script>

<details class="json" class:api-err={!object} open={!object}>
  <summary>
    <span class="eyebrow">Source</span>
    <span class="title">API Response</span>
    <span class="chevron">{"\u{F0140}"}</span>
  </summary>
  <section>
    {#if object}
      <pre>{JSON.stringify(object, null, 2)}</pre>
    {:else}
      <pre>{JSON.stringify(error, null, 2)}</pre>
    {/if}
  </section>
</details>

<style>
  .json {
    background: var(--cloth-deep, #17181f);
    border: 1px solid var(--cloth-raised, #2b2c37);
  }

  summary {
    display: flex;
    align-items: baseline;
    gap: 1em;
    padding: 1.2em 1.8em;
    cursor: pointer;
    list-style: none;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  .eyebrow {
    font-size: 0.75em;
    font-weight: 600;
    letter-spacing: 0.45em;
    text-transform: uppercase;
    color: var(--emboss, #5e6172);
  }

  .title {
    flex: 1;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--text, #c9c7cf);
  }

  .chevron {
    color: var(--gold, #d9bd73);
    transition: transform 0.3s ease;
  }

  details[open] .chevron {
    transform: rotate(180deg);
  }

  section {
    padding: 0 1.8em 1.8em;
    overflow-x: auto;
  }

  pre {
    margin: 0;
    padding: 1.2em;
    font-family: inherit;
    font-size: 0.85em;
    line-height: 1.6;
    color: var(--text-dim, #8d8b96);
    background: rgba(0, 0, 0, 0.25);
    border-left: 2px solid var(--gold, #d9bd73);
  }

  .api-err {
    border-color: rgba(227, 165, 140, 0.5);
  }

  .api-err pre {
    color: #e3a58c;
    border-left-color: #e3a58c;
  }
</style>
