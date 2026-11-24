<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import { PortableText } from '@portabletext/svelte';
  import Block_Callout from './blocks/Block_Callout.svelte';
  import Block_Cta_Group from './blocks/Block_Cta_Group.svelte';
  import Block_File_Link from './blocks/Block_File_Link.svelte';
  import Block_Image from './blocks/Block_Image.svelte';
  import Block_Two_Column from './blocks/Block_Two_Column.svelte';
  import Block_Video from './blocks/Block_Video.svelte';
  import Link_Mark from './blocks/Link_Mark.svelte';
  import type { BodyContent } from '$lib/content/types';

  // Public Properties:
  let { value }: { value: BodyContent } = $props();

  // Private Properties:
  // The limited block set from PLAN.md. Raw HTML is never rendered: unknown
  // block types are skipped instead of guessed at.
  const components = {
    types: {
      imageBlock: Block_Image,
      callout: Block_Callout,
      ctaGroup: Block_Cta_Group,
      twoColumn: Block_Two_Column,
      videoEmbed: Block_Video,
      fileLink: Block_File_Link
    },
    marks: { link: Link_Mark }
  };
</script>

<!-------------------------------HTML---------------------------------------->
<div class="rich-text">
  <PortableText {value} {components} onMissingComponent={false} />
</div>
