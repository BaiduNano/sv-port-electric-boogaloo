<script lang="ts">
    interface Props {
        extraClass?: string;
        delay?: number;
    }

    let { extraClass = "", delay = 0.45 }: Props = $props();
</script>

<!-- Line pointing from the hero image to the BaiduNano title -->
<div class="pointer-events-none select-none {extraClass}" aria-hidden="true">
    <svg
        viewBox="0 0 180 140"
        class="h-full w-full overflow-visible"
        fill="none"
    >
        <rect
            x="6"
            y="128"
            width="8"
            height="8"
            fill="var(--color-dark)"
            stroke="var(--color-dark)"
            stroke-width="1.5"
            pathLength="40"
            class="draw-line fade-fill"
            style="--line-len: 40; --line-speed: 0.35s; --line-delay: {delay}s; --fill-delay: {delay +
                0.25}s;"
        />
        <rect
            x="4"
            y="126"
            width="12"
            height="12"
            stroke="var(--color-accent_secondary)"
            stroke-width="1.4"
            class="dot-pulse"
        />

        <polyline
            points="14,132 118,132 146,104 146,6 172,6"
            stroke="var(--color-dark)"
            stroke-width="1.6"
            stroke-linejoin="miter"
            pathLength="380"
            class="draw-line"
            style="--line-len: 380; --line-speed: 0.85s; --line-delay: {delay +
                0.08}s;"
        />

        <rect
            x="172"
            y="2.5"
            width="7"
            height="7"
            fill="var(--color-dark)"
            stroke="var(--color-dark)"
            stroke-width="1.5"
            pathLength="40"
            class="draw-line fade-fill"
            style="--line-len: 40; --line-speed: 0.35s; --line-delay: {delay +
                0.72}s; --fill-delay: {delay + 0.85}s;"
        />
    </svg>
</div>
