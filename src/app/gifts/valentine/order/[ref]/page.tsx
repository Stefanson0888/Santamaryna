import SiteShell from '@/components/SiteShell'
import OrderResult from '@/components/cards/OrderResult'

export const metadata = { title: 'Your card — SantaMaryna', robots: { index: false } }

export default function Page({ params }: { params: { ref: string } }) {
  return (
    <SiteShell>
      <OrderResult orderRef={params.ref.replace(/[^A-Z0-9]/g, '')} />
    </SiteShell>
  )
}
