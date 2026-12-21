<script lang="ts">
    import { fly } from "svelte/transition";
    import type { SiteData } from "$lib/types";
    import { myName } from "$lib/data/socials";
    import { onScrollIntoView } from "$lib/scrollReveal";
    import DotBackground from "$lib/components/decorations/DotBackground.svelte";
    import WaveBackground from "$lib/components/decorations/WaveBackground.svelte";
    import CornerLogo from "$lib/components/decorations/CornerLogo.svelte";
    import ColorBar from "$lib/components/decorations/ColorBar.svelte";
    import Barcode from "$lib/components/decorations/Barcode.svelte";
    import YearBadge from "$lib/components/decorations/YearBadge.svelte";

    interface Props {
        data: SiteData;
    }

    let { data }: Props = $props();
    let show = $state(false);
</script>

<!-- Desktop banner between hero and projects (hidden on mobile) -->
<section
    class="relative hidden min-h-banner w-full flex-col overflow-hidden bg-bg-light lg:flex"
    aria-label="Portfolio banner"
    {@attach onScrollIntoView(() => (show = true), 0.15, "0px 0px -30px 0px", true)}
>
    {#if show}
        <DotBackground
            dotColor="var(--color-line-gray)"
            dotOpacity={0.8}
            showBorder={false}
            delay={80}
        />
        <WaveBackground delay={0.15} />

        <div class="relative z-10 w-full px-12 py-9">
            <div
                class="mx-auto flex w-full max-w-site flex-row items-center justify-between gap-6"
            >
                <div class="flex flex-1 flex-col items-start">
                    <CornerLogo
                        smallLabel="PORTFOLIO"
                        topWord={data.nameTop}
                        bottomWord={data.nameBottom}
                    />
                </div>

                <div class="flex shrink-0 flex-col items-center gap-3 px-8">
                    <ColorBar delay={0.25} />
                    <div
                        class="flex flex-row items-center"
                        in:fly={{ y: 12, duration: 500, delay: 320 }}
                    >
                        <Barcode text={myName} delay={0.38} />
                    </div>
                </div>

                <div class="flex flex-1 flex-col items-end">
                    <YearBadge year={data.year} />
                </div>
            </div>
        </div>

        <div
            class="relative mt-auto h-2 w-full bg-accent_secondary"
            aria-hidden="true"
        >
            <svg class="h-full w-full" preserveAspectRatio="none">
                <line
                    x1="0"
                    y1="4"
                    x2="100%"
                    y2="4"
                    stroke="var(--color-accent_secondary-dark)"
                    stroke-width="2"
                    pathLength="1000"
                    class="draw-line"
                    style="--line-len: 1000; --line-speed: 1s; --line-delay: 0.25s;"
                />
            </svg>
        </div>
    {/if}
</section>
