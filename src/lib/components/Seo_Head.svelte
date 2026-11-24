<script lang="ts">
  import { page } from '$app/state';

  // Public Properties:
  interface Props {
    title: string;
    description?: string;
    /** Absolute or root-relative URL of the social preview image. */
    image?: string;
    noIndex?: boolean;
  }
  let {
    title,
    description,
    image = '/images/team.jpg',
    noIndex = false
  }: Props = $props();

  // Reactive Variables:
  // Canonical URLs use the production domain so preview deploys never compete in search.
  const origin = 'https://itchypetvet.com';
  let canonical = $derived(origin + page.url.pathname);
  let imageUrl = $derived(image.startsWith('http') ? image : origin + image);
  let fullTitle = $derived(
    title.includes('Veterinary Dermatology Center')
      ? title
      : `${title} | Veterinary Dermatology Center`
  );
</script>

<!-------------------------------HTML---------------------------------------->
<svelte:head>
  <title>{fullTitle}</title>
  {#if description}<meta name="description" content={description} />{/if}
  <link rel="canonical" href={canonical} />
  {#if noIndex}<meta name="robots" content="noindex" />{/if}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Veterinary Dermatology Center" />
  <meta property="og:title" content={fullTitle} />
  {#if description}<meta property="og:description" content={description} />{/if}
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={imageUrl} />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>
