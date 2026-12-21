<script lang="ts">
    interface Props {
        count?: number;
        delay?: number;
        extraClass?: string;
    }

    let { count = 4, delay = 0.5, extraClass = "" }: Props = $props();

    let stars = $derived(Array.from({ length: count }, (_, i) => i));
</script>

<div
    class="flex flex-row items-center gap-1 {extraClass}"
    aria-label="{count} stars"
>
    {#each stars as i}
        <svg
            viewBox="0 0 28 26"
            class="star-blink h-6 w-6 overflow-visible"
            style="--star-delay: {1.4 + i * 0.32}s;"
            fill="none"
            aria-hidden="true"
        >
            <polygon
                points="14,1.5 18.2,12 26.5,19 14,16.2 1.5,19 9.8,12"
                fill="var(--color-dark)"
                stroke="var(--color-dark)"
                stroke-width="1.6"
                stroke-linejoin="miter"
                pathLength="100"
                class="draw-line fade-fill"
                style="--line-len: 100; --line-speed: 0.55s; --line-delay: {delay +
                    i * 0.09}s; --fill-delay: {delay + 0.25 + i * 0.09}s;"
            />
            <polygon
                points="14,7.5 16.5,13.5 14,12.5 11.5,13.5"
                fill="var(--color-accent_primary)"
                stroke="var(--color-accent_primary)"
                stroke-width="0.6"
                pathLength="40"
                class="draw-line fade-fill"
                style="--line-len: 40; --line-speed: 0.35s; --line-delay: {delay +
                    0.22 +
                    i * 0.09}s; --fill-delay: {delay + 0.35 + i * 0.09}s;"
            />
        </svg>
    {/each}
</div>
