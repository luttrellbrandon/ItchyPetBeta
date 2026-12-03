<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { CustomBlockComponentProps } from '@portabletext/svelte';
  import Responsive_Image from '../Responsive_Image.svelte';
  import type { TwoColumnBlock } from '$lib/content/types';

  // Public Properties:
  let {
    portableText
  }: { portableText: CustomBlockComponentProps<TwoColumnBlock> } = $props();
  let block = $derived(portableText.value);
</script>

<!-------------------------------HTML---------------------------------------->
<!-- Text always comes first in the source, so phones and screen readers read it before the image. -->
<section class="two-column" class:image-left={block.imageSide === 'left'}>
  <div>
    {#if block.heading}<h2>{block.heading}</h2>{/if}
    <p>{block.text}</p>
  </div>
  <Responsive_Image
    image={block.image}
    sizes="(min-width: 760px) 50vw, 100vw"
  />
</section>
