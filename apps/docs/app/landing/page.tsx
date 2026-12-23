import { Reference } from '../references/Reference'

import { positioning } from '../../../../specs/design-rules.json'

export const metadata = {
  title: `${positioning.headline.en} · Websoft9 demo`,
  description: positioning.statement.en,
}

export default function Landing() {
  return <Reference product={false} />
}
