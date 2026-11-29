export type MobileApp = {
  name: string
  description: string
  category: string
  /** Path under /public, e.g. /apps/my-app.png */
  icon: string
  playStoreUrl: string
}

export const mobilePortfolio = {
  developer: 'Next.Level',
  publishedCount: 19,
  platform: 'Google Play',
}

/**
 * Add verified apps here. Each entry renders as a card in the Mobile Apps section.
 * While empty, the section shows a portfolio summary linking to the developer page.
 */
export const mobileApps: MobileApp[] = []
