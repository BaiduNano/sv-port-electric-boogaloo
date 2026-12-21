<script lang="ts">
    import { fade } from "svelte/transition";

    interface Props {
        extraClass?: string;
        delay?: number;
        dotColor?: string;
        dotOpacity?: number;
        showBorder?: boolean;
    }

    let {
        extraClass = "",
        delay = 100,
        dotColor = "var(--color-accent_primary-darker)",
        dotOpacity = 0.65,
        showBorder = true,
    }: Props = $props();

    const id = $props.id();
    const patternId = `dots-${id}`;
</script>

<div
    class="pointer-events-none absolute inset-0 overflow-hidden {extraClass}"
    aria-hidden="true"
    in:fade={{ duration: 700, delay }}
>
    <svg class="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <pattern
                id={patternId}
                width="0.88rem"
                height="0.88rem"
                viewBox="0 0 14 14"
                patternUnits="userSpaceOnUse"
            >
                <circle
                    cx="2"
                    cy="2"
                    r="1.25"
                    fill={dotColor}
                    fill-opacity={dotOpacity}
                />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#{patternId})" />
        {#if showBorder}
            <rect
                x="0.63rem"
                y="0.63rem"
                width="calc(100% - 1.25rem)"
                height="calc(100% - 1.25rem)"
                fill="none"
                stroke="var(--color-dark-12)"
                stroke-width="1"
                pathLength="1000"
                class="draw-line"
                style="--line-len: 1000; --line-speed: 1.4s; --line-delay: 0.1s;"
            />
        {/if}
    </svg>
</div>
