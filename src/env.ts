import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PRIVATE_DATA_URL: { static: true },
	PUBLIC_SUPPORT_EMAIL: { public: true, static: true, schema: (value) => value }
});
