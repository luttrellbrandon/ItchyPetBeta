<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { MarkComponentProps } from '@portabletext/svelte';
  import type { Snippet } from 'svelte';
  import { siteOrigin } from '$lib/content/site';

  // Public Properties:
  let {
    portableText,
    children
  }: {
    portableText: MarkComponentProps<{ href?: string }>;
    children: Snippet;
  } = $props();
  let href = $derived(portableText.value.href);
  // Links open in the same tab, so no "opens in a new tab" notice is needed.
  // External links get rel="noopener" and an "external" class for print styles.
  let external = $derived(
    !!href && /^https?:\/\//.test(href) && !href.startsWith(siteOrigin)
  );
</script>

<!-------------------------------HTML---------------------------------------->
{#if href}<a {href} class:external rel={external ? 'noopener' : undefined}
    >{@render children()}</a
  >{:else}{@render children()}{/if}
