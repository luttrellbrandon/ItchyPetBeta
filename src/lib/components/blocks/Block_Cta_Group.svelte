<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { CustomBlockComponentProps } from '@portabletext/svelte';
  import Cta_Group from '../Cta_Group.svelte';
  import type { CtaGroupBlock } from '$lib/content/types';

  // Public Properties:
  let {
    portableText
  }: { portableText: CustomBlockComponentProps<CtaGroupBlock> } = $props();
</script>

<!-------------------------------HTML---------------------------------------->
<Cta_Group links={portableText.value.links} />
