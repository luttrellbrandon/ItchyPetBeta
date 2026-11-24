<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import Content_Page from '$lib/components/Content_Page.svelte';

  let { data } = $props();
</script>

<Content_Page
  page={data.page}
  breadcrumbs={[
    { label: 'Home', href: '/' },
    { label: data.page.title, href: '/style-guide/' }
  ]}
/>
