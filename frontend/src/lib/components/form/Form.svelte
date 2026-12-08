<script>
  import { page } from "$app/stores";
  //Import current user data
  let user = $state($page.data.user);
  let authorized = $derived(user != null && user.role === "SUPER_ADMIN");

  import NoImage from "$lib/components/NoImage.svelte";
  import Json from "$lib/components/Json.svelte";
  import Message from "../Message.svelte";
  import Parent from "../Parent.svelte";

  let message = $state("");
  const hideMessage = () => (message = "");

  const handleInput = (e) => {
    message = "";
    setTimeout(() => (message = `You typed ${e.target.value}`), 0);
  };

  const handleFocus = (field) => (message = `${field} input field focused`);

  const handleBlur = (field) => (message = `${field} input field lost focus`);

  let editable = $state(false);

  const toggleEditable = () => (editable = !editable);

  let { data, success, error, fields, lookup = null } = $props();

  let location = $derived(lookup?.location || "");
  let label = $derived(lookup?.label || "");
  let initialName = $derived(lookup?.initialName || "");
</script>

<div id="form-container">
  {#if data}
    <form id="update-form" class="panel" method="POST" action="?/update">
      <header>
        <p class="eyebrow">Record</p>
        <h3>Attributes</h3>
      </header>

      <div class="fields">
        {#each fields as field}
          <div class="field">
            <label for={field.id}>{field.label}</label>
            <input
              id={field.id}
              name={field.id}
              type={field.type}
              value={data[field.id]}
              oninput={field.id === "name" ? handleInput : null}
              onfocus={() => handleFocus(field.label)}
              onblur={() => handleBlur(field.label)}
              readonly={!editable}
            />
          </div>
        {/each}

        {#if location}
          <div class="field">
            <Parent {location} {label} {initialName} readonly={!editable} />
          </div>
        {/if}
      </div>

      {#if authorized}
        <div class="actions">
          {#if editable}
            <button type="submit" class="primary">Save</button>
            <button type="button" onclick={toggleEditable}>Cancel</button>
          {:else}
            <button type="button" class="primary" onclick={toggleEditable}>Update</button>
          {/if}
        </div>
      {/if}
    </form>

    <form
      id="upload-form"
      class="panel"
      method="POST"
      enctype="multipart/form-data"
      action="?/upload"
    >
      <header>
        <p class="eyebrow">Plate</p>
        <h3>Image</h3>
      </header>

      {#if data.imagePath}
        <figure class="image">
          <img src={data.imagePath} alt={data.name} />
        </figure>
      {:else}
        <NoImage />
      {/if}

      {#if authorized}
        <div class="field">
          <label for="file">Upload an image</label>
          <input
            type="file"
            id="file"
            name="file"
            accept=".jpg, .jpeg, .png, .webp"
            required
          />
        </div>
        <div class="actions">
          <button type="submit" class="primary">Submit</button>
        </div>
      {/if}
    </form>
  {/if}

  <div class="json">
    <Json object={data} {error} />
  </div>

  {#if message}
    <Message {message} onClose={hideMessage} />
  {/if}

  {#if success}
    <Message message={"Update successful!"} onClose={() => (success = "")} />
  {/if}

  {#if error}
    <Message message={error} onClose={() => (error = "")} />
  {/if}
</div>

<style>
  #form-container {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    align-items: start;
    gap: 1.5em;
    width: 100%;
    max-width: 72em;
    margin: 0 auto;
    padding: 2em 1.5em 5em;
    color: var(--text, #c9c7cf);
  }

  .json {
    grid-column: 1 / -1;
  }

  .panel {
    display: flex;
    flex-direction: column;
    gap: 1.2em;
    padding: 1.8em;
    background: var(--cloth-raised, #2b2c37);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.05),
      0 0.8em 2em rgba(0, 0, 0, 0.35);
  }

  header {
    padding-bottom: 1em;
    border-bottom: 1px solid var(--cloth-deep, #17181f);
    box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04);
  }

  .eyebrow {
    margin: 0;
    font-size: 0.75em;
    font-weight: 600;
    letter-spacing: 0.45em;
    text-transform: uppercase;
    color: var(--emboss, #5e6172);
  }

  h3 {
    margin: 0.3em 0 0;
    font-size: 1.5em;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gold, #d9bd73);
  }

  .fields {
    display: flex;
    flex-direction: column;
    gap: 1em;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 0.4em;
  }

  label,
  .field :global(label) {
    font-size: 0.75em;
    font-weight: 400;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--text-dim, #8d8b96);
  }

  input,
  .field :global(input) {
    font: inherit;
    font-size: 0.95em;
    color: var(--text, #c9c7cf);
    background-color: var(--cloth-deep, #17181f);
    border: 1px solid #3a3c48;
    border-radius: 0;
    padding: 0.65em 0.8em;
    transition: border-color 0.3s ease, background-color 0.3s ease;
  }

  input:focus,
  .field :global(input:focus) {
    outline: none;
    border-color: var(--gold, #d9bd73);
  }

  input[readonly],
  .field :global(input[readonly]) {
    color: var(--text, #c9c7cf);
    background-color: transparent;
    border-color: transparent;
    border-bottom-color: #3a3c48;
    padding-left: 0;
    cursor: default;
  }

  @media (width <= 760px) {
    #form-container {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  input[type="file"] {
    cursor: pointer;
  }

  input[type="file"]::file-selector-button {
    font: inherit;
    margin-right: 1em;
    padding: 0.4em 0.9em;
    color: var(--gold, #d9bd73);
    background: transparent;
    border: 1px solid var(--gold, #d9bd73);
    cursor: pointer;
  }

  .image {
    margin: 0;
  }

  .image img {
    display: block;
    width: 100%;
    max-height: 26em;
    object-fit: cover;
    box-shadow: 0 0.6em 2em rgba(0, 0, 0, 0.55);
  }

  .actions {
    display: flex;
    gap: 0.8em;
    margin-top: auto;
  }

  button {
    font: inherit;
    font-size: 0.85em;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    padding: 0.65em 1.4em;
    color: var(--text, #c9c7cf);
    background: transparent;
    border: 1px solid #3a3c48;
    cursor: pointer;
    transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
  }

  button:hover {
    border-color: var(--text, #c9c7cf);
  }

  button.primary {
    color: var(--gold, #d9bd73);
    border-color: var(--gold, #d9bd73);
  }

  button.primary:hover {
    color: var(--cloth-deep, #17181f);
    background-color: var(--gold, #d9bd73);
  }
</style>
