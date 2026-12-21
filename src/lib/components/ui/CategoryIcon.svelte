<script lang="ts">
    import Icon from "$lib/components/icons/Icon.svelte";

    interface Props {
        icon: string;
        label: string;
        delay?: number;
        small?: boolean;
    }

    let { icon, label, delay = 0.2, small = false }: Props = $props();

    let boxSize = $derived(small ? "h-6 w-6" : "h-8 w-8");
    let iconSize = $derived(small ? "text-xs" : "text-sm");
</script>

<div
    class="inline-flex shrink-0 items-center justify-center rounded-md bg-accent_secondary text-dark shadow-sm {boxSize}"
    title={label}
>
    <Icon
        name={icon}
        {label}
        size={iconSize}
        delay={Math.round(delay * 1000)}
    />
</div>
