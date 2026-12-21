<script lang="ts">
    interface Props {
        delay?: number;
        extraClass?: string;
    }

    let { delay = 0.12, extraClass = "" }: Props = $props();
</script>

<!-- Square and slash icon in the top-left corner -->
<div
    class="inline-flex flex-row items-center gap-2.5 select-none {extraClass}"
    aria-hidden="true"
>
    <svg viewBox="0 0 64 20" class="h-5 w-16 overflow-visible" fill="none">
        <rect
            x="2"
            y="4"
            width="12"
            height="12"
            fill="var(--color-dark)"
            stroke="var(--color-dark)"
            stroke-width="1.6"
            pathLength="50"
            class="draw-line fade-fill"
            style="--line-len: 50; --line-speed: 0.45s; --line-delay: {delay}s; --fill-delay: {delay +
                0.25}s;"
        />

        <line
            x1="24"
            y1="17"
            x2="33"
            y2="3"
            stroke="var(--color-dark)"
            stroke-width="2.2"
            pathLength="24"
            class="draw-line"
            style="--line-len: 24; --line-speed: 0.4s; --line-delay: {delay +
                0.14}s;"
        />
        <line
            x1="34"
            y1="17"
            x2="43"
            y2="3"
            stroke="var(--color-dark)"
            stroke-width="2.2"
            pathLength="24"
            class="draw-line"
            style="--line-len: 24; --line-speed: 0.4s; --line-delay: {delay +
                0.22}s;"
        />
        <line
            x1="44"
            y1="17"
            x2="53"
            y2="3"
            stroke="var(--color-accent_secondary)"
            stroke-width="2.2"
            pathLength="24"
            class="draw-line"
            style="--line-len: 24; --line-speed: 0.4s; --line-delay: {delay +
                0.3}s;"
        />
    </svg>
</div>
