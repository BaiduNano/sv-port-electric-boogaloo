<script module lang="ts">
    interface WaveConfig {
        y: number;
        height: number;
        width: number;
        phase: number; // fraction of period (0..1)
        speed: number;
        thickness: number;
    }

    // Wave widths divide 1440 evenly so moving left by 50% loops seamlessly
    const WAVE_CONFIGS: WaveConfig[] = [
        {
            y: 36,
            height: 16,
            width: 720,
            phase: 0.0,
            speed: 28,
            thickness: 1.4,
        },
        {
            y: 76,
            height: 18,
            width: 480,
            phase: 0.18,
            speed: 24,
            thickness: 1.4,
        },
        {
            y: 118,
            height: 20,
            width: 720,
            phase: 0.38,
            speed: 32,
            thickness: 1.5,
        },
        {
            y: 158,
            height: 15,
            width: 480,
            phase: 0.59,
            speed: 26,
            thickness: 1.3,
        },
        {
            y: 194,
            height: 14,
            width: 360,
            phase: 0.13,
            speed: 30,
            thickness: 1.3,
        },
    ];

    // Smooth cubic Bezier sine approximation (1 segment per quarter-wave, ~10x fewer nodes than polylines)
    function makeWavePath(wave: WaveConfig): string {
        const q = wave.width / 4;
        const c = q * 0.5122866; // optimal cubic Bezier handle for quarter sine
        const shift = wave.phase * wave.width;
        const startX = -shift;
        const cmds: string[] = [`M ${startX.toFixed(1)} ${wave.y.toFixed(1)}`];

        for (let x = startX; x < 2880 + wave.width; x += wave.width) {
            const y0 = wave.y;
            const yPeak = wave.y - wave.height;
            const yTrough = wave.y + wave.height;
            cmds.push(
                `C ${(x + c).toFixed(1)} ${y0.toFixed(1)}, ${(x + q - c).toFixed(1)} ${yPeak.toFixed(1)}, ${(x + q).toFixed(1)} ${yPeak.toFixed(1)}`,
                `C ${(x + q + c).toFixed(1)} ${yPeak.toFixed(1)}, ${(x + 2 * q - c).toFixed(1)} ${y0.toFixed(1)}, ${(x + 2 * q).toFixed(1)} ${y0.toFixed(1)}`,
                `C ${(x + 2 * q + c).toFixed(1)} ${y0.toFixed(1)}, ${(x + 3 * q - c).toFixed(1)} ${yTrough.toFixed(1)}, ${(x + 3 * q).toFixed(1)} ${yTrough.toFixed(1)}`,
                `C ${(x + 3 * q + c).toFixed(1)} ${yTrough.toFixed(1)}, ${(x + 4 * q - c).toFixed(1)} ${y0.toFixed(1)}, ${(x + 4 * q).toFixed(1)} ${y0.toFixed(1)}`,
            );
        }
        return cmds.join(" ");
    }

    const WAVES = WAVE_CONFIGS.map((wave) => ({
        path: makeWavePath(wave),
        speed: wave.speed,
        thickness: wave.thickness,
    }));
</script>

<script lang="ts">
    interface Props {
        extraClass?: string;
        delay?: number;
    }

    let { extraClass = "", delay = 0.2 }: Props = $props();
</script>

<div
    class="pointer-events-none absolute inset-0 overflow-hidden {extraClass}"
    aria-hidden="true"
>
    {#each WAVES as wave, i}
        <svg
            viewBox="0 0 2880 220"
            preserveAspectRatio="none"
            class="wave-move absolute inset-y-0 left-0 h-full"
            style="--wave-speed: {wave.speed}s;"
            fill="none"
        >
            <path
                d={wave.path}
                stroke="var(--color-wave-line)"
                stroke-width={wave.thickness}
                stroke-linecap="round"
                stroke-linejoin="round"
                pathLength="1800"
                class="draw-line"
                style="--line-len: 1800; --line-speed: 1.4s; --line-delay: {delay +
                    i * 0.08}s;"
            />
        </svg>
    {/each}
</div>
