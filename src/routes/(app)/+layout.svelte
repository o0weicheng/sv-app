<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

  import {Provider, Trigger} from "$lib/components/ui/sidebar";
  import AppSidebar from "$lib/components/app-sidebar.svelte"

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Provider>
  <AppSidebar />
  <main>
    <Trigger />
    {@render children?.()}
  </main>
</Provider>