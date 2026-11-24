<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import Back_To_Top from './Back_To_Top.svelte';
  import Cta_Group from './Cta_Group.svelte';
  import Page_Header from './Page_Header.svelte';
  import Responsive_Image from './Responsive_Image.svelte';
  import Rich_Text from './Rich_Text.svelte';
  import Seo_Head from './Seo_Head.svelte';
  import type { Breadcrumb, Page } from '$lib/content/types';

  // Public Properties:
  interface Props {
    page: Page;
    breadcrumbs: Breadcrumb[];
  }
  let { page, breadcrumbs }: Props = $props();
</script>

<!-------------------------------HTML---------------------------------------->
<!-- DESIGN.md "Content page" template: header, reading column, optional hero, closing actions. -->
<Seo_Head
  title={page.seo?.title ?? page.title}
  description={page.seo?.description ?? page.summary}
  image={page.heroImage}
  noIndex={page.seo?.noIndex}
/>
<article>
  <Page_Header title={page.title} summary={page.summary} {breadcrumbs} />
  <div class="shell content-body">
    {#if page.heroImage}
      <Responsive_Image
        class="content-hero"
        image={page.heroImage}
        sizes="(min-width: 1200px) 1200px, 100vw"
        priority
      />
    {/if}
    <div class="reading-column">
      <Rich_Text value={page.body} />
      {#if page.relatedLinks?.length}
        <section class="related" aria-labelledby="related-heading">
          <h2 id="related-heading">Related</h2>
          <Cta_Group links={page.relatedLinks} />
        </section>
      {/if}
      <Back_To_Top />
    </div>
  </div>
</article>
