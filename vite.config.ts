import { defineConfig } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import * as Asciidoctor from 'asciidoctor';
// https://vite.dev/config/

const adoc = Asciidoctor.default();
export default defineConfig({
    define: {
        global: 'window',
    },
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset()] }),
        {
            name: 'asciidoc-loader',
            transform(src: string, id: string) {
                if (id.endsWith('.adoc')) {
                    const doc = adoc.load(src);
                    const attributes = doc.getAttributes();
                    const html = doc.convert();
                    return {
                        code: `export const attributes = ${JSON.stringify(attributes)};\nexport default ${JSON.stringify(html)};`,
                    };
                }
            },
        },
    ],
});
