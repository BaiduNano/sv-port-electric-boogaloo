<script lang="ts">
    import { siteData } from "$lib/data/portfolio";
    import { startBackgroundPreload } from "$lib/mediaPreloader";
    import HeroLoader from "$lib/components/ui/HeroLoader.svelte";
    import TopSection from "$lib/components/sections/TopSection.svelte";
    import MiddleBanner from "$lib/components/sections/MiddleBanner.svelte";
    import ProjectsSection from "$lib/components/sections/ProjectsSection.svelte";

    function preloadProjectImages() {
        const previewUrls = siteData.projects.map(
            (project) => project.media["preview-src"],
        );
        const fullUrls = siteData.projects.map(
            (project) => project.media["full-src"],
        );
        startBackgroundPreload([...previewUrls, ...fullUrls]);
    }
</script>

<HeroLoader src={siteData.heroImage.src} onReady={preloadProjectImages}>
    <main class="flex min-h-screen w-full flex-col bg-bg-light text-dark">
        <TopSection data={siteData} />
        <MiddleBanner data={siteData} />
        <ProjectsSection data={siteData} />
        <MiddleBanner
            data={siteData}
            minimal={true}
            yellowLine={true}
            autoHide={false}
        />
    </main>
</HeroLoader>
