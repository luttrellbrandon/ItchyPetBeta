<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { CustomBlockComponentProps } from '@portabletext/svelte';
  import Play from '@lucide/svelte/icons/play';
  import Responsive_Image from '../Responsive_Image.svelte';
  import { responsiveImage } from '$lib/content/image';
  import { imageProject } from '$lib/content/project';
  import type { VideoBlock } from '$lib/content/types';

  // Public Properties:
  let {
    portableText
  }: { portableText: CustomBlockComponentProps<VideoBlock> } = $props();
  let block = $derived(portableText.value);

  // Reactive Variables:
  // Works for both local images (src) and CMS images (asset), which have no src.
  let posterSrc = $derived(
    block.poster
      ? responsiveImage(block.poster, imageProject(), { widths: [1280] }).src
      : undefined
  );
  let playing = $state(false);
  let youtubeId = $derived(
    block.url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
    )?.[1]
  );
</script>

<!-------------------------------HTML---------------------------------------->
<div class="block-video">
  <figure>
    {#if youtubeId}
      <!-- YouTube loads nothing until the visitor asks for it (privacy-enhanced mode, no third-party scripts up front). -->
      <div class="video-frame">
        {#if playing}
          <iframe
            src="https://www.youtube-nocookie.com/embed/{youtubeId}?autoplay=1"
            title={block.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowfullscreen
          ></iframe>
        {:else}
          {#if block.poster}<Responsive_Image
              image={{ ...block.poster, alt: '' }}
            />{/if}
          <button
            type="button"
            class="btn btn-primary video-play"
            onclick={() => (playing = true)}
          >
            <Play size={20} aria-hidden="true" />Play video: {block.title}
          </button>
        {/if}
      </div>
    {:else}
      <!-- Self-hosted files (for example the LifeLearn how-to videos) use the native player; nothing downloads until play. -->
      <div class="video-frame">
        <video
          controls
          preload="none"
          poster={posterSrc}
          aria-label={block.title}
        >
          <source src={block.url} type="video/mp4" />
          <a href={block.url}>Download the video: {block.title}</a>
        </video>
      </div>
    {/if}
    <figcaption>{block.title}</figcaption>
  </figure>
  {#if block.transcript}
    <details class="transcript">
      <summary>Read the transcript</summary>
      <p>{block.transcript}</p>
    </details>
  {/if}
</div>
