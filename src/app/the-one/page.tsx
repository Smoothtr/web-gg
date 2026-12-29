import { compactTheOneByLang } from '../../brandContent'
import { TheOneView } from '../pageViews'
import { generateCmsPageMetadata } from '../routeMetadata'

export const revalidate = 2592000 // 30 days; saving in /admin refreshes every page at once

export function generateMetadata() {
  return generateCmsPageMetadata('the-one', 'en', compactTheOneByLang.en.meta)
}

export default function Page() {
  return <TheOneView lang="en" pageId="the-one" />
}
