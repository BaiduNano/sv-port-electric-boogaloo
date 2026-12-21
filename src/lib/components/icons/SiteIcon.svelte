<script module lang="ts">
    const ICON_NAMES: Record<string, string> = {
        twitter: "nf-fa-twitter",
        x: "nf-fa-twitter",
        github: "nf-fa-github",
        itchio: "nf-fa-gamepad",
        web: "nf-fa-globe",
        youtube: "nf-fa-youtube_play",
    };
</script>

<script lang="ts">
    import FanboxIcon from "./FanboxIcon.svelte";
    import Icon from "./Icon.svelte";
    import PixivIcon from "./PixivIcon.svelte";
    import VgenIcon from "./VgenIcon.svelte";

    interface Props {
        site: string;
        textSize?: string;
        svgSize?: string;
        extraClass?: string;
        delay?: number;
    }

    let {
        site,
        textSize = "text-sm",
        svgSize = "h-4 w-4",
        extraClass = "",
        delay = 0.15,
    }: Props = $props();

    let cleanName = $derived(site.trim().toLowerCase());
    let delayMs = $derived(Math.round(delay * 1000));
    let nerdFontName = $derived(
        cleanName.startsWith("nf-")
            ? cleanName
            : (ICON_NAMES[cleanName] ?? "nf-fa-external_link"),
    );
</script>

{#if cleanName === "pixiv"}
    <PixivIcon size={svgSize} {extraClass} delay={delayMs} />
{:else if cleanName === "fanbox"}
    <FanboxIcon size={svgSize} {extraClass} delay={delayMs} />
{:else if cleanName === "vgen"}
    <VgenIcon size={svgSize} {extraClass} delay={delayMs} />
{:else}
    <Icon
        name={nerdFontName}
        label={site}
        size={textSize}
        {extraClass}
        delay={delayMs}
    />
{/if}
