import { defineConfig } from '@playwright/test';

export default defineConfig({
    webServer: {
        command: 'npm run dev -- --host 127.0.0.1',
        port: 5173
    },
    use: {
        baseURL: "http://127.0.0.1:5173"
    },
    testDir: 'e2e'
});
