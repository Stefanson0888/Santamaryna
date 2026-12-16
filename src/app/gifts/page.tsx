import SiteShell from '@/components/SiteShell'
import GiftsPage from '@/components/GiftsPage'

export const metadata = {
  title: 'Personal Gifts — SantaMaryna',
  description: 'Personalized AI video greetings and storybooks for the people you love.',
}

export default function Page() {
  return (
    <SiteShell>
      <GiftsPage />
    </SiteShell>
  )
}
