<script lang="ts">
    import { fly } from "svelte/transition";

    interface Props {
        bottomText?: string;
        sideText?: string;
    }

    let { bottomText = "WELCOME", sideText = "BAIDUNANO" }: Props = $props();
</script>

<!-- Big faded text along the bottom of the first section -->
<div
    class="pointer-events-none absolute inset-x-0 bottom-0 flex select-none items-end justify-center overflow-hidden leading-none"
    aria-hidden="true"
>
    <svg
        viewBox="0 0 1200 185"
        class="w-full max-w-none translate-y-2"
        preserveAspectRatio="xMidYMax meet"
    >
        <text
            x="50%"
            y="168"
            text-anchor="middle"
            font-family="var(--font-display)"
            font-size="185"
            font-weight="700"
            letter-spacing="18"
            fill="var(--color-white-faded)"
            stroke="var(--color-white)"
            stroke-width="2"
            pathLength="1000"
            class="draw-line fade-fill"
            style="--line-len: 1000; --line-speed: 1.3s; --line-delay: 0.25s; --fill-delay: 0.75s;"
        >
            {bottomText}
        </text>
    </svg>
</div>

<!-- Side vertical text on the right edge -->
<div
    class="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 select-none md:flex"
    aria-hidden="true"
    in:fly={{ x: 24, duration: 750, delay: 450 }}
>
    <span
        class="vertical-text font-display text-vertical font-bold tracking-label text-accent_primary-dark uppercase"
    >
        {sideText}
    </span>
</div>
