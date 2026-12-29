import { contactMeta } from '../../brandContent'
import { ContactView } from '../pageViews'
import { generateCmsPageMetadata } from '../routeMetadata'

export const revalidate = 2592000 // 30 days; saving in /admin refreshes every page at once

export function generateMetadata() {
  return generateCmsPageMetadata('contact', 'en', contactMeta)
}

export default function Page() {
  return <ContactView lang="en" />
}
