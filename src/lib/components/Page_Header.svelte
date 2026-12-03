<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import type { Snippet } from 'svelte';
  import Breadcrumb_Nav from './Breadcrumb_Nav.svelte';
  import type { Breadcrumb } from '$lib/content/types';

  // Public Properties:
  interface Props {
    title: string;
    summary?: string;
    breadcrumbs?: Breadcrumb[];
    /** Optional metadata line under the title, such as a date or credit. */
    meta?: Snippet;
  }
  let { title, summary, breadcrumbs = [], meta }: Props = $props();
</script>

<!-------------------------------HTML---------------------------------------->
<header class="page-header">
  <div class="shell">
    {#if breadcrumbs.length}<Breadcrumb_Nav items={breadcrumbs} />{/if}
    <h1>{title}</h1>
    {#if meta}<p class="page-meta">{@render meta()}</p>{/if}
    {#if summary}<p class="lead">{summary}</p>{/if}
  </div>
</header>
