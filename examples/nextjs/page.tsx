import '../../packages/styles/theme.css'
import { Button } from '../../packages/ui/index'
import { Hero } from '../../packages/blocks/index'
export default function Page() {
  return (
    <main data-w9="marketing">
      <Hero title="Websoft9" description="Deploy your first application.">
        <Button asChild>
          <a href="https://www.websoft9.com/">Websoft9</a>
        </Button>
      </Hero>
    </main>
  )
}
