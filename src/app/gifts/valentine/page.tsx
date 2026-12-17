import SiteShell from '@/components/SiteShell'
import ValentineEditor from '@/components/cards/ValentineEditor'

export const metadata = {
  title: "Valentine's Card — SantaMaryna",
  description: 'Create a personalized Valentine’s card with a name, a wish and a photo.',
}

export default function Page() {
  return (
    <SiteShell>
      <ValentineEditor />
    </SiteShell>
  )
}
