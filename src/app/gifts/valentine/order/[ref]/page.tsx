import SiteShell from '@/components/SiteShell'
import OrderResult from '@/components/cards/OrderResult'

export const metadata = { title: 'Your card — SantaMaryna', robots: { index: false } }

export default function Page({ params, searchParams }: { params: { ref: string }; searchParams: { st?: string; rc?: string; r?: string; d?: string } }) {
  return (
    <SiteShell>
      <OrderResult
        orderRef={params.ref.replace(/[^A-Z0-9]/g, '')}
        wfp={{ st: searchParams.st?.slice(0, 60), rc: searchParams.rc?.slice(0, 20), r: searchParams.r?.slice(0, 200), d: searchParams.d?.slice(0, 400) }}
      />
    </SiteShell>
  )
}
