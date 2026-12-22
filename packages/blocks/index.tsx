import type { ReactNode } from 'react'
export function Header({ brand, children }: { brand: ReactNode; children: ReactNode }) {
  return (
    <header className="w9-row">
      <strong>{brand}</strong>
      <nav className="w9-row">{children}</nav>
    </header>
  )
}
export function Footer({ children }: { children: ReactNode }) {
  return <footer className="w9-row">{children}</footer>
}
export function Hero({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children?: ReactNode
}) {
  return (
    <section className="w9-hero">
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </section>
  )
}
export function FeatureGrid({ features }: { features: { title: string; body: ReactNode }[] }) {
  return (
    <div className="w9-grid">
      {features.map((f) => (
        <article key={f.title} className="w9-panel">
          <h3>{f.title}</h3>
          {f.body}
        </article>
      ))}
    </div>
  )
}
export function Pricing({ plans }: { plans: { name: string; price: string; action: ReactNode }[] }) {
  return (
    <div className="w9-grid">
      {plans.map((p) => (
        <article className="w9-panel" key={p.name}>
          <h3>{p.name}</h3>
          <p>{p.price}</p>
          {p.action}
        </article>
      ))}
    </div>
  )
}
export function FAQ({ items }: { items: { question: string; answer: ReactNode }[] }) {
  return (
    <section>
      {items.map((i) => (
        <details className="w9-panel" key={i.question}>
          <summary>{i.question}</summary>
          {i.answer}
        </details>
      ))}
    </section>
  )
}
export function CTA({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="w9-panel">
      <h2>{title}</h2>
      {children}
    </section>
  )
}
