// Tracks when the icon font (Nerd Fonts) finishes loading
export const iconFont = $state({ loaded: false });

let checking = false;

export function checkIconFont() {
    if (checking || typeof document === "undefined") return;
    checking = true;

    if (!("fonts" in document)) {
        iconFont.loaded = true;
        return;
    }

    // Fallback timer so icons still show if offline or very slow
    const timer = setTimeout(() => {
        iconFont.loaded = true;
    }, 5000);

    function waitForFontFace() {
        document.fonts.ready.then(() => {
            clearTimeout(timer);
            iconFont.loaded = true;
        });
    }

    const cssLink = document.getElementById(
        "nerd-fonts-css",
    ) as HTMLLinkElement | null;
    if (cssLink && cssLink.media === "print") {
        cssLink.addEventListener("load", waitForFontFace, { once: true });
        cssLink.addEventListener(
            "error",
            () => {
                clearTimeout(timer);
                iconFont.loaded = true;
            },
            { once: true },
        );
    } else {
        waitForFontFace();
    }
}
