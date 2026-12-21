<script lang="ts">
    import { fade, fly } from "svelte/transition";
    import type { Category, CategoryId, Project, SiteData } from "$lib/types";
    import { myName } from "$lib/data/socials";
    import { onScrollIntoView } from "$lib/scrollReveal";
    import DotBackground from "$lib/components/decorations/DotBackground.svelte";
    import WaveBackground from "$lib/components/decorations/WaveBackground.svelte";
    import ColorBar from "$lib/components/decorations/ColorBar.svelte";
    import Button from "$lib/components/ui/Button.svelte";
    import ProjectCard from "$lib/components/ui/ProjectCard.svelte";
    import ProjectModal from "$lib/components/ui/ProjectModal.svelte";
    import Icon from "$lib/components/icons/Icon.svelte";

    interface Props {
        data: SiteData;
    }

    let { data }: Props = $props();

    let show = $state(false);
    let selectedTab = $state<"all" | CategoryId>("all");
    let openProject = $state<Project | null>(null);

    let visibleProjects = $derived(
        selectedTab === "all"
            ? data.projects
            : data.projects.filter(
                  (project) => project.category === selectedTab,
              ),
    );

    let openCategory = $derived(
        openProject ? findCategory(openProject.category) : null,
    );

    function findCategory(id: CategoryId): Category {
        return (
            data.categories.find((cat) => cat.id === id) ?? data.categories[0]
        );
    }

    function openCard(project: Project) {
        if (!openProject) {
            history.pushState({ projectOpen: true }, "");
        }
        openProject = project;
    }

    function closeCard() {
        if (!openProject) return;
        if (history.state?.projectOpen) {
            history.back();
        } else {
            openProject = null;
        }
    }

    function handleBack() {
        if (openProject) {
            openProject = null;
        }
    }

    function handleWindowKey(event: KeyboardEvent) {
        if (event.key === "Escape" && openProject) {
            closeCard();
        }
    }
</script>

<svelte:window onkeydown={handleWindowKey} onpopstate={handleBack} />

<section
    id="projects"
    class="relative flex min-h-dvh w-full flex-1 flex-col overflow-hidden bg-bg-light px-4 py-12 sm:px-6 md:px-10 lg:px-12"
    aria-label="Projects"
    {@attach onScrollIntoView(() => (show = true), 0.08, "0px 0px -30px 0px", true)}
>
    {#if show}
        <DotBackground
            dotColor="var(--color-line-gray)"
            dotOpacity={0.75}
            showBorder={false}
            delay={80}
        />
        <WaveBackground delay={0.12} />

        <div
            class="relative z-10 mx-auto flex w-full max-w-site flex-col gap-8"
        >
            <!-- Title and Filter Buttons -->
            <div
                class="flex flex-col justify-between gap-4 pb-4 md:flex-row md:items-end"
            >
                <div
                    class="flex flex-col gap-2"
                    in:fly={{ x: -18, duration: 500, delay: 80 }}
                >
                    <ColorBar delay={0.12} />
                    <h2
                        class="m-0 font-display text-2xl font-bold tracking-tight text-dark uppercase sm:text-3xl"
                    >
                        PROJECTS
                    </h2>
                </div>

                <div class="flex flex-row flex-wrap items-center gap-2.5">
                    <Button
                        color="white"
                        small={true}
                        isActive={selectedTab === "all"}
                        delay={0.12}
                        onclick={() => (selectedTab = "all")}
                    >
                        <Icon
                            name="nf-fa-th_large"
                            size="text-xs"
                            delay={100}
                        />
                        <span>ALL ({data.projects.length})</span>
                    </Button>

                    {#each data.categories as cat, i}
                        <Button
                            color="white"
                            small={true}
                            isActive={selectedTab === cat.id}
                            delay={0.18 + i * 0.06}
                            onclick={() => (selectedTab = cat.id)}
                        >
                            <Icon
                                name={cat.icon}
                                size="text-xs"
                                delay={140 + i * 40}
                            />
                            <span>{cat.shortTitle}</span>
                        </Button>
                    {/each}
                </div>
            </div>

            <!-- Project Cards Grid -->
            <div class="flex flex-row flex-wrap items-stretch gap-6">
                {#each visibleProjects as project, i (project)}
                    <ProjectCard
                        {project}
                        category={findCategory(project.category)}
                        index={i}
                        onOpen={openCard}
                    />
                {/each}
            </div>

            <!-- Footer -->
            <footer
                class="mt-4 flex flex-row items-center justify-center pt-6"
                in:fade={{ duration: 450, delay: 250 }}
            >
                <span
                    class="rounded-full bg-white-glass px-5 py-1.5 font-mono text-xs font-bold tracking-label text-dark uppercase shadow-md"
                >
                    {myName.toUpperCase()} | {data.year}
                </span>
            </footer>
        </div>
    {/if}
</section>

<!-- Fullscreen Project Card Popup -->
{#if openProject && openCategory}
    <ProjectModal
        project={openProject}
        category={openCategory}
        onClose={closeCard}
    />
{/if}
