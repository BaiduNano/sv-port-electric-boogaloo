<script module lang="ts">
    export type ButtonColor = "dark" | "white" | "accent" | "active" | "glass";

    const COLOR_STYLES: Record<ButtonColor, string> = {
        dark: "bg-dark-soft text-white hover:bg-dark hover:text-accent_primary",
        white: "bg-white text-dark hover:bg-dark-soft hover:text-accent_primary",
        accent: "bg-accent_primary text-dark hover:bg-dark-soft hover:text-accent_primary",
        active: "bg-dark-soft text-accent_primary",
        glass: "bg-white-glass text-dark hover:bg-dark-soft hover:text-white",
    };
</script>

<script lang="ts">
    import { scale } from "svelte/transition";
    import type { Snippet } from "svelte";

    interface Props {
        children?: Snippet;
        href?: string;
        target?: string;
        type?: "button" | "submit" | "reset";
        color?: ButtonColor;
        small?: boolean;
        isActive?: boolean;
        onlyIcon?: boolean;
        label?: string;
        tooltip?: string;
        extraClass?: string;
        delay?: number;
        onclick?: (event: MouseEvent) => void;
    }

    let {
        children,
        href,
        target,
        type = "button",
        color = "dark",
        small = false,
        isActive = false,
        onlyIcon = false,
        label,
        tooltip,
        extraClass = "",
        delay = 0.2,
        onclick,
    }: Props = $props();

    let clickWave = $state<{ id: number; x: number; y: number } | null>(null);
    let waveCount = 0;

    function showClickWave(event: PointerEvent) {
        const box = (
            event.currentTarget as HTMLElement
        ).getBoundingClientRect();
        clickWave = {
            id: ++waveCount,
            x: ((event.clientX - box.left) / box.width) * 100,
            y: ((event.clientY - box.top) / box.height) * 100,
        };
    }

    let activeColor = $derived<ButtonColor>(isActive ? "active" : color);
    let isDarkButton = $derived(
        activeColor === "dark" || activeColor === "active",
    );
    let dotColor = $derived(
        isDarkButton
            ? "bg-white-dim group-hover:bg-accent_primary"
            : "bg-dark-35 group-hover:bg-accent_primary",
    );
    let sizeStyle = $derived(
        onlyIcon
            ? "px-3 py-2 text-xs"
            : small
              ? "px-4 py-1.5 text-xs"
              : "px-6 py-2.5 text-sm",
    );
    let allClasses = $derived(
        `my-btn group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border-0 font-mono font-semibold tracking-wider uppercase shadow-md transition-all duration-200 ease-out hover:scale-102 hover:shadow-lg active:scale-100 active:shadow-sm ${sizeStyle} ${COLOR_STYLES[activeColor]} ${extraClass}`,
    );
</script>

{#snippet buttonInside()}
    <span
        class="btn-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-accent_primary-glow opacity-0"
        aria-hidden="true"
    ></span>

    {#if clickWave}
        {#key clickWave.id}
            <span
                class="btn-ripple pointer-events-none absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent_secondary-glow"
                style="left: {clickWave.x}%; top: {clickWave.y}%;"
                onanimationend={() => (clickWave = null)}
                aria-hidden="true"
            ></span>
        {/key}
    {/if}

    {#if !onlyIcon}
        <span
            class="pointer-events-none mr-2 inline-block h-1 w-1 shrink-0 rounded-full transition-colors duration-200 {dotColor}"
            aria-hidden="true"
        ></span>
    {/if}

    <span class="relative z-10 flex flex-1 items-center justify-center gap-2">
        {@render children?.()}
    </span>

    {#if !onlyIcon}
        <span
            class="pointer-events-none ml-2 inline-block h-1 w-1 shrink-0 rounded-full transition-colors duration-200 {dotColor}"
            aria-hidden="true"
        ></span>
    {/if}
{/snippet}

{#if href}
    <a
        {href}
        {target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        aria-label={label}
        title={tooltip}
        onpointerdown={showClickWave}
        {onclick}
        class={allClasses}
        in:scale={{
            duration: 360,
            delay: Math.round(delay * 350),
            start: 0.92,
        }}
    >
        {@render buttonInside()}
    </a>
{:else}
    <button
        {type}
        aria-label={label}
        title={tooltip}
        onpointerdown={showClickWave}
        {onclick}
        class={allClasses}
        in:scale={{
            duration: 360,
            delay: Math.round(delay * 350),
            start: 0.92,
        }}
    >
        {@render buttonInside()}
    </button>
{/if}

<style>
    .my-btn:hover .btn-shine {
        opacity: 1;
        animation: button-shine-anim 0.55s cubic-bezier(0.22, 1, 0.36, 1)
            forwards;
    }

    .btn-ripple {
        animation: click-ripple-anim 0.45s cubic-bezier(0.16, 1, 0.3, 1)
            forwards;
    }

    .my-btn:focus-visible {
        outline: 2px solid var(--color-dark);
        outline-offset: 2px;
    }
</style>
