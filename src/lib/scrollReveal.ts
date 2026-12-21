import type { Attachment } from "svelte/attachments";

interface ObserverBucket {
    observer: IntersectionObserver;
    callbacks: Map<Element, () => void>;
}

const buckets = new Map<string, ObserverBucket>();
const jumpReveals = new Set<() => void>();

function stopWatching(key: string, bucket: ObserverBucket, element: Element) {
    bucket.callbacks.delete(element);
    bucket.observer.unobserve(element);
    if (bucket.callbacks.size === 0) {
        bucket.observer.disconnect();
        buckets.delete(key);
    }
}

function getBucket(threshold: number, rootMargin: string): ObserverBucket {
    const key = `${threshold}|${rootMargin}`;
    const existing = buckets.get(key);
    if (existing) return existing;

    const callbacks = new Map<Element, () => void>();
    const observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const onShow = callbacks.get(entry.target);
                if (!onShow) continue;
                stopWatching(key, bucket, entry.target);
                onShow();
            }
        },
        { threshold, rootMargin },
    );

    const bucket: ObserverBucket = { observer, callbacks };
    buckets.set(key, bucket);
    return bucket;
}

// Reveals section layouts before smooth-scrolling so anchor jumps never stop short
export function scrollToSection(event: MouseEvent, sectionId: string) {
    event.preventDefault();

    for (const reveal of Array.from(jumpReveals)) {
        reveal();
    }

    requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        if (!target) return;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(history.state, "", `#${sectionId}`);
    });
}

// Runs a callback once when the element scrolls into view
export function onScrollIntoView(
    onShow: () => void,
    amountVisible = 0.12,
    margin = "0px 0px -30px 0px",
    revealOnJump = false,
): Attachment<HTMLElement> {
    return (element) => {
        if (typeof IntersectionObserver === "undefined") {
            onShow();
            return;
        }

        const key = `${amountVisible}|${margin}`;
        const bucket = getBucket(amountVisible, margin);

        const trigger = () => {
            stopWatching(key, bucket, element);
            jumpReveals.delete(trigger);
            onShow();
        };

        bucket.callbacks.set(element, trigger);
        bucket.observer.observe(element);
        if (revealOnJump) {
            jumpReveals.add(trigger);
        }

        return () => {
            stopWatching(key, bucket, element);
            jumpReveals.delete(trigger);
        };
    };
}
