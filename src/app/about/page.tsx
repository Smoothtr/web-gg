import { aboutMetaByLang } from '../../brandContent'
import { AboutView } from '../pageViews'
import { generateCmsPageMetadata } from '../routeMetadata'

export const revalidate = 2592000 // 30 days; saving in /admin refreshes every page at once

export function generateMetadata() {
  return generateCmsPageMetadata('about', 'en', aboutMetaByLang.en)
}

export default function Page() {
  return <AboutView lang="en" pageId="about" />
}
