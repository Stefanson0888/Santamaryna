import SiteShell from '@/components/SiteShell'
import FaqList from '@/components/FaqList'

export const metadata = { title: 'FAQ — SantaMaryna' }

export default function Page() {
  return (
    <SiteShell>
      <FaqList />
    </SiteShell>
  )
}
