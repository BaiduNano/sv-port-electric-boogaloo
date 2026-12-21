import type { Attachment } from "svelte/attachments";

interface ObserverBucket {
    observer: IntersectionObserver;
    callbacks: Map<Element, () => void>;
}

const buckets = new Map<string, ObserverBucket>();
const jumpRevealCallbacks = new Set<() => void>();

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
                callbacks.delete(entry.target);
                observer.unobserve(entry.target);
                onShow();
            }
            if (callbacks.size === 0) {
                observer.disconnect();
                buckets.delete(key);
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

    for (const reveal of Array.from(jumpRevealCallbacks)) {
        reveal();
    }

    requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        if (!target) return;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(history.state, "", `#${sectionId}`);
    });
}

// Runs a callback once when the element scrolls into view using a shared IntersectionObserver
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
            bucket.callbacks.delete(element);
            bucket.observer.unobserve(element);
            jumpRevealCallbacks.delete(trigger);
            if (bucket.callbacks.size === 0) {
                bucket.observer.disconnect();
                buckets.delete(key);
            }
            onShow();
        };

        bucket.callbacks.set(element, trigger);
        bucket.observer.observe(element);
        if (revealOnJump) {
            jumpRevealCallbacks.add(trigger);
        }

        return () => {
            bucket.callbacks.delete(element);
            bucket.observer.unobserve(element);
            jumpRevealCallbacks.delete(trigger);
            if (bucket.callbacks.size === 0) {
                bucket.observer.disconnect();
                buckets.delete(key);
            }
        };
    };
}
