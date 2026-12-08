<script>
  import { goto } from "$app/navigation";
  import { page } from "$app/stores";
  import { fly } from "svelte/transition";

  let user = $state($page.data.user);

  let userName = $derived(user ? user.name : "");
  let email = $derived(user ? user.email : "");

  console.log(userName);

  let currentPath = $derived($page.url.pathname);

  let isLoggedIn = $derived(user != null);

  let open = $state(false);

  let openMenu = () => (open = !open);
  let closeMenu = () => (open = false);

  let y = $state(0);

  // $effect(() => {
  // 	if (y > 100){
  //     message = "Yay"
  //   } else {
  //     message = "Nope"
  //   }
  // });

  // let isShrunk = $derived.by(() => {
  //   if (y > 100){
  //     return 'Yay'
  //   }else{
  //     return 'Nope'
  //   }
  // })

  const login = () => {
    closeMenu();
    goto("/login");
  };

  let isTransparent = $derived(y > 30);

  let menu = $derived([
    { name: "HOME", href: "/" },
    { name: "ABOUT", href: "/about" },
    { name: "THE UNIVERSE", href: "/the-universe" },
    { name: "THE INTERSTELLAR", href: "/interstellar" },
  ]);

  import logo from "$lib/Images/logo-gold-dark.png";
</script>

<svelte:window bind:scrollY={y} />

<header class:transparent={isTransparent}>
  <h1><a href="/" onclick={closeMenu}><img src={logo} alt="odyssey" height="30" /></a></h1>
  <nav id="hamburger-parent">
    <button
      class="menu-toggle"
      class:active={open}
      onclick={openMenu}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
    >
      {open ? "\u{F0156}" : "\u{F035C}"}
    </button>

    {#if open}
      <nav id="hamburger" transition:fly={{ y: -8, duration: 200 }}>
        <ul>
          {#if user}
            <li id="user">
              <span class="icon">{"\u{F0004}"}</span>
              <span>
                <span id="username">{userName}</span>
                <span id="email">{email}</span>
              </span>
            </li>
          {/if}

          {#each menu as { name, href }}
            <li>
              <a class:currentPath={href === currentPath} {href} onclick={closeMenu}>{name}</a>
            </li>
          {/each}
        </ul>

        {#if isLoggedIn}
          <form method="POST" action="/logout">
            <button id="auth" type="submit"><span>{"\u{F0343}"}</span> LOGOUT</button>
          </form>
        {:else}
          <button id="auth" onclick={login}><span>{"\u{F0342}"}</span> LOGIN</button>
        {/if}
      </nav>
    {/if}
  </nav>
</header>

<style>
  header {
    --cloth-deep: #17181f;
    --cloth-raised: #2b2c37;
    --text: #c9c7cf;
    --text-dim: #8d8b96;
    --gold: #d9bd73;

    padding: 0.55em 1.5em;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 1000;
    background-color: var(--cloth-deep);
    border-bottom: 1px solid rgba(217, 189, 115, 0.35);
    transition: background-color 0.3s ease, border-color 0.3s ease;
  }

  header.transparent {
    background-color: rgba(23, 24, 31, 0.72);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom-color: rgba(217, 189, 115, 0.15);
  }

  h1 {
    margin: 0;
    line-height: 0;
  }

  h1 a {
    display: inline-block;
    transition: opacity 0.3s ease;
  }

  h1 a:hover {
    opacity: 0.8;
  }

  /* Menu toggle */
  #hamburger-parent {
    position: relative;
  }

  .menu-toggle {
    display: grid;
    place-items: center;
    width: 2.2em;
    height: 2.2em;
    font-size: 1.25em;
    color: var(--text);
    background: transparent;
    border: 1px solid var(--cloth-raised);
    transition: color 0.3s ease, border-color 0.3s ease, background-color 0.3s ease;
  }

  .menu-toggle:hover,
  .menu-toggle.active {
    color: var(--gold);
    border-color: var(--gold);
  }

  .menu-toggle.active {
    background-color: rgba(217, 189, 115, 0.08);
  }

  /* Dropdown */
  #hamburger {
    position: absolute;
    right: 0;
    top: calc(100% + 0.9em);
    min-width: 16em;
    padding: 0.6em;
    background-color: var(--cloth-deep);
    border: 1px solid var(--cloth-raised);
    border-top: 1px solid var(--gold);
    box-shadow: 0 1.2em 2.5em rgba(0, 0, 0, 0.5);
  }

  #hamburger ul {
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0;
  }

  #hamburger li {
    list-style: none;
  }

  #user {
    display: flex;
    gap: 0.8em;
    align-items: center;
    padding: 0.6em 0.8em 0.9em;
    margin-bottom: 0.4em;
    border-bottom: 1px solid var(--cloth-raised);
  }

  #user .icon {
    font-size: 1.6em;
    color: var(--gold);
  }

  #username {
    display: block;
    color: var(--gold);
    font-weight: 600;
  }

  #email {
    display: block;
    font-size: 0.8em;
    color: var(--text-dim);
  }

  #hamburger a {
    display: block;
    padding: 0.65em 0.8em;
    color: var(--text);
    font-size: 0.9em;
    letter-spacing: 0.2em;
    border-left: 2px solid transparent;
    transition: color 0.25s ease, background-color 0.25s ease, border-color 0.25s ease, padding-left 0.25s ease;
  }

  #hamburger a:hover {
    color: var(--gold);
    background-color: rgba(217, 189, 115, 0.06);
    border-left-color: var(--gold);
    padding-left: 1.1em;
  }

  #hamburger a.currentPath {
    color: var(--gold);
    border-left-color: var(--gold);
  }

  #auth {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5em;
    width: 100%;
    margin-top: 0.6em;
    padding: 0.6em 1em;
    color: var(--gold);
    background: transparent;
    border: 1px solid var(--gold);
    letter-spacing: 0.2em;
    font-size: 0.85em;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  #auth:hover {
    background-color: var(--gold);
    color: var(--cloth-deep);
  }

  @media (prefers-reduced-motion: reduce) {
    #hamburger a:hover {
      padding-left: 0.8em;
    }
  }
</style>
