import { Websoft9Mark } from '@websoft9/brand'

export function EmailSignatureExample() {
  return (
    <figure className="email-signature-demo">
      <div className="email-signature-brand">
        <Websoft9Mark width={30} height={33} />
        <span>Websoft9</span>
      </div>
      <div className="email-signature-person">
        <strong>Lin Wei</strong>
        <span>Product Designer</span>
      </div>
      <div className="email-signature-links">
        <a href="mailto:lin.wei@websoft9.com">lin.wei@websoft9.com</a>
        <a href="https://www.websoft9.com">websoft9.com</a>
      </div>
      <figcaption>Sample signature. Replace the name, role, email and website before use.</figcaption>
    </figure>
  )
}
