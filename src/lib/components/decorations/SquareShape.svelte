<script module lang="ts">
    // Irregular vertical cutout lines inside the big dark square
    const CUTOUT_LINES = [
        { x: 96, width: 3.5, speed: 7.4, startAfter: 0.0 },
        { x: 108, width: 1.8, speed: 6.8, startAfter: 0.55 },
        { x: 132, width: 7.5, speed: 8.6, startAfter: 1.1 },
        { x: 149, width: 2.2, speed: 7.1, startAfter: 1.65 },
        { x: 186, width: 4.5, speed: 8.2, startAfter: 0.35 },
        { x: 201, width: 1.6, speed: 6.6, startAfter: 2.1 },
        { x: 214, width: 9.5, speed: 9.0, startAfter: 0.85 },
        { x: 256, width: 2.6, speed: 7.3, startAfter: 1.45 },
        { x: 268, width: 5.5, speed: 8.4, startAfter: 2.4 },
        { x: 304, width: 1.8, speed: 6.9, startAfter: 0.6 },
        { x: 318, width: 3.2, speed: 7.7, startAfter: 1.9 },
        { x: 336, width: 8.5, speed: 8.8, startAfter: 1.2 },
        { x: 368, width: 2.0, speed: 7.0, startAfter: 2.65 },
        { x: 394, width: 4.8, speed: 8.0, startAfter: 0.95 },
        { x: 407, width: 1.8, speed: 6.7, startAfter: 1.75 },
    ];
</script>

<script lang="ts">
    interface Props {
        extraClass?: string;
        delay?: number;
        squareDelay?: number;
    }

    let { extraClass = "", delay = 0.0, squareDelay = 0.3 }: Props = $props();

    const uid = $props.id();
    const clipId = `square-inside-${uid}`;
</script>

<div class="pointer-events-none select-none {extraClass}" aria-hidden="true">
    <svg
        viewBox="0 0 500 500"
        class="h-full w-full overflow-visible"
        fill="none"
    >
        <defs>
            <clipPath id={clipId}>
                <rect x="78" y="78" width="344" height="344" />
            </clipPath>
        </defs>

        <!-- Faint guide border behind the moving border lines -->
        <g stroke="var(--color-dark-12)" stroke-width="1.2">
            <polyline points="46,46 210,46" />
            <polyline points="290,46 454,46" />
            <polyline points="46,46 46,454 454,454 454,46" />
        </g>

        <!-- Outer border lines with continuous stroke progress animation -->
        <g>
            <polyline
                points="46,46 210,46"
                stroke="var(--color-dark)"
                stroke-width="2.5"
                pathLength="100"
                class="line-progress"
                style="--line-len: 100; --line-speed: 0.65s; --line-delay: {delay}s; --loop-speed: 7.8s; --loop-delay: {delay +
                    1.4}s;"
            />
            <polyline
                points="290,46 454,46"
                stroke="var(--color-dark)"
                stroke-width="2.5"
                pathLength="100"
                class="line-progress"
                style="--line-len: 100; --line-speed: 0.65s; --line-delay: {delay +
                    0.06}s; --loop-speed: 7.8s; --loop-delay: {delay + 1.9}s;"
            />
            <polyline
                points="46,46 46,454 454,454 454,46"
                stroke="var(--color-dark)"
                stroke-width="2.5"
                stroke-linejoin="miter"
                pathLength="100"
                class="line-progress"
                style="--line-len: 100; --line-speed: 1.15s; --line-delay: {delay +
                    0.12}s; --loop-speed: 9.6s; --loop-delay: {delay + 1.6}s;"
            />

            <!-- Corner squares -->
            <rect
                x="36"
                y="36"
                width="16"
                height="16"
                fill="var(--color-dark)"
                stroke="var(--color-dark)"
                stroke-width="1.5"
                pathLength="80"
                class="draw-line fade-fill"
                style="--line-len: 80; --line-speed: 0.45s; --line-delay: {delay +
                    0.28}s; --fill-delay: {delay + 0.52}s;"
            />
            <rect
                x="448"
                y="36"
                width="16"
                height="16"
                fill="var(--color-accent_secondary)"
                stroke="var(--color-dark)"
                stroke-width="1.5"
                pathLength="80"
                class="draw-line fade-fill"
                style="--line-len: 80; --line-speed: 0.45s; --line-delay: {delay +
                    0.34}s; --fill-delay: {delay + 0.58}s;"
            />
            <rect
                x="448"
                y="448"
                width="16"
                height="16"
                fill="var(--color-dark)"
                stroke="var(--color-dark)"
                stroke-width="1.5"
                pathLength="80"
                class="draw-line fade-fill"
                style="--line-len: 80; --line-speed: 0.45s; --line-delay: {delay +
                    0.4}s; --fill-delay: {delay + 0.64}s;"
            />

            <!-- Top center dash -->
            <line
                x1="230"
                y1="46"
                x2="270"
                y2="46"
                stroke="var(--color-dark)"
                stroke-width="3.5"
                pathLength="100"
                class="line-progress"
                style="--line-len: 100; --line-speed: 0.4s; --line-delay: {delay +
                    0.36}s; --loop-speed: 6.8s; --loop-delay: {delay + 2.1}s;"
            />
        </g>

        <!-- Big dark square -->
        <rect
            x="78"
            y="78"
            width="344"
            height="344"
            fill="var(--color-dark)"
            stroke="var(--color-dark)"
            stroke-width="2.5"
            pathLength="1400"
            class="draw-line fade-fill"
            style="--line-len: 1400; --line-speed: 0.95s; --line-delay: {delay +
                0.16}s; --fill-delay: {delay + squareDelay}s;"
        />

        <!-- Vertical cutout lines with continuous stroke progress animation -->
        <g clip-path="url(#{clipId})">
            {#each CUTOUT_LINES as line, i}
                <line
                    x1={line.x}
                    y1="76"
                    x2={line.x}
                    y2="424"
                    stroke="var(--color-accent_primary)"
                    stroke-width={line.width}
                    pathLength="100"
                    class="line-progress"
                    style="--line-len: 100; --line-speed: 0.85s; --line-delay: {delay +
                        0.4 +
                        i *
                            0.036}s; --loop-speed: {line.speed}s; --loop-delay: {delay +
                        1.6 +
                        line.startAfter}s;"
                />
            {/each}
        </g>
    </svg>
</div>
