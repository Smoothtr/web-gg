import { servicesMeta } from '../../brandContent'
import { ServicesView } from '../pageViews'
import { generateCmsPageMetadata } from '../routeMetadata'

export const revalidate = 2592000 // 30 days; saving in /admin refreshes every page at once

export function generateMetadata() {
  return generateCmsPageMetadata('services', 'en', servicesMeta)
}

export default function Page() {
  return <ServicesView lang="en" />
}
