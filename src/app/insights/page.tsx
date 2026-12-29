import { insightsIndexMeta } from '../../brandContent'
import { InsightsIndexView } from '../pageViews'
import { createMetadata } from '../seo'

export const revalidate = 2592000 // 30 days; saving in /admin refreshes every page at once

export function generateMetadata() {
  return createMetadata(insightsIndexMeta, 'en')
}

export default function Page() {
  return <InsightsIndexView />
}
