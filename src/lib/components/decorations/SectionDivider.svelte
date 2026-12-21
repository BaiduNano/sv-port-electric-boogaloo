<script lang="ts">
    import { fade } from "svelte/transition";
    import { onScrollIntoView } from "$lib/scrollReveal";

    interface Props {
        delay?: number;
    }

    let { delay = 80 }: Props = $props();
    let show = $state(false);
</script>

<div
    class="relative flex h-3.5 w-full items-center justify-center overflow-hidden bg-bg-light"
    {@attach onScrollIntoView(() => (show = true), 0.2)}
    aria-hidden="true"
>
    {#if show}
        <div
            class="pointer-events-none absolute inset-0"
            style="background: linear-gradient(90deg, var(--color-bg-light) 0%, var(--color-accent_primary) 16%, var(--color-accent_primary-light) 32%, var(--color-dark-soft) 46%, var(--color-dark) 50%, var(--color-dark-soft) 54%, var(--color-accent_primary-light) 68%, var(--color-accent_primary) 84%, var(--color-bg-light) 100%);"
            in:fade={{ duration: 550, delay }}
        ></div>
    {/if}
</div>
