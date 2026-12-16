import SiteShell from '@/components/SiteShell'
import LegalPage from '@/components/LegalPage'
import { TERMS } from '@/lib/legal'

export const metadata = { title: 'Terms — SantaMaryna' }

export default function Page() {
  return (
    <SiteShell>
      <LegalPage doc={TERMS} />
    </SiteShell>
  )
}
