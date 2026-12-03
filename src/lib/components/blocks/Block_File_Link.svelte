<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { CustomBlockComponentProps } from '@portabletext/svelte';
  import FileText from '@lucide/svelte/icons/file-text';
  import type { FileLinkBlock } from '$lib/content/types';

  // Public Properties:
  let {
    portableText
  }: { portableText: CustomBlockComponentProps<FileLinkBlock> } = $props();
  let block = $derived(portableText.value);
</script>

<!-------------------------------HTML---------------------------------------->
<!-- File type and size are part of the link text so screen readers announce them too. -->
<p class="file-link">
  <FileText size={24} aria-hidden="true" />
  <span>
    <a class="text-link" href={block.url}
      >{block.title}{#if block.fileInfo}{' '}<span class="file-info"
          >({block.fileInfo})</span
        >{/if}</a
    >
    {#if block.description}<span class="file-description"
        >{block.description}</span
      >{/if}
  </span>
</p>
