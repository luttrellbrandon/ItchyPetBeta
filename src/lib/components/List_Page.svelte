<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { Snippet } from 'svelte';
  import Back_To_Top from './Back_To_Top.svelte';
  import Divided_List from './Divided_List.svelte';
  import Page_Header from './Page_Header.svelte';
  import Seo_Head from './Seo_Head.svelte';
  import type { Breadcrumb, ListItem } from '$lib/content/types';

  // Public Properties:
  interface Props {
    title: string;
    summary?: string;
    breadcrumbs: Breadcrumb[];
    items: ListItem[];
    /** Filter links or buttons shown above the list (aria-pressed on buttons). */
    filters?: Snippet;
    /** Pagination: the current page number and a function that builds each page's URL. */
    pagination?: {
      current: number;
      total: number;
      href: (page: number) => string;
    };
  }
  let { title, summary, breadcrumbs, items, filters, pagination }: Props =
    $props();
</script>

<!-------------------------------HTML---------------------------------------->
<!-- DESIGN.md "List / archive page" template. Each page of a list is its own prerendered URL. -->
<Seo_Head {title} description={summary} />
<Page_Header {title} {summary} {breadcrumbs} />
<div class="shell content-body">
  {#if filters}<div class="list-filters">{@render filters()}</div>{/if}
  {#if items.length}
    <Divided_List {items} headingLevel={2} />
  {:else}
    <p>Nothing here yet.</p>
  {/if}
  {#if pagination && pagination.total > 1}
    <nav class="pagination" aria-label="Pages">
      <ul>
        {#each Array.from({ length: pagination.total }, (_, i) => i + 1) as number}
          <li>
            <a
              class="btn btn-sm {number === pagination.current
                ? 'btn-primary'
                : 'btn-outline'}"
              href={pagination.href(number)}
              aria-current={number === pagination.current ? 'page' : undefined}
              aria-label="Page {number}">{number}</a
            >
          </li>
        {/each}
      </ul>
    </nav>
  {/if}
  <Back_To_Top />
</div>
