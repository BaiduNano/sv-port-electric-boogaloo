// Downloads project images in the background after the hero loads,
// while giving priority to whatever image the user is currently viewing.

const loadedImages = new Map<string, HTMLImageElement>();
const queue: string[] = [];
const priorityTokens = new Map<symbol, string>();

let activeUrl: string | null = null;
let activeImg: HTMLImageElement | null = null;
let started = false;

export function isVideoUrl(url: string): boolean {
    return /\.(mp4|webm)(\?.*|#.*)?$/i.test(url);
}

export function isMediaLoaded(url: string): boolean {
    return loadedImages.has(url);
}

export function markMediaLoaded(url: string, img?: HTMLImageElement | null) {
    if (!url || isVideoUrl(url) || !img) return;
    loadedImages.set(url, img);

    const index = queue.indexOf(url);
    if (index !== -1) queue.splice(index, 1);
}

function shouldSkipPreload(): boolean {
    if (typeof window === "undefined" || typeof Image === "undefined") {
        return true;
    }
    const connection = (navigator as Navigator & {
        connection?: { saveData?: boolean };
    }).connection;
    return Boolean(connection?.saveData);
}

function stopActivePreload() {
    if (!activeImg || !activeUrl) return;

    const stoppedUrl = activeUrl;
    activeImg.onload = null;
    activeImg.onerror = null;
    activeImg.src = "";
    activeImg = null;
    activeUrl = null;

    // Put the stopped image back at the front so it resumes later
    if (!loadedImages.has(stoppedUrl) && !queue.includes(stoppedUrl)) {
        queue.unshift(stoppedUrl);
    }
}

function loadNext() {
    if (!started || activeImg || priorityTokens.size > 0 || queue.length === 0) {
        return;
    }

    const url = queue.shift()!;
    if (loadedImages.has(url) || isVideoUrl(url)) {
        loadNext();
        return;
    }

    const img = new Image();
    img.fetchPriority = "low";
    activeUrl = url;
    activeImg = img;

    const finish = (ok: boolean) => {
        if (activeImg !== img) return;
        if (ok && img.naturalWidth > 0) {
            loadedImages.set(url, img);
        }
        img.onload = null;
        img.onerror = null;
        activeImg = null;
        activeUrl = null;
        loadNext();
    };

    img.onload = () => {
        img.decode?.()
            .catch(() => {})
            .finally(() => finish(true)) ?? finish(true);
    };
    img.onerror = () => finish(false);
    img.src = url;
}

// Queues URLs to preload one at a time in the background (e.g. previews first, then full images)
export function startBackgroundPreload(urls: string[]) {
    if (shouldSkipPreload()) return;

    for (const url of urls) {
        if (
            !url ||
            isVideoUrl(url) ||
            loadedImages.has(url) ||
            activeUrl === url ||
            queue.includes(url)
        ) {
            continue;
        }
        queue.push(url);
    }

    started = true;
    loadNext();
}

// Pauses background preloading until the currently viewed image finishes or closes.
// Set cancelCurrent = true (used for the fullscreen modal) to stop an unrelated background download right away.
export function beginPriorityMedia(
    url: string,
    cancelCurrent = false,
): () => void {
    const token = Symbol("priority-media");
    priorityTokens.set(token, url);

    const index = queue.indexOf(url);
    if (index !== -1) queue.splice(index, 1);

    if (cancelCurrent && activeUrl && activeUrl !== url) {
        stopActivePreload();
    }

    return () => {
        if (!priorityTokens.delete(token)) return;
        loadNext();
    };
}
