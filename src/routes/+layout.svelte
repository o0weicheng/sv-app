<script lang="ts">
  import '../app.css'

  import favicon from '$lib/assets/favicon.svg';
  import type { LayoutProps } from './$types'
  import { page } from '$app/state';

  let { data, children }: LayoutProps = $props();
</script>


<svelte:head>
  <title>{ page.data.title ?? data.title }</title>
  <link rel="icon" href={favicon} />
</svelte:head>

{@render children?.()}