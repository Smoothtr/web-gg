import { homeMetaByLang } from '../brandContent'
import { generateCmsPageMetadata } from './routeMetadata'
import { HomeView } from './pageViews'

export const revalidate = 2592000 // 30 days; saving in /admin refreshes every page at once

export function generateMetadata() {
  return generateCmsPageMetadata('homepage', 'en', homeMetaByLang.en)
}

export default function Page() {
  return <HomeView lang="en" pageId="homepage" />
}
