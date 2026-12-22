<script lang="ts">
    import { fly } from "svelte/transition";

    interface Props {
        smallLabel?: string;
        topWord?: string;
        bottomWord?: string;
        isYellow?: boolean;
    }

    let {
        smallLabel = "PORTFOLIO",
        topWord = "BAIDU",
        bottomWord = "NANO",
        isYellow = false
    }: Props = $props();
</script>

<div
    class="flex flex-col select-none"
    in:fly={{ x: -18, duration: 550, delay: 200 }}
>
    <span
        class="font-mono text-micro font-bold tracking-brand text-dark uppercase"
    >
        {smallLabel}
    </span>
    <div class="mt-0.5 flex flex-row items-end gap-2">
        <div class="flex flex-col leading-compressed">
            <span
                class="font-display text-2xl font-bold tracking-tight text-dark uppercase"
            >
                {topWord}
            </span>
            <span
                class="font-display text-2xl font-bold tracking-tight text-dark uppercase"
            >
                {bottomWord}
            </span>
        </div>

        <div
            class="relative mb-0.5 flex h-8 w-8 items-center justify-center bg-dark"
            aria-hidden="true"
        >
            <svg
                class="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 32 32"
                fill="none"
            >
                <rect
                    x="1"
                    y="1"
                    width="30"
                    height="30"
                    stroke="var(--color-dark)"
                    stroke-width="2"
                    pathLength="120"
                    class="draw-line"
                    style="--line-len: 120; --line-speed: 0.7s; --line-delay: 0.4s;"
                />
                <rect
                    x="2"
                    y="2"
                    width="5"
                    height="5"
                    fill={!isYellow ? "var(--color-accent_secondary)" : "var(--color-accent_primary)"}
                />
                <line
                    x1="10"
                    y1="23"
                    x2="22"
                    y2="9"
                    stroke="var(--color-white)"
                    stroke-width="2"
                    pathLength="30"
                    class="draw-line"
                    style="--line-len: 30; --line-speed: 0.55s; --line-delay: 0.5s;"
                />
            </svg>
        </div>
    </div>
</div>
