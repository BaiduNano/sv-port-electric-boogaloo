<script lang="ts">
    import { socialLinks } from "$lib/data/socials";
    import Button from "./Button.svelte";
    import SiteIcon from "$lib/components/icons/SiteIcon.svelte";
    import Icon from "$lib/components/icons/Icon.svelte";

    interface Props {
        small?: boolean;
        extraClass?: string;
        startDelay?: number;
    }

    let { small = false, extraClass = "", startDelay = 0.55 }: Props = $props();
</script>

<nav
    aria-label="Social links"
    class="flex flex-row flex-wrap gap-2 {extraClass}"
>
    {#each socialLinks as item, i}
        <Button
            href={item.url}
            target="_blank"
            color="white"
            {small}
            delay={startDelay + i * 0.06}
            label="{item.label} ({item.handle})"
            extraClass={small
                ? "min-w-social-sm flex-1"
                : "min-w-social flex-1"}
        >
            <span class="flex flex-row items-center gap-2">
                <SiteIcon
                    site={item.site}
                    textSize="text-sm"
                    svgSize="h-4 w-4"
                    delay={startDelay + i * 0.06}
                />
                <span class="font-mono text-xs font-bold tracking-wider">
                    {item.label}
                </span>
            </span>
            <Icon
                name="nf-fa-external_link"
                size="text-micro opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                delay={Math.round((startDelay + i * 0.06) * 1000)}
            />
        </Button>
    {/each}
</nav>
