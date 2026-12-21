import configJson from "./portfolio.json";
import type { Project, SiteConfig, SiteData } from "$lib/types";

// Loads supported image and video files inside src/lib/assets/ (excluding custom-icons, which are inlined as components)
const assetFiles = import.meta.glob(
    [
        "/src/lib/assets/**/*.{png,jpg,jpeg,webp,svg,gif,mp4,webm}",
        "!/src/lib/assets/custom-icons/**",
    ],
    {
        eager: true,
        import: "default",
    },
) as { [path: string]: string };

// Loads every project JSON file inside src/lib/data/projects/ in natural filename order
const projectFiles = import.meta.glob("/src/lib/data/projects/*.json", {
    eager: true,
    import: "default",
}) as { [path: string]: Project };

function getAssetUrl(fileName: string): string {
    if (
        fileName.startsWith("http://") ||
        fileName.startsWith("https://") ||
        fileName.startsWith("/")
    ) {
        return fileName;
    }
    const cleanName = fileName.replace(/^\.?\//, "");
    return assetFiles[`/src/lib/assets/${cleanName}`] ?? fileName;
}

const config = configJson as SiteConfig;
// Loads every project JSON file inside src/lib/data/projects/ in reverse order (newest first)
const projectList: Project[] = Object.entries(projectFiles)
    .sort(([pathA], [pathB]) =>
        pathB.localeCompare(pathA, undefined, { numeric: true }),
    )
    .map(([, project]) => project);

export function getProjectLinks(project: Project): [string, string][] {
    return Object.entries(project.links).filter(
        (pair): pair is [string, string] => Boolean(pair[1]),
    );
}

export const siteData: SiteData = {
    ...config,
    heroImage: {
        ...config.heroImage,
        src: getAssetUrl(config.heroImage.src),
    },
    projects: projectList.map((project) => {
        const previewSrc =
            project.media["preview-src"] || project.media["full-src"];
        const fullSrc =
            project.media["full-src"] || project.media["preview-src"];

        return {
            ...project,
            media: {
                ...project.media,
                "preview-src": getAssetUrl(previewSrc),
                "full-src": getAssetUrl(fullSrc),
            },
        };
    }),
};
