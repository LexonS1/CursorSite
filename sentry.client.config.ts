import * as Sentry from "@sentry/nextjs";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
	const tracesSampleRate =
		process.env.NODE_ENV === "production" ? 0.1 : 1.0;

	Sentry.init({
		dsn,
		tracesSampleRate,
		debug: false,
		replaysOnErrorSampleRate: 1.0,
		replaysSessionSampleRate: 0.1,
	});
}
