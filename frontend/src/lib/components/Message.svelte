<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  export let message;
  export let onClose;
</script>

<button
  id="message"
  in:fly={{ x: 200, duration: 300, easing: cubicOut }}
  out:fly={{ x: 200, duration: 200, easing: cubicOut }}
  onclick={onClose}
>
  <span class="close">{"\u{F0156}"}</span>
  <span>{message}</span>
</button>

<style>
  #message {
    position: fixed;
    z-index: 2000;
    right: 1.5em;
    bottom: 1.5em;
    display: flex;
    align-items: center;
    gap: 0.8em;
    max-width: min(24em, calc(100vw - 3em));
    padding: 1em 1.3em;
    font: inherit;
    font-size: 0.9em;
    text-align: left;
    color: var(--text, #c9c7cf);
    background-color: rgba(23, 24, 31, 0.92);
    backdrop-filter: blur(8px);
    border: 1px solid var(--cloth-raised, #2b2c37);
    border-left: 2px solid var(--gold, #d9bd73);
    box-shadow: 0 1em 2em rgba(0, 0, 0, 0.45);
    cursor: pointer;
    transition: border-color 0.3s ease;
  }

  .close {
    color: var(--gold, #d9bd73);
  }

  #message:hover {
    border-color: var(--gold, #d9bd73);
  }
</style>
