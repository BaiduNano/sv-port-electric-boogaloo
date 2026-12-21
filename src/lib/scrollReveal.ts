import type { Attachment } from "svelte/attachments";

interface ObserverBucket {
    observer: IntersectionObserver;
    callbacks: Map<Element, () => void>;
}

const buckets = new Map<string, ObserverBucket>();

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

// Runs a callback once when the element scrolls into view using a shared IntersectionObserver
export function onScrollIntoView(
    onShow: () => void,
    amountVisible = 0.12,
    margin = "0px 0px -30px 0px",
): Attachment<HTMLElement> {
    return (element) => {
        if (typeof IntersectionObserver === "undefined") {
            onShow();
            return;
        }

        const key = `${amountVisible}|${margin}`;
        const bucket = getBucket(amountVisible, margin);
        bucket.callbacks.set(element, onShow);
        bucket.observer.observe(element);

        return () => {
            bucket.callbacks.delete(element);
            bucket.observer.unobserve(element);
            if (bucket.callbacks.size === 0) {
                bucket.observer.disconnect();
                buckets.delete(key);
            }
        };
    };
}
