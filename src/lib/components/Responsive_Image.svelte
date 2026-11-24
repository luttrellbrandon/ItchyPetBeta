<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import { responsiveImage } from '$lib/content/image';
  import { imageProject } from '$lib/content/project';
  import type { ImageRef } from '$lib/content/types';

  // Public Properties:
  interface Props {
    image: ImageRef;
    /** CSS `sizes` hint, e.g. "(min-width: 1024px) 50vw, 100vw". */
    sizes?: string;
    /** Width / height to crop to around the editor's focal point. */
    aspectRatio?: number;
    /** Above-the-fold images load eagerly with high priority; everything else is lazy. */
    priority?: boolean;
    class?: string;
  }
  let {
    image,
    sizes = '100vw',
    aspectRatio,
    priority = false,
    class: className = ''
  }: Props = $props();

  // Reactive Variables:
  let built = $derived(responsiveImage(image, imageProject(), { aspectRatio }));
</script>

<!-------------------------------HTML---------------------------------------->
<!-- Alt text comes from the CMS, where it is required; decorative images pass alt="". -->
<img
  class={className}
  src={built.src}
  srcset={built.srcset}
  sizes={built.srcset ? sizes : undefined}
  alt={built.alt}
  width={built.width}
  height={built.height}
  loading={priority ? 'eager' : 'lazy'}
  fetchpriority={priority ? 'high' : undefined}
  decoding="async"
/>
