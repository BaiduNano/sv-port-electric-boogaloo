<script lang="ts">
    import { scale } from "svelte/transition";
    import { iconFont, checkIconFont } from "$lib/fontLoader.svelte";

    interface Props {
        name: string;
        label?: string;
        size?: string;
        extraClass?: string;
        delay?: number;
    }

    let {
        name,
        label = "",
        size = "text-base",
        extraClass = "",
        delay = 150,
    }: Props = $props();

    checkIconFont();
</script>

{#if iconFont.loaded}
    <span
        class="nerd-icon nf {name} {size} {extraClass}"
        aria-label={label || undefined}
        aria-hidden={label ? undefined : "true"}
        role={label ? "img" : undefined}
        in:scale={{ duration: 320, delay, start: 0.6 }}
    ></span>
{:else}
    <!-- Loading pulse while icon font downloads -->
    <span
        class="icon-loading inline-flex items-center justify-center rounded-sm bg-current opacity-40 {size} {extraClass}"
        aria-hidden="true"
    ></span>
{/if}
