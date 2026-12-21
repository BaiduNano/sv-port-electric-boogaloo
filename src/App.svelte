<script lang="ts">
    import { siteData } from "$lib/data/portfolio";
    import HeroLoader from "$lib/components/ui/HeroLoader.svelte";
    import TopSection from "$lib/components/sections/TopSection.svelte";
    import MiddleBanner from "$lib/components/sections/MiddleBanner.svelte";
    import ProjectsSection from "$lib/components/sections/ProjectsSection.svelte";
</script>

<HeroLoader src={siteData.heroImage.src}>
    <main class="flex min-h-screen w-full flex-col bg-bg-light text-dark">
        <TopSection data={siteData} />
        <MiddleBanner data={siteData} />
        <ProjectsSection data={siteData} />
    </main>
</HeroLoader>
