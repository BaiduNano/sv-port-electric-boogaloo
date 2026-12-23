<script module lang="ts">
    import type { MediaOffset } from "$lib/types";

    const POSITION_WORDS = new Set(["top", "bottom", "left", "right", "center"]);

    // Converts a simple offset like -25, "-40%", or "top" into a CSS object-position value
    function formatOffset(offset: MediaOffset | undefined): string {
        if (offset === undefined || offset === "" || offset === 0) return "50%";

        const value = typeof offset === "number" ? `${offset}%` : offset.trim();
        const lower = value.toLowerCase();
        if (!lower || lower === "0" || lower === "0%" || lower === "0px") return "50%";
        if (POSITION_WORDS.has(lower)) return lower;

        const amount = /^[+-]?\d+(\.\d+)?$/.test(value) ? `${value}%` : value;
        return amount.startsWith("-")
            ? `calc(50% - ${amount.slice(1)})`
            : `calc(50% + ${amount.replace(/^\+/, "")})`;
    }
</script>

<script lang="ts">
    import { fly } from "svelte/transition";
    import type { Category, Project } from "$lib/types";
    import { getProjectLinks } from "$lib/data/portfolio";
    import { onScrollIntoView } from "$lib/scrollReveal";
    import FolderTabCurve from "$lib/components/decorations/FolderTabCurve.svelte";
    import MediaBox from "./MediaBox.svelte";
    import CategoryIcon from "./CategoryIcon.svelte";
    import Button from "./Button.svelte";
    import SiteIcon from "$lib/components/icons/SiteIcon.svelte";

    interface Props {
        project: Project;
        category: Category;
        index?: number;
        onOpen: (project: Project) => void;
    }

    let { project, category, index = 0, onOpen }: Props = $props();

    let show = $state(false);
    let descBox = $state<HTMLParagraphElement | null>(null);
    let isLongDesc = $state(false);
    let links = $derived(getProjectLinks(project));
    let previewPosition = $derived.by(() => {
        const x = project.media["x-offset"] ?? project["x-offset"];
        const y = project.media["y-offset"] ?? project["y-offset"];
        return x === undefined && y === undefined
            ? undefined
            : `${formatOffset(x)} ${formatOffset(y)}`;
    });

    $effect(() => {
        void project.description;
        if (!descBox) return;

        const updateOverflow = () => {
            if (descBox) {
                isLongDesc = descBox.scrollHeight > descBox.clientHeight + 1;
            }
        };

        updateOverflow();
        if (typeof ResizeObserver === "undefined") return;

        const observer = new ResizeObserver(updateOverflow);
        observer.observe(descBox);
        return () => observer.disconnect();
    });

    function handleKey(event: KeyboardEvent) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onOpen(project);
        }
    }
</script>

<article
    class="flex basis-full shrink-0 grow-0 flex-col md:basis-card-2 lg:basis-card-3"
    {@attach onScrollIntoView(() => (show = true), 0.1)}
>
    {#if show}
        <div
            role="button"
            tabindex="0"
            aria-label="Open {project.title} preview"
            onclick={() => onOpen(project)}
            onkeydown={handleKey}
            in:fly={{ y: 24, duration: 520, delay: (index % 3) * 85 }}
            class="folder-card group flex h-full cursor-pointer flex-col drop-shadow-card transition-all duration-200 ease-out hover:scale-102 hover:drop-shadow-card-hover active:scale-100"
        >
            <!-- Folder Top Tab + Sloped Edge -->
            <div class="flex h-10 flex-row items-end">
                <div
                    class="flex h-10 flex-row items-center gap-2 rounded-tl-xl bg-white pl-3.5 pr-2"
                >
                    <CategoryIcon
                        icon={category.icon}
                        label={category.title}
                        small={true}
                        delay={0.15 + (index % 3) * 0.06}
                    />
                    <span
                        class="font-mono text-xs font-bold tracking-wider text-dark uppercase"
                    >
                        {project.code}
                    </span>
                </div>

                <FolderTabCurve />

                <div class="ml-auto flex h-10 items-center pr-2">
                    <span
                        class="rounded-full bg-white-glass px-2.5 py-0.5 font-mono text-micro font-semibold tracking-tag text-gray uppercase shadow-sm"
                    >
                        {category.shortTitle} - {project.year}
                    </span>
                </div>
            </div>

            <!-- Folder Body -->
            <div
                class="-mt-px flex flex-1 flex-col overflow-hidden rounded-tr-xl rounded-b-xl bg-white"
            >
                <div class="p-3 pb-0">
                    <div
                        class="relative aspect-video w-full overflow-hidden rounded-lg bg-bg-light"
                    >
                        <MediaBox
                            media={{
                                src: project.media["preview-src"],
                                alt: project.title,
                            }}
                            objectPosition={previewPosition}
                            lazy={true}
                            delay={80 + (index % 3) * 60}
                            speed={0.7}
                        />
                    </div>
                </div>

                <div class="flex flex-1 flex-col justify-between gap-4 p-4">
                    <div class="flex flex-col gap-2">
                        <h3
                            class="m-0 font-display text-lg font-bold tracking-tight text-dark transition-colors duration-200 group-hover:text-accent_secondary-dark"
                        >
                            {project.title}
                        </h3>
                        <p
                            bind:this={descBox}
                            class="desc-preview m-0 overflow-hidden whitespace-pre-line font-sans text-sm leading-relaxed text-gray {isLongDesc
                                ? 'desc-fade'
                                : ''}"
                        >
                            {project.description}
                        </p>
                    </div>

                    {#if links.length > 0}
                        <div
                            class="flex flex-row flex-wrap items-center justify-between gap-2 pt-1"
                        >
                            <span
                                class="font-mono text-micro font-semibold tracking-tag text-gray uppercase"
                            >
                                LINKS
                            </span>
                            <div
                                class="flex flex-row flex-wrap items-center gap-2"
                            >
                                {#each links as [site, url], i}
                                    <Button
                                        href={url}
                                        target="_blank"
                                        color="white"
                                        onlyIcon={true}
                                        delay={0.2 + i * 0.05}
                                        label="Open {site}"
                                        tooltip={url}
                                        onclick={(e) => e.stopPropagation()}
                                    >
                                        <SiteIcon
                                            {site}
                                            textSize="text-sm"
                                            svgSize="h-4 w-4"
                                            delay={0.2 + i * 0.05}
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
    {/if}
</article>

<style>
    .folder-card:focus-visible {
        outline: 2px solid var(--color-dark);
        outline-offset: 4px;
        border-radius: 0.75rem;
    }

    /* Limit preview card description to 1 line height */
    .desc-preview {
        height: 1.63em;
    }

    /* Fade vertically when description is longer than 1 line */
    .desc-fade {
        -webkit-mask-image: linear-gradient(
            to bottom,
            var(--color-dark) 15%,
            var(--color-transparent) 100%
        );
        mask-image: linear-gradient(
            to bottom,
            var(--color-dark) 15%,
            var(--color-transparent) 100%
        );
    }
</style>
