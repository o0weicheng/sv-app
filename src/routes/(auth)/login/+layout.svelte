<script lang="ts">
  const { children } = $props()
</script>

<div class="h-screen w-screen flex items-center justify-center bg-gray-100">
  <div class="w-[400px]">
    {@render children()}
  </div>
</div>
