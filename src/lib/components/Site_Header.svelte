<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import Menu from '@lucide/svelte/icons/menu';
  import Phone from '@lucide/svelte/icons/phone';
  import X from '@lucide/svelte/icons/x';
  import { navigation, clinic } from '$lib/content/site';

  // Reactive Variables:
  let menuOpen = $state(false);
  let menuButton: HTMLButtonElement;

  // Functions:
  /** Escape closes the open mobile menu and returns focus to its toggle. */
  function closeMenu(event: KeyboardEvent) {
    if (event.key === 'Escape' && menuOpen) {
      menuOpen = false;
      menuButton.focus();
    }
  }
</script>

<!-------------------------------HTML---------------------------------------->
<svelte:window onkeydown={closeMenu} />
<!-- The contact strip sits inside the header landmark so screen-reader users find it with the rest of the banner. -->
<header class="site-header">
  <div class="contact-strip">
    <div class="shell">
      <span class="contact-tagline">Specialty skin & ear care for your pet</span
      >
      <a href={clinic.phoneHref}
        ><Phone size={16} aria-hidden="true" />Call {clinic.phone}</a
      >
    </div>
  </div>
  <div class="shell navbar header-row">
    <a
      href="/"
      aria-label="Veterinary Dermatology Center home"
      onclick={() => (menuOpen = false)}
    >
      <img
        class="logo"
        src="/images/logo.png"
        width="525"
        height="200"
        alt="Veterinary Dermatology Center"
      />
    </a>
    <button
      bind:this={menuButton}
      type="button"
      class="btn btn-ghost menu-toggle"
      aria-expanded={menuOpen}
      aria-controls="primary-navigation"
      onclick={() => (menuOpen = !menuOpen)}
    >
      {#if menuOpen}<X size={22} aria-hidden="true" />Close menu{:else}<Menu
          size={22}
          aria-hidden="true"
        />Menu{/if}
    </button>
    <nav
      id="primary-navigation"
      aria-label="Main navigation"
      class:open={menuOpen}
    >
      {#each navigation as item}<a
          href={item.href}
          onclick={() => (menuOpen = false)}>{item.label}</a
        >{/each}
      <a
        class="btn btn-primary"
        href="/appointments/"
        onclick={() => (menuOpen = false)}>Request a visit</a
      >
    </nav>
  </div>
</header>
