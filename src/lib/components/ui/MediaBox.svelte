<script lang="ts">
    import { fade } from "svelte/transition";
    import type { MediaInfo } from "$lib/types";
    import { onScrollIntoView } from "$lib/scrollReveal";
    import Icon from "$lib/components/icons/Icon.svelte";

    interface Props {
        media: MediaInfo;
        extraClass?: string;
        mediaClass?: string;
        objectPosition?: string;
        delay?: number;
        speed?: number;
        fit?: "cover" | "contain";
        lazy?: boolean;
        noBg?: boolean;
    }

    let {
        media,
        extraClass = "",
        mediaClass = "",
        objectPosition,
        delay = 0,
        speed = 0.75,
        fit = "cover",
        lazy = false,
        noBg = false,
    }: Props = $props();

    let inViewport = $state(false);
    let loaded = $state(false);
    let failed = $state(false);
    let imgTag = $state<HTMLImageElement | null>(null);
    let videoTag = $state<HTMLVideoElement | null>(null);

    let shouldLoad = $derived(!lazy || inViewport);
    let fitStyle = $derived(
        fit === "contain" ? "object-contain" : "object-cover",
    );
    let isVideo = $derived(/\.(mp4|webm)(\?.*|#.*)?$/i.test(media.src));
    let mediaStyle = $derived(
        `--reveal-speed: ${speed}s; --reveal-delay: ${delay}ms;${objectPosition ? ` object-position: ${objectPosition};` : ""}`,
    );

    $effect(() => {
        void media.src;
        loaded = false;
        failed = false;

        if (!shouldLoad) return;

        if (imgTag && imgTag.complete && imgTag.naturalWidth > 0) {
            loaded = true;
        }
        if (videoTag && videoTag.readyState >= 2) {
            loaded = true;
        }
    });
</script>

<div
    class="relative flex h-full w-full items-center justify-center overflow-hidden {extraClass}"
    {@attach lazy
        ? onScrollIntoView(() => (inViewport = true), 0.01, "200px 0px")
        : undefined}
>
    {#key media.src}
        <!-- Top-to-bottom loading screen while image or video downloads -->
        {#if !loaded && !failed}
            <div
                class="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center overflow-hidden {noBg
                    ? ''
                    : 'bg-bg-light'}"
                out:fade={{ duration: 220 }}
                aria-hidden="true"
            >
                <div
                    class="loading-scan absolute inset-x-0 top-0 h-1/3"
                    style="background: linear-gradient(180deg, var(--color-transparent) 0%, var(--color-accent_secondary-glow) 50%, var(--color-transparent) 100%);"
                ></div>
                <div class="flex flex-col items-center gap-2">
                    <span class="h-1 w-10 rounded-full bg-dark-35"></span>
                    <span
                        class="font-mono text-micro font-semibold tracking-label text-gray uppercase"
                    >
                        LOADING
                    </span>
                </div>
            </div>
        {/if}

        {#if failed}
            <div
                class="flex h-full w-full flex-col items-center justify-center gap-2 bg-bg-light p-4 text-center"
                in:fade={{ duration: 300 }}
            >
                <Icon
                    name="nf-fa-image"
                    label="Media not found"
                    size="text-xl text-gray"
                />
                <span class="font-mono text-micro text-gray">{media.src}</span>
            </div>
        {:else if shouldLoad}
            {#if isVideo}
                <video
                    bind:this={videoTag}
                    src={media.src}
                    aria-label={media.alt}
                    autoplay
                    loop
                    muted
                    playsinline
                    preload={lazy ? "metadata" : "auto"}
                    onloadeddata={() => (loaded = true)}
                    oncanplay={() => (loaded = true)}
                    onerror={() => (failed = true)}
                    class="h-full w-full {fitStyle} {mediaClass} {loaded
                        ? 'reveal-top-down'
                        : 'opacity-0'}"
                    style={mediaStyle}
                ></video>
            {:else}
                <!-- Supports png, jpg, webp, svg, and autoplaying gif -->
                <img
                    bind:this={imgTag}
                    src={media.src}
                    alt={media.alt}
                    loading={lazy ? "lazy" : "eager"}
                    decoding="async"
                    fetchpriority={lazy ? "auto" : "high"}
                    onload={() => (loaded = true)}
                    onerror={() => (failed = true)}
                    class="h-full w-full {fitStyle} {mediaClass} {loaded
                        ? 'reveal-top-down'
                        : 'opacity-0'}"
                    style={mediaStyle}
                />
            {/if}
        {/if}
    {/key}
</div>
