const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl = new URL(
  productionHost
    ? `https://${productionHost.replace(/^https?:\/\//, '').replace(/\/$/, '')}`
    : 'https://omkarmozar.vercel.app',
)
