<script lang="ts">
    import { siteData } from "$lib/data/portfolio";
    import TopSection from "$lib/components/sections/TopSection.svelte";
    import SectionDivider from "$lib/components/decorations/SectionDivider.svelte";
    import MiddleBanner from "$lib/components/sections/MiddleBanner.svelte";
    import ProjectsSection from "$lib/components/sections/ProjectsSection.svelte";
</script>

<main class="flex min-h-screen w-full flex-col bg-bg-light text-dark">
    <TopSection data={siteData} />
    <SectionDivider delay={80} />
    <MiddleBanner data={siteData} />
    <ProjectsSection data={siteData} />
</main>
