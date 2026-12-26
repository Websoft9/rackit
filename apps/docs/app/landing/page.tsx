import { Reference } from '../references/Reference'

import shared from '../../.content/shared.json'
import { localized } from '../localized'

const { positioning } = shared

export const metadata = {
  title: `${localized(positioning.headline, false)} · Websoft9 demo`,
  description: localized(positioning.statement, false),
}

export default function Landing() {
  return <Reference product={false} />
}
