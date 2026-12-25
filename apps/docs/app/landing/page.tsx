import { Reference } from '../references/Reference'

import shared from '../../.content/shared.json'

const { positioning } = shared

export const metadata = {
  title: `${positioning.headline.en} · Websoft9 demo`,
  description: positioning.statement.en,
}

export default function Landing() {
  return <Reference product={false} />
}
