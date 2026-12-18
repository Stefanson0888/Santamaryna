import SiteShell from '@/components/SiteShell'
import CorporateGreetingsPage from '@/components/CorporateGreetingsPage'

export const metadata = {
  title: 'Corporate Greetings for Employees — SantaMaryna',
  description: 'Annual subscription: personal branded greetings for every employee on birthdays and holidays. Cards and animations, fully automatic.',
}

export default function Page() {
  return (
    <SiteShell>
      <CorporateGreetingsPage />
    </SiteShell>
  )
}
