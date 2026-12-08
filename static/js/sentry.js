/* global Sentry, screenly */

// Report errors to Sentry when the global sentry_dsn setting is set.
// With it empty, nothing is initialised and nothing is sent.
;(function () {
  const dsn = window.screenly?.settings?.sentry_dsn
  if (!dsn || !window.Sentry) return
  Sentry.init({ dsn })
  Sentry.setTag('edge_app', 'powerbi-legacy-app')
})()
