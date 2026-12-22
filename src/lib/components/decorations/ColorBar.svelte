<script lang="ts">
    interface Props {
        extraClass?: string;
        delay?: number;
        isYellow?: boolean;
    }

    let { extraClass = "", delay = 0.4, isYellow = false }: Props = $props();
</script>

<div class="inline-flex items-center {extraClass}" aria-hidden="true">
    <svg viewBox="0 0 96 6" class="h-1.5 w-24" fill="none">
        <line
            x1="0"
            y1="3"
            x2="34"
            y2="3"
            stroke={!isYellow ? "var(--color-accent_secondary)" : "var(--color-accent_primary)"}
            stroke-width="4"
            pathLength="40"
            class="draw-line"
            style="--line-len: 40; --line-speed: 0.45s; --line-delay: {delay}s;"
        />
        <line
            x1="34"
            y1="3"
            x2="66"
            y2="3"
            stroke="var(--color-line-gray)"
            stroke-width="4"
            pathLength="40"
            class="draw-line"
            style="--line-len: 40; --line-speed: 0.45s; --line-delay: {delay +
                0.1}s;"
        />
        <line
            x1="66"
            y1="3"
            x2="96"
            y2="3"
            stroke="var(--color-dark)"
            stroke-width="4"
            pathLength="40"
            class="draw-line"
            style="--line-len: 40; --line-speed: 0.45s; --line-delay: {delay +
                0.2}s;"
        />
    </svg>
</div>
