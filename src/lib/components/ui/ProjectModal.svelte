<script lang="ts">
    import { fade, scale } from "svelte/transition";
    import type { Category, Project } from "$lib/types";
    import { getProjectLinks } from "$lib/data/portfolio";
    import FolderTabCurve from "$lib/components/decorations/FolderTabCurve.svelte";
    import Button from "./Button.svelte";
    import MediaBox from "./MediaBox.svelte";
    import CategoryIcon from "./CategoryIcon.svelte";
    import SiteIcon from "$lib/components/icons/SiteIcon.svelte";

    interface Props {
        project: Project;
        category: Category;
        onClose: () => void;
    }

    let { project, category, onClose }: Props = $props();

    let links = $derived(getProjectLinks(project));

    // Lock background page scrolling while the fullscreen modal is open
    $effect(() => {
        const html = document.documentElement;
        const body = document.body;
        const scrollbarWidth = window.innerWidth - html.clientWidth;
        const prevHtmlOverflow = html.style.overflow;
        const prevBodyOverflow = body.style.overflow;
        const prevBodyPaddingRight = body.style.paddingRight;

        html.style.overflow = "hidden";
        body.style.overflow = "hidden";
        if (scrollbarWidth > 0) {
            body.style.paddingRight = `${scrollbarWidth}px`;
        }

        return () => {
            html.style.overflow = prevHtmlOverflow;
            body.style.overflow = prevBodyOverflow;
            body.style.paddingRight = prevBodyPaddingRight;
        };
    });
</script>

<div
    class="fixed inset-0 z-50 flex flex-col overscroll-contain bg-dark-70 p-3 backdrop-blur-xs sm:p-6"
    role="dialog"
    aria-modal="true"
    aria-label={project.title}
    tabindex="-1"
    transition:fade={{ duration: 200 }}
>
    <button
        type="button"
        aria-label="Close popup background"
        class="absolute inset-0 cursor-default border-0 bg-transparent p-0"
        onclick={onClose}
    ></button>

    <div
        class="relative z-10 flex h-full w-full flex-col drop-shadow-popup"
        transition:scale={{ duration: 240, start: 0.96 }}
    >
        <!-- Top Folder Tab + Close Button -->
        <div class="flex h-12 flex-row items-end justify-between">
            <div class="flex h-12 flex-row items-end">
                <div
                    class="flex h-12 flex-row items-center gap-3 rounded-tl-2xl bg-dark-soft pl-5 pr-4"
                >
                    <CategoryIcon
                        icon={category.icon}
                        label={category.title}
                        small={true}
                        delay={0.05}
                    />
                    <span
                        class="font-mono text-xs font-bold tracking-label text-accent_primary uppercase sm:text-sm"
                    >
                        {project.title}
                    </span>
                </div>

                <FolderTabCurve
                    color="var(--color-dark-soft)"
                    sizeClass="h-12 w-10"
                />
            </div>

            <div class="flex h-12 items-center">
                <Button
                    color="accent"
                    small={true}
                    delay={0.05}
                    onclick={onClose}
                    label="Close popup"
                >
                    <span>CLOSE</span>
                </Button>
            </div>
        </div>

        <!-- Popup Body -->
        <div
            class="-mt-px flex flex-1 flex-col overflow-hidden rounded-tr-2xl rounded-b-2xl bg-white"
        >
            <div class="h-1.5 w-full bg-dark-soft" aria-hidden="true"></div>

            <div
                class="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain lg:flex-row"
            >
                <div
                    class="relative flex basis-1/2 shrink-0 items-center justify-center bg-bg-light p-5 lg:basis-auto lg:min-h-0 lg:flex-1 lg:p-8"
                >
                    <div
                        class="flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-white p-3 shadow-md"
                    >
                        <MediaBox
                            media={{
                                src: project.media["full-src"],
                                alt: project.title,
                            }}
                            fit="contain"
                            delay={60}
                        />
                    </div>
                </div>

                <div
                    class="flex w-full shrink-0 flex-col justify-between gap-6 p-6 sm:p-8 lg:w-popup-panel"
                >
                    <div class="flex flex-col gap-4">
                        <div
                            class="flex flex-row items-center justify-between gap-2"
                        >
                            <span
                                class="rounded-full bg-bg-light px-3 py-1 font-mono text-xs font-bold tracking-tag text-gray uppercase shadow-sm"
                            >
                                {category.shortTitle}
                            </span>
                            <span
                                class="font-mono text-xs font-bold tracking-label text-dark"
                            >
                                {project.year}
                            </span>
                        </div>

                        <h3
                            class="m-0 font-display text-2xl font-bold tracking-tight text-dark"
                        >
                            {project.title}
                        </h3>

                        <p
                            class="m-0 whitespace-pre-line font-sans text-sm leading-relaxed text-gray sm:text-base"
                        >
                            {project.description}
                        </p>
                    </div>

                    {#if links.length > 0}
                        <div class="flex flex-col gap-3 pt-2">
                            <span
                                class="font-mono text-micro font-bold tracking-label text-gray uppercase"
                            >
                                LINKS
                            </span>
                            <div class="flex flex-row flex-wrap gap-2.5">
                                {#each links as [site, url], i}
                                    <Button
                                        href={url}
                                        target="_blank"
                                        color="dark"
                                        onlyIcon={true}
                                        delay={0.1 + i * 0.05}
                                        label="Open {site}"
                                        tooltip={url}
                                    >
                                        <SiteIcon
                                            {site}
                                            textSize="text-sm"
                                            svgSize="h-4 w-4"
                                            delay={0.1}
                                            extraClass={"mx-2"}
                                        />
                                    </Button>
                                {/each}
                            </div>
                        </div>
                    {/if}
                </div>
            </div>
        </div>
    </div>
</div>
