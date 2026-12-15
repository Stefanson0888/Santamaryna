import SiteShell from '@/components/SiteShell'
import LegalPage from '@/components/LegalPage'
import { PAYMENT } from '@/lib/legal'

export const metadata = { title: 'Payment & Refund Policy — SantaMaryna' }

export default function Page() {
  return (
    <SiteShell>
      <LegalPage doc={PAYMENT} />
    </SiteShell>
  )
}
