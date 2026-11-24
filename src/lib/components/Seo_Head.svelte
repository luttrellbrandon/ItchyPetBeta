<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import { page } from '$app/state';
  import { responsiveImage } from '$lib/content/image';
  import { imageProject } from '$lib/content/project';
  import { clinic, siteOrigin } from '$lib/content/site';
  import type { ImageRef, SiteSettings } from '$lib/content/types';

  // Public Properties:
  interface Props {
    title: string;
    description?: string;
    /** Social preview image; defaults to the site settings' sharing image. */
    image?: ImageRef;
    noIndex?: boolean;
  }
  let { title, description, image, noIndex = false }: Props = $props();

  // Reactive Variables:
  // Canonical URLs use the production domain so preview deploys never compete in search.
  let canonical = $derived(siteOrigin + page.url.pathname);
  let siteSettings = $derived(
    page.data.siteSettings as SiteSettings | undefined
  );
  let shareImage = $derived(image ?? siteSettings?.socialImage);
  let imageUrl = $derived.by(() => {
    if (!shareImage) return undefined;
    const src = responsiveImage(shareImage, imageProject(), {
      widths: [1200]
    }).src;
    return src.startsWith('http') ? src : siteOrigin + src;
  });
  let fullTitle = $derived(
    title.includes(clinic.name) ? title : `${title} | ${clinic.name}`
  );
</script>

<!-------------------------------HTML---------------------------------------->
<svelte:head>
  <title>{fullTitle}</title>
  {#if description}<meta name="description" content={description} />{/if}
  <link rel="canonical" href={canonical} />
  {#if noIndex}<meta name="robots" content="noindex" />{/if}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={clinic.name} />
  <meta property="og:title" content={fullTitle} />
  {#if description}<meta property="og:description" content={description} />{/if}
  <meta property="og:url" content={canonical} />
  {#if imageUrl}<meta property="og:image" content={imageUrl} />{/if}
  {#if shareImage?.alt}<meta
      property="og:image:alt"
      content={shareImage.alt}
    />{/if}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={fullTitle} />
  {#if description}<meta
      name="twitter:description"
      content={description}
    />{/if}
</svelte:head>
