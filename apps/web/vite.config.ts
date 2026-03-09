import {defineConfig, loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import svg from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig(({mode}) => {
    const env = loadEnv(mode, process.cwd(), '');

    return {
        plugins: [
            tsconfigPaths(),
            svg({include: '**/*.svg'}),
            react({
                babel: {
                    plugins: [
                        [
                            '@emotion/babel-plugin',
                            {
                                autoLabel: 'dev-only', // Добавляет названия только в режиме разработки
                                labelFormat: '[local]', // Формат: имя переменной
                            },
                        ],
                    ],
                },
            }),
        ],
        server: {
            port: parseInt(env.VITE_WEB_PORT) || 5173,
        },
        define: {
            'process.env': env,
        },
    };
});
