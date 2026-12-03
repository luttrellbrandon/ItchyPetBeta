<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { CustomBlockComponentProps } from '@portabletext/svelte';
  import CircleAlert from '@lucide/svelte/icons/circle-alert';
  import Info from '@lucide/svelte/icons/info';
  import type { CalloutBlock } from '$lib/content/types';

  // Public Properties:
  let {
    portableText
  }: { portableText: CustomBlockComponentProps<CalloutBlock> } = $props();
  let block = $derived(portableText.value);
</script>

<!-------------------------------HTML---------------------------------------->
<!-- A full tinted box with a leading icon (DESIGN.md bans colored side bars). role="note" marks it as a note without implying a page-level aside. -->
<div class="callout callout-{block.tone}" role="note">
  {#if block.tone === 'important'}<CircleAlert
      size={22}
      aria-hidden="true"
    />{:else}<Info size={22} aria-hidden="true" />{/if}
  <div>
    {#if block.title}<p class="callout-title">{block.title}</p>{/if}
    <p>{block.text}</p>
  </div>
</div>
