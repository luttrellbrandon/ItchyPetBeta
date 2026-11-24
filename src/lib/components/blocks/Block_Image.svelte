<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { CustomBlockComponentProps } from '@portabletext/svelte';
  import Responsive_Image from '../Responsive_Image.svelte';
  import type { ImageBlock } from '$lib/content/types';

  // Public Properties:
  let {
    portableText
  }: { portableText: CustomBlockComponentProps<ImageBlock> } = $props();
  let block = $derived(portableText.value);
</script>

<!-------------------------------HTML---------------------------------------->
<figure class="block-image">
  <Responsive_Image
    image={block.image}
    sizes="(min-width: 760px) 70ch, 100vw"
  />
  {#if block.caption}<figcaption>{block.caption}</figcaption>{/if}
</figure>
