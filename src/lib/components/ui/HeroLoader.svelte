<script lang="ts">
    import { fade } from "svelte/transition";
    import type { Snippet } from "svelte";
    import { isVideoUrl, markMediaLoaded } from "$lib/mediaPreloader";

    interface Props {
        src: string;
        onReady?: () => void;
        children?: Snippet;
    }

    let { src, onReady, children }: Props = $props();

    let heroReady = $state(false);

    $effect(() => {
        if (isVideoUrl(src) || typeof Image === "undefined") {
            heroReady = true;
            onReady?.();
            return;
        }

        let cancelled = false;
        const img = new Image();
        img.src = src;

        const done = () => {
            if (cancelled) return;
            if (img.naturalWidth > 0) markMediaLoaded(src, img);
            heroReady = true;
            onReady?.();
        };
        const ready = () => {
            img.decode?.().catch(() => {}).finally(done) ?? done();
        };

        if (img.complete && img.naturalWidth > 0) {
            ready();
        } else {
            img.onload = ready;
            img.onerror = done;
        }

        return () => {
            cancelled = true;
            img.onload = null;
            img.onerror = null;
        };
    });
</script>

{#if heroReady}
    {@render children?.()}
{/if}

{#if !heroReady}
    <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-accent_primary"
        out:fade={{ duration: 240 }}
        role="status"
        aria-label="Loading page"
    >
        <span
            class="font-mono text-xs font-semibold tracking-label text-dark uppercase"
        >
            LOADING
        </span>
    </div>
{/if}
