<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { ListItem } from '$lib/content/types';

  // Public Properties:
  interface Props {
    items: ListItem[];
    /** Heading level for item titles, so the outline stays in order under the page's h2s. */
    headingLevel?: 2 | 3;
  }
  let { items, headingLevel = 3 }: Props = $props();
</script>

<!-------------------------------HTML---------------------------------------->
<!-- DESIGN.md: collections are divided lists, not grids of same-size cards. -->
<ul class="divided-list">
  {#each items as item}
    <li>
      <svelte:element this={`h${headingLevel}`}>
        <a href={item.href}>{item.title}</a>
      </svelte:element>
      {#if item.meta}<p class="page-meta">{item.meta}</p>{/if}
      {#if item.summary}<p>{item.summary}</p>{/if}
    </li>
  {/each}
</ul>
