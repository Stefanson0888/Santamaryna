import SiteShell from '@/components/SiteShell'
import LegalPage from '@/components/LegalPage'
import { PRIVACY } from '@/lib/legal'

export const metadata = { title: 'Privacy Policy — SantaMaryna' }

export default function Page() {
  return (
    <SiteShell>
      <LegalPage doc={PRIVACY} />
    </SiteShell>
  )
}
