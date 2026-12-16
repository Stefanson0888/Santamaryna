import SiteShell from '@/components/SiteShell'
import BusinessPage from '@/components/BusinessPage'

export const metadata = {
  title: 'SantaMaryna Studio — AI Creative, Development & Automation',
  description: 'AI video and visuals, websites and AI automation for businesses. Create. Build. Automate.',
}

export default function Page() {
  return (
    <SiteShell>
      <BusinessPage />
    </SiteShell>
  )
}
