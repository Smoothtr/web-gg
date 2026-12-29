import { compactPackageByLang } from '../../brandContent'
import { PackageDetailView } from '../pageViews'
import { generateCmsPageMetadata } from '../routeMetadata'

export const revalidate = 2592000 // 30 days; saving in /admin refreshes every page at once

export function generateMetadata() {
  return generateCmsPageMetadata('the-one-start', 'en', compactPackageByLang.en.consultant.meta)
}

export default function Page() {
  return <PackageDetailView lang="en" packageKey="consultant" pageId="the-one-start" />
}
