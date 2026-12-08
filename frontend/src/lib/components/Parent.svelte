<script>
  let { location = $bindable(""), label="", initialName="", readonly } = $props();

  let query = $state("");

  let suggestions = $state([]);
  let selection = $state({});
  let message = $state("");

  const fetchSuggestions = async () => {
    if (query.length === 0) {
      suggestions = [];
      return;
    }

    const res = await fetch(
      `/api/${location}?name=${encodeURIComponent(query)}`
    );

    const json = await res.json();

    if (!res.ok) {
      suggestions = [];
      message = json.message
      return;
    }

    suggestions = json.data;

    console.log(suggestions);
  };

  
  const select = (item) => {
    selection = {
      id: item.id,
      name: item.name,
    };

    query = item.name; // Set the input field to the selected item's name

    // Collpase dropdown
    suggestions = [];
    message = ""
  };
</script>

<div class="autocomplete">
  <label for={label}>{label}:</label>
  <input
    type="text"
    bind:value={query}
    oninput={fetchSuggestions}
    placeholder={initialName}
    autocomplete="off"
    readonly={readonly}
  />

  <!-- Hidden fields -->
  <input type="hidden" name={location} value={selection.id} />

  <!--List of suggested inputs-->
  {#if suggestions.length > 0}
    <ul class="suggestions">
      {#each suggestions as suggestion}
        <li onclick={() => select(suggestion)}>
          {suggestion.name}
        </li>
      {/each}
    </ul>
  {:else if message}
    <ul class="suggestions">
      {message}
    </ul>
  {/if}
</div>

<style>
  label {
    display: block;
    margin-bottom: 0.4em;
  }
  .autocomplete {
    position: relative;
  }

  input {
    width: 100%;
    box-sizing: border-box;
  }

  .suggestions {
    position: absolute;
    z-index: 10;
    width: 100%;
    max-height: 200px;
    overflow-y: auto;
    list-style: none;
    padding: 0.3em;
    margin: 0;
    color: var(--text, #c9c7cf);
    background: var(--cloth-deep, #17181f);
    border: 1px solid var(--cloth-raised, #2b2c37);
    border-top: 1px solid var(--gold, #d9bd73);
    box-shadow: 0 1em 2em rgba(0, 0, 0, 0.45);
  }

  .suggestions li {
    padding: 0.6em 0.8em;
    cursor: pointer;
    border-left: 2px solid transparent;
    transition: color 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
  }

  .suggestions li:hover {
    color: var(--gold, #d9bd73);
    background-color: rgba(217, 189, 115, 0.06);
    border-left-color: var(--gold, #d9bd73);
  }
</style>
