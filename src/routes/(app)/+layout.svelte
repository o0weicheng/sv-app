<script lang="ts">
  import { enhance } from '$app/forms';
  import {Provider, Trigger} from "$lib/components/ui/sidebar";
  import AppSidebar from "$lib/components/app-sidebar.svelte"
  import * as NavigationMenu from "$lib/components/ui/navigation-menu/index.js";
  import { Button } from "$lib/components/ui/button/index.js";

	let { children } = $props();
</script>


<Provider>
  <AppSidebar />
  <main>
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <Trigger />
        </NavigationMenu.Item>
        <form method="post" action="../login?/logout" use:enhance>
          <NavigationMenu.Item>
            <Button variant="link" type="submit">注销</Button>
          </NavigationMenu.Item>
        </form>
      </NavigationMenu.List>
    </NavigationMenu.Root>
    {@render children?.()}
  </main>
</Provider>