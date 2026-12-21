export type CategoryId = "art" | "3d" | "games";

// Supports images (png, jpg, webp, svg, gif) and autoplaying videos (webm, mp4)
export interface MediaInfo {
    src: string;
    alt: string;
}

export type MediaOffset = number | string;

export interface ProjectMedia {
    "preview-src": string;
    "full-src": string;
    "x-offset"?: MediaOffset;
    "y-offset"?: MediaOffset;
}

export interface Category {
    id: CategoryId;
    title: string;
    shortTitle: string;
    icon: string;
}

export interface Project {
    title: string;
    code: string;
    category: CategoryId;
    year: string;
    description: string;
    media: ProjectMedia;
    "x-offset"?: MediaOffset;
    "y-offset"?: MediaOffset;
    // Key is a Nerd Font icon name (e.g. "nf-fa-twitter") or "pixiv" / "fanbox" / "vgen"
    links: { [iconName: string]: string | undefined };
}

export interface SiteConfig {
    year: string;
    nameTop: string;
    nameBottom: string;
    bigBgText: string;
    sideBgText: string;
    starCount: number;
    heroImage: MediaInfo;
    categories: Category[];
}

export interface SiteData extends SiteConfig {
    projects: Project[];
}
