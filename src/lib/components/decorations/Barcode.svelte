<script module lang="ts">
    // Standard Code 128 bar patterns (0 to 106)
    const PATTERNS: string[] = [
        "212222",
        "222122",
        "222221",
        "121223",
        "121322",
        "131222",
        "122213",
        "122312",
        "132212",
        "221213",
        "221312",
        "231212",
        "112232",
        "122132",
        "122231",
        "113222",
        "123122",
        "123221",
        "223211",
        "221132",
        "221231",
        "213212",
        "223112",
        "312131",
        "311222",
        "321122",
        "321221",
        "312212",
        "322112",
        "322211",
        "212123",
        "212321",
        "232121",
        "111323",
        "131123",
        "131321",
        "112313",
        "132113",
        "132311",
        "211313",
        "231113",
        "231311",
        "112133",
        "112331",
        "132131",
        "113123",
        "113321",
        "133121",
        "313121",
        "211331",
        "231131",
        "213113",
        "213311",
        "213131",
        "311123",
        "311321",
        "331121",
        "312113",
        "312311",
        "332111",
        "314111",
        "221411",
        "431111",
        "111224",
        "111422",
        "121124",
        "121421",
        "141122",
        "141221",
        "112214",
        "112412",
        "122114",
        "122411",
        "142112",
        "142211",
        "241211",
        "221114",
        "413111",
        "241112",
        "134111",
        "111242",
        "121142",
        "121241",
        "114212",
        "124112",
        "124211",
        "411212",
        "421112",
        "421211",
        "212141",
        "214121",
        "412121",
        "111143",
        "111341",
        "131141",
        "114113",
        "114311",
        "411113",
        "411311",
        "113141",
        "114131",
        "311141",
        "411131",
        "211412",
        "211214",
        "211232",
        "2331112",
    ];

    // Turns text into real scannable Code 128B bars
    function makeBarcode(input: string) {
        const padding = 10;
        const codes: number[] = [104]; // Start Code B
        let sum = 104;

        for (let i = 0; i < input.length; i++) {
            const code = Math.max(0, Math.min(95, input.charCodeAt(i) - 32));
            codes.push(code);
            sum += code * (i + 1);
        }

        codes.push(sum % 103); // Checksum digit
        codes.push(106); // Stop code

        let bits = "";
        for (const code of codes) {
            const pattern = PATTERNS[code];
            for (let j = 0; j < pattern.length; j++) {
                const bit = j % 2 === 0 ? "1" : "0";
                bits += bit.repeat(Number(pattern[j]));
            }
        }

        const bars: { centerX: number; width: number }[] = [];
        let x = padding;
        let i = 0;

        while (i < bits.length) {
            let width = 1;
            while (i + width < bits.length && bits[i + width] === bits[i]) {
                width++;
            }
            if (bits[i] === "1") {
                bars.push({ centerX: x + width / 2, width });
            }
            x += width;
            i += width;
        }

        return {
            totalWidth: x + padding,
            bars,
        };
    }
</script>

<script lang="ts">
    interface Props {
        text?: string;
        extraClass?: string;
        delay?: number;
    }

    let { text = "BaiduNano", extraClass = "", delay = 0.55 }: Props = $props();

    let barcode = $derived(makeBarcode(text));
</script>

<div
    class="inline-flex items-center {extraClass}"
    role="img"
    aria-label="Barcode for {text}"
>
    <svg
        viewBox="0 0 {barcode.totalWidth} 32"
        class="h-8 w-44 sm:w-52"
        fill="none"
        shape-rendering="crispEdges"
    >
        {#each barcode.bars as bar, i}
            <line
                x1={bar.centerX}
                y1="2"
                x2={bar.centerX}
                y2="30"
                stroke="var(--color-dark)"
                stroke-width={bar.width}
                pathLength="30"
                class="draw-line"
                style="--line-len: 30; --line-speed: 0.4s; --line-delay: {delay +
                    i * 0.015}s;"
            />
        {/each}
    </svg>
</div>
