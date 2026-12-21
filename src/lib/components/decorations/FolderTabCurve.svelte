<script lang="ts">
    interface Props {
        color?: string;
        sizeClass?: string;
    }

    let { color = "var(--color-white)", sizeClass = "h-10 w-8" }: Props =
        $props();
</script>

<svg
    viewBox="0 0 32 40"
    class="-ml-px shrink-0 {sizeClass}"
    preserveAspectRatio="none"
    aria-hidden="true"
>
    <path
        d="M 0 0 L 4 0 C 12 0 16 14 22 28 C 25 35 28 40 32 40 L 0 40 Z"
        fill={color}
    />
</svg>
