<script lang="ts">
    import { fly } from "svelte/transition";
    import type { SiteData } from "$lib/types";
    import { myEmail, myName } from "$lib/data/socials";
    import { scrollToSection } from "$lib/scrollReveal";
    import DotBackground from "$lib/components/decorations/DotBackground.svelte";
    import SquareShape from "$lib/components/decorations/SquareShape.svelte";
    import BigBackgroundText from "$lib/components/decorations/BigBackgroundText.svelte";
    import TopLeftMark from "$lib/components/decorations/TopLeftMark.svelte";
    import PointerLine from "$lib/components/decorations/PointerLine.svelte";
    import StarRow from "$lib/components/decorations/StarRow.svelte";
    import SectionDivider from "$lib/components/decorations/SectionDivider.svelte";
    import MediaBox from "$lib/components/ui/MediaBox.svelte";
    import Button from "$lib/components/ui/Button.svelte";
    import SocialButtons from "$lib/components/ui/SocialButtons.svelte";
    import Icon from "$lib/components/icons/Icon.svelte";

    interface Props {
        data: SiteData;
    }

    let { data }: Props = $props();
</script>

<section
    class="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-accent_primary px-4 pb-0 pt-4 sm:px-6 md:px-10 lg:h-dvh lg:px-12"
    aria-label="Home section"
>
    <DotBackground delay={80} />
    <BigBackgroundText bottomText={data.bigBgText} sideText={data.sideBgText} />

    <!-- Top Navigation Bar -->
    <header
        class="relative z-20 mx-auto flex w-full max-w-site shrink-0 flex-row flex-wrap items-center justify-between gap-3 pb-2"
    >
        <div
            class="flex flex-row items-center"
            in:fly={{ y: -14, duration: 480, delay: 100 }}
        >
            <TopLeftMark delay={0.12} />
        </div>

        <div
            class="flex flex-row flex-wrap items-center gap-2"
            in:fly={{ y: -14, duration: 480, delay: 160 }}
        >
            <Button
                href="#projects"
                color="white"
                small={true}
                delay={0.2}
                onclick={(e) => scrollToSection(e, "projects")}
            >
                <Icon name="nf-fa-th_large" size="text-xs" delay={200} />
                <span>PROJECTS</span>
            </Button>
            <Button
                href="mailto:{myEmail}"
                color="dark"
                small={true}
                delay={0.28}
            >
                <Icon name="nf-fa-envelope" size="text-xs" delay={260} />
                <span class="normal-case">{myEmail}</span>
            </Button>
        </div>
    </header>

    <!-- Main Content: Hero image first on mobile, side-by-side on desktop -->
    <div
        class="relative z-10 mx-auto flex min-h-0 w-full max-w-site flex-1 flex-col items-center justify-center gap-6 pt-2 lg:flex-row lg:items-stretch lg:gap-12"
    >
        <!-- Hero Character + Background Square -->
        <div
            class="relative aspect-square w-full max-w-hero-stage shrink-0 lg:aspect-auto lg:h-full lg:max-w-none lg:flex-1"
        >
            <SquareShape
                delay={0.0}
                extraClass="absolute inset-0 flex items-center justify-center p-2 pb-6 sm:p-4 sm:pb-8 lg:p-8 lg:pb-16"
            />

            <div class="absolute inset-0 z-20 flex items-end justify-center">
                <MediaBox
                    media={data.heroImage}
                    fit="contain"
                    mediaClass="object-bottom"
                    delay={120}
                    speed={0.9}
                    noBg={true}
                    extraClass="items-end drop-shadow-hero"
                />
            </div>
        </div>

        <!-- Name, Roles, and Social Links -->
        <div
            class="relative z-30 flex w-full flex-col items-center pb-14 lg:flex-1 lg:self-center lg:pb-12"
        >
            <div
                class="flex w-full max-w-info flex-col gap-4"
                in:fly={{ x: 24, duration: 600, delay: 280 }}
            >
                <div class="flex flex-col gap-1.5">
                    <div class="relative flex flex-row items-center gap-2.5">
                        <PointerLine
                            delay={0.45}
                            extraClass="pointer-events-none absolute right-full top-1/2 mr-2.5 hidden h-pointer-h w-pointer-w -translate-y-1.5 lg:block"
                        />
                        <span
                            class="inline-block h-2.5 w-2.5 shrink-0 bg-dark lg:hidden"
                            aria-hidden="true"
                        ></span>
                        <h1
                            class="m-0 font-display text-3xl leading-none font-bold tracking-tight text-dark"
                        >
                            {myName}
                        </h1>
                    </div>

                    <StarRow
                        count={data.starCount}
                        delay={0.48}
                        extraClass="pl-5 lg:pl-0"
                    />
                </div>

                <!-- Roles (shown on first page only) -->
                <div
                    class="inline-flex w-fit flex-row flex-wrap items-center gap-2 rounded-full bg-white-glass px-4 py-1.5 shadow-md"
                >
                    {#each data.categories as item, i}
                        <span
                            class="font-mono text-xs font-bold tracking-wider text-dark opacity-50 uppercase"
                        >
                            {item.title}
                        </span>
                        {#if i < data.categories.length - 1}
                            <span
                                class="font-mono text-xs font-bold text-dark-35"
                            >
                                ·
                            </span>
                        {/if}
                    {/each}
                </div>

                <div class="flex flex-col gap-2 pt-1">
                    <span
                        class="font-mono text-xs font-bold tracking-label text-dark uppercase"
                    >
                        SOCIALS
                    </span>
                    <SocialButtons small={true} startDelay={0.54} />
                </div>

                <div class="flex flex-row flex-wrap items-center gap-2 pt-1">
                    <Button
                        href="#projects"
                        color="dark"
                        delay={0.76}
                        extraClass="w-full sm:flex-1"
                        onclick={(e) => scrollToSection(e, "projects")}
                    >
                        <span>PROJECTS</span>
                        <Icon
                            name="nf-fa-arrow_down"
                            size="text-xs"
                            delay={760}
                        />
                    </Button>
                </div>
            </div>
        </div>
    </div>

    <SectionDivider delay={220} />
</section>
