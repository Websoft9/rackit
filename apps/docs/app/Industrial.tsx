import { CheckCircle2, CircleAlert, Server } from 'lucide-react'
import './industrial.css'

type Locale = { zh: boolean }

// A single projection keeps the boards, mounting holes and faceplates aligned.
function Assembly({ technical = false }: { technical?: boolean }) {
  const blue = 'var(--w9-color-primary)'
  const paper = 'var(--w9-color-surface)'
  const tint = 'var(--w9-color-accent)'
  const ink = 'var(--w9-color-ink)'
  const edge = technical ? ink : blue
  return (
    <svg viewBox="0 0 400 318" fill="none" stroke={edge} aria-hidden="true">
      <g opacity=".35" strokeDasharray="3 4">
        <path d="M40 72v174M360 72v174M200 10v297M16 231l184 71 184-71M16 112l184-71 184 71" />
      </g>
      {[226, 155, 80].map((y, layer) => (
        <g key={y} transform={`translate(200 ${y})`} strokeLinejoin="round">
          <path d="M-160 0v20L0 81l160-61V0L0 61Z" fill={layer === 2 ? blue : tint} />
          <path d="M0 61v20l160-61V0Z" fill={edge} opacity=".22" />
          {layer < 2 && (
            <g transform="matrix(1 .38 0 1 -152 8)">
              {[0, 46, 92].map((x) => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <rect width="42" height="10" fill={paper} />
                  <path d="M4 5h20" />
                  <circle cx="36" cy="5" r="2" fill={blue} />
                </g>
              ))}
            </g>
          )}
          <g transform="matrix(1 -.38 0 1 12 61)" stroke={layer === 2 ? paper : edge}>
            {Array.from({ length: 24 }, (_, i) => (
              <path key={i} d={`M${i * 5} 2v7`} />
            ))}
          </g>
          <g transform="matrix(1 .38 -1 .38 0 -61)">
            <rect width="160" height="160" fill={paper} />
            <rect x="6" y="6" width="148" height="148" fill={layer === 2 ? blue : tint} />
            {layer === 0 &&
              Array.from({ length: 8 }, (_, i) => (
                <g key={i} transform={`translate(${13 + (i % 4) * 35} ${15 + Math.floor(i / 4) * 69})`}>
                  <rect width="29" height="61" fill={paper} />
                  <circle cx="14" cy="22" r="10" />
                  <path d="M5 49h19m-19 5h19" />
                </g>
              ))}
            {layer === 1 && (
              <>
                {[0, 90, 180, 270].map((a) => (
                  <g key={a} transform={`rotate(${a} 80 80)`}>
                    <path d="M60 60V36L48 24H14m56 36V18m10 42V34l12-12h28m-30 38V42h35" />
                    <rect x="106" y="33" width="37" height="18" fill={paper} />
                    <circle cx="70" cy="18" r="3" fill={blue} />
                  </g>
                ))}
                <rect x="54" y="54" width="52" height="52" fill={blue} />
                <path stroke={paper} strokeWidth="4" d="M68 68h24v24H68Z" />
              </>
            )}
            {layer === 2 && (
              <g stroke={paper} strokeWidth="4">
                <rect x="24" y="31" width="112" height="98" rx={technical ? 0 : 8} />
                <path d="M24 53h112M36 42h6m6 0h6m6 0h6M87 82h36m-36 14h26" />
                <circle cx="60" cy="90" r="17" fill={paper} />
                <path stroke={blue} d="M51 90l6 6 12-13" />
              </g>
            )}
          </g>
        </g>
      ))}
      {technical && (
        <g>
          <path d="M12 16h18m-9-9v18M370 16h18m-9-9v18M12 302h18m-9-9v18M370 302h18m-9-9v18M12 80h12m-12 75h12m-12 71h12M376 80h12m-12 75h12m-12 71h12" />
        </g>
      )}
    </svg>
  )
}

export function Introduction({ zh }: Locale) {
  return (
    <>
      <figure className="industrial-hero">
        <figcaption>
          <span className="industrial-label">RACKIT / 01</span>
          <h2>{zh ? '工业极简主义' : 'Industrial minimalism'}</h2>
          <strong>
            {zh ? '工业级的精密，数字化的简洁。' : 'Industrial precision, digital simplicity.'}
          </strong>
          <p>
            {zh
              ? '底层是复杂而精密的工业系统，表层是简单而易用的操作界面。'
              : 'Underneath, a complex, finely engineered system. On the surface, a simple interface that’s easy to use.'}
          </p>
        </figcaption>
        <Assembly />
      </figure>
    </>
  )
}

function Study({ zh, technical }: Locale & { technical: boolean }) {
  return (
    <section>
      <h2>
        {technical
          ? zh
            ? 'B · 强工业极简'
            : 'B · Strong industrial'
          : zh
            ? 'A · 轻工业极简'
            : 'A · Light industrial'}
      </h2>
      <div className={`industrial-study ${technical ? 'technical' : 'lightweight'}`}>
        <div className="industrial-board">
          <Assembly technical={technical} />
        </div>
        <div className="industrial-readings">
          <strong>Atlas</strong>
          <span>
            <Server />
            node-01
          </span>
          <span>
            <CheckCircle2 />
            {zh ? 'v2.3 正在运行' : 'v2.3 running'}
          </span>
          <span>
            <CircleAlert />
            {zh ? '更新至 v2.4 失败' : 'Update to v2.4 failed'}
          </span>
        </div>
      </div>
      <p>
        {technical
          ? zh
            ? '直角框架、定位线和等宽读数突出模块边界。适合品牌主视觉与架构图。密集列表中反复出现的边框可能抢走状态信息的注意力。'
            : 'Square frames, alignment marks and monospaced readings emphasize each module. Try this for campaign artwork and architecture diagrams. Repeated borders can distract from status in long lists.'
          : zh
            ? '柔和底色、圆角和留白让状态更容易扫读。适合日常控制台与文档。单独截取面板时，品牌特征可能偏弱。'
            : 'A tinted surface, rounded corners and open spacing make the readings easy to scan. Try this for everyday console work and docs. A cropped panel may lose brand recognition.'}
      </p>
    </section>
  )
}

export function Directions({ zh }: Locale) {
  return (
    <>
      <div className="industrial-pair">
        <Study zh={zh} technical={false} />
        <Study zh={zh} technical />
      </div>
    </>
  )
}
