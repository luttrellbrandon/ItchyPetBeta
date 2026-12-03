<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { CtaLink } from '$lib/content/types';

  // Public Properties:
  interface Props {
    links: CtaLink[];
    label?: string;
  }
  let { links, label }: Props = $props();

  // Reactive Variables:
  // DESIGN.md: one solid action per area. If the editor marked several links
  // primary, only the first stays solid and the rest become outline buttons.
  let primaryIndex = $derived(links.findIndex((link) => link.primary));
</script>

<!-------------------------------HTML---------------------------------------->
<ul class="cta-group" aria-label={label}>
  {#each links as link, index}
    <li>
      <a
        class="btn {index === primaryIndex ? 'btn-primary' : 'btn-outline'}"
        href={link.href}>{link.label}</a
      >
    </li>
  {/each}
</ul>
