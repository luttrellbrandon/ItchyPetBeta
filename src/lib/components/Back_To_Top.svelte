<script lang="ts">
  // --------------------------------JavaScript----------------------------------
  import ArrowUp from '@lucide/svelte/icons/arrow-up';
</script>

<!-------------------------------HTML---------------------------------------->
<!-- Links to the main landmark (focusable via tabindex=-1 in the layout), so keyboard focus moves too. -->
<p class="back-to-top">
  <a class="text-link" href="#main"
    ><ArrowUp size={18} aria-hidden="true" />Back to top</a
  >
</p>
