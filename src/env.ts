import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    PUBLIC_ANALYTICS_ENABLED: {
        public: true,
        static: true
    },
    PUBLIC_GOOGLE_ANALYTICS_ID: {
        public: true,
        static: true
    }
});