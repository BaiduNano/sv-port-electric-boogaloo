<script lang="ts">
    import { fly } from "svelte/transition";

    interface Props {
        year?: string;
        isYellow?: boolean;
    }

    let { year = "2026", isYellow = false}: Props = $props();
</script>

<div
    class="flex flex-col items-end select-none"
    in:fly={{ x: 18, duration: 550, delay: 300 }}
>
    <div
        class="flex items-center gap-2 rounded-full bg-dark-soft px-4 py-1.5 shadow-md"
    >
        <span
            class="inline-block h-1.5 w-1.5 rounded-full {!isYellow ? "bg-accent_secondary" : "bg-accent_primary"}"
            aria-hidden="true"
        ></span>
        <span
            class="font-mono text-micro font-semibold tracking-label text-white"
        >
            {year}
        </span>
    </div>
</div>
