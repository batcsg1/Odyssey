<script>
</script>

<div id="quote-container">
  <p class="quote">"Somewhere, something incredible is waiting to be known."</p>
  <p class="person">Carl Sagan</p>
</div>

<style>
  .quote {
    font-size: clamp(1.4em, 4vw, 2.2em);
    text-align: center;
    font-weight: 300;
    line-height: 1.5;
    max-width: 24em;
    color: var(--text, white);
  }
  #quote-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 60vh;
    padding: 4em 1.5em;
  }
  .person {
    text-transform: uppercase;
    letter-spacing: 0.4em;
    color: var(--gold, white);
  }
  .person::before {
    content: "";
    display: block;
    width: 3em;
    height: 1px;
    margin: 0 auto 1.2em;
    background: currentColor;
  }
</style>
