import { Check, MousePointer2, Plus } from 'lucide-react'
export function Stack() {
  return (
    <svg className="stack" viewBox="0 0 500 392" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="top" x1="0" y1="0" x2=".9" y2=".8">
          <stop stopColor="#84baff" />
          <stop offset=".45" stopColor="#497cff" />
          <stop offset="1" stopColor="#2347eb" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#386bfb" />
          <stop offset=".48" stopColor="#234cea" />
          <stop offset=".52" stopColor="#1232c8" />
          <stop offset="1" stopColor="#2e61ff" />
        </linearGradient>
        <linearGradient id="glass" x2=".8" y2="1">
          <stop stopColor="#f4faff" />
          <stop offset=".6" stopColor="#c7ddff" />
          <stop offset="1" stopColor="#93b8ff" />
        </linearGradient>
        <linearGradient id="rim">
          <stop stopColor="#a8caff" />
          <stop offset=".47" stopColor="#daeaff" />
          <stop offset=".54" stopColor="#779fff" />
          <stop offset="1" stopColor="#a5caff" />
        </linearGradient>
        <filter id="blur" x="-50%" y="-70%" width="200%" height="250%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <path
          id="tile"
          d="M-136 -8 -16 -74 Q0 -83 16 -74 L136 -8 Q151 0 136 8 L16 74 Q0 83 -16 74 L-136 8 Q-151 0 -136 -8Z"
        />
        <path
          id="side"
          d="M-143.5 0V17 Q-143.5 21 -136 25 L-16 91Q0 100 16 91L136 25Q143.5 21 143.5 17V0Z"
        />
        <pattern id="grid" width="72" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 0L72 40M0 40L72 0" stroke="#759cff" opacity=".32" strokeWidth=".8" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".4" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="fademask">
          <ellipse cx="250" cy="200" rx="340" ry="240" fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#fademask)">
        <path fill="url(#grid)" d="M-100 -40H600V460H-100Z" />
        <path
          d="M-20 50L520 350M-20 350L520 50M-20 130L520 430M-20 270L520 -30"
          stroke="#5584ff"
          strokeDasharray="4 6"
          opacity=".55"
        />
      </g>
      <g transform="translate(250 266)">
        <use href="#tile" y="31" fill="#3861d3" opacity=".26" filter="url(#blur)" />
        {[0, -65, -130].map((y, i) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <use href="#side" fill={i === 2 ? 'url(#edge)' : 'url(#rim)'} stroke="#83acff" />
            <use
              href="#tile"
              fill={i === 2 ? 'url(#top)' : 'url(#glass)'}
              stroke="white"
              strokeWidth="1.6"
            />
            {i !== 2 && (
              <>
                <use href="#tile" transform="scale(.94)" stroke="white" />
                <use
                  href="#tile"
                  transform="translate(0 -16) scale(.82)"
                  fill="#2b59f8"
                  opacity=".4"
                  filter="url(#blur)"
                />
              </>
            )}
          </g>
        ))}
        <g transform="matrix(.91 .5 -.91 .5 0 -130) translate(-59 -64)">
          <image
            href="/mark.svg"
            width="118"
            height="128"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
        </g>
      </g>
      {[
        [66, 178, 1],
        [421, 95, 0.78],
        [400, 281, 0.53],
        [142, 54, 0.38],
      ].map(([x, y, s]) => (
        <g
          key={x}
          transform={`translate(${x} ${y}) scale(${s})`}
          stroke="#5082ff"
          strokeWidth="1.25"
          strokeLinejoin="round"
        >
          <path d="M0 -23L21 -11V12L0 24L-21 12V-11Z" fill="#e2efff" />
          <path d="M0 1L21 -11V12L0 24Z" fill="#90b8ff" />
          <path d="M0 1L-21 -11V12L0 24Z" fill="#c5ddff" />
          <path d="M0 -23V0M-21 12L0 0L21 12" strokeDasharray="3 3" opacity=".65" />
        </g>
      ))}
      {[
        [34, 240],
        [430, 180],
        [106, 320],
        [322, 40],
      ].map(([x, y]) => (
        <path key={x} d={`M${x - 5} ${y}h10m-5 -5v10`} stroke="#5682ff" strokeWidth="1.8" />
      ))}
    </svg>
  )
}
export function Illustration({ id }: { id: string }) {
  return (
    <div className={'art ' + id} aria-hidden="true">
      {id === 'brand-system' ? (
        <div className="fan">
          {['#a18aff', '#4cbbd9', '#3363f6'].map((c, i) => (
            <div key={c} style={{ transform: `rotate(${i * 31 - 39}deg)` }}>
              <i style={{ background: c }} />
              <i style={{ background: c, opacity: 0.68 }} />
              <i style={{ background: c, opacity: 0.36 }} />
              <em />
            </div>
          ))}
        </div>
      ) : id === 'components' ? (
        <div className="kit">
          <b>
            <Plus size={16} />
            Button
          </b>
          <i />
          <span>
            <Check size={15} strokeWidth={3} />
          </span>
          <em />
          <MousePointer2 size={33} fill="#182341" stroke="white" />
        </div>
      ) : (
        <div className="wire">
          <b>•••</b>
          <i />
          <div>
            <em />
            <em />
            <span />
          </div>
        </div>
      )}
    </div>
  )
}
