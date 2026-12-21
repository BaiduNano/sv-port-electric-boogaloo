<script lang="ts">
    import { fade } from "svelte/transition";

    interface Props {
        delay?: number;
    }

    let { delay = 220 }: Props = $props();
</script>

<!-- Frosted blur overlay with dark center gradient anchored across the bottom of the first page -->
<div
    class="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-8 w-full overflow-hidden backdrop-blur-md"
    style="background: linear-gradient(90deg, var(--color-transparent) 0%, var(--color-white-dim) 22%, var(--color-dark-70) 42%, var(--color-dark) 50%, var(--color-dark-70) 58%, var(--color-white-dim) 78%, var(--color-transparent) 100%);"
    in:fade={{ duration: 550, delay }}
    aria-hidden="true"
></div>
