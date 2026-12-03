<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { Breadcrumb } from '$lib/content/types';

  // Public Properties:
  interface Props {
    /** Ancestors from Home down to the current page; the last item is the current page. */
    items: Breadcrumb[];
  }
  let { items }: Props = $props();
</script>

<!-------------------------------HTML---------------------------------------->
<nav class="breadcrumbs-nav" aria-label="Breadcrumb">
  <ol>
    {#each items as item, index}
      <li>
        {#if index === items.length - 1}
          <a href={item.href} aria-current="page">{item.label}</a>
        {:else}
          <a href={item.href}>{item.label}</a>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
