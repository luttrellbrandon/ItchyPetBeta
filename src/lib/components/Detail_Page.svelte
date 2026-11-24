<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { Snippet } from 'svelte';
  import Back_To_Top from './Back_To_Top.svelte';
  import Divided_List from './Divided_List.svelte';
  import Page_Header from './Page_Header.svelte';
  import Rich_Text from './Rich_Text.svelte';
  import Seo_Head from './Seo_Head.svelte';
  import type { BodyContent, Breadcrumb, ListItem } from '$lib/content/types';

  // Public Properties:
  interface Props {
    title: string;
    description?: string;
    breadcrumbs: Breadcrumb[];
    body: BodyContent;
    /** Date, credit or category line under the title. */
    meta?: Snippet;
    /** Shown after the body, e.g. a syndicated article's source credit. */
    credit?: string;
    related?: ListItem[];
  }
  let {
    title,
    description,
    breadcrumbs,
    body,
    meta,
    credit,
    related = []
  }: Props = $props();
</script>

<!-------------------------------HTML---------------------------------------->
<!-- DESIGN.md "Detail page" template: article, FAQ, video or bio. -->
<Seo_Head {title} {description} />
<article>
  <Page_Header {title} {breadcrumbs} {meta} />
  <div class="shell content-body">
    <div class="reading-column">
      <Rich_Text value={body} />
      {#if credit}<p class="page-meta credit">{credit}</p>{/if}
      {#if related.length}
        <section class="related" aria-labelledby="related-heading">
          <h2 id="related-heading">Related</h2>
          <Divided_List items={related} />
        </section>
      {/if}
      <Back_To_Top />
    </div>
  </div>
</article>
