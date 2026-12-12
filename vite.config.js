
import { defineConfig } from "vite";

export default defineConfig({
    base: "./",

    plugins: [
        {
            name: "generate-precache-manifest",

            generateBundle(_, bundle) {
                const files = [
                    "./",
                    "./index.html",
                    "./manifest.webmanifest",
                    "./icon-192.png",
                    "./icon-512.png",
                    ...Object.keys(bundle).map((file) => `./${file}`)
                ];

                this.emitFile({
                    type: "asset",
                    fileName: "precache-manifest.json",
                    source: JSON.stringify({ files })
                });
            }
        }
    ]
});
