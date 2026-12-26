'use client'

import { useRef, type ReactNode } from 'react'
import { Download } from 'lucide-react'

const c = {
  glass: '#f4faff',
  ice: '#dbe8ff',
  mist: '#b9d0ff',
  light: '#90b4ff',
  mid: '#6290ff',
  blue: '#436afa',
  core: '#294fe4',
  deep: '#203fc4',
  shade: '#1f3799',
  ink: '#141e49',
  grid: '#759cff',
  line: '#5082ff',
  white: '#ffffff',
}

function Scene({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg className="illustration-art" viewBox="0 0 320 220" fill="none" aria-hidden="true">
      <defs>
        <pattern id={`${id}-grid`} width="40" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 0L40 24M0 24L40 0" stroke={c.grid} strokeOpacity=".2" strokeWidth=".8" />
        </pattern>
        <radialGradient id={`${id}-fade`}>
          <stop offset=".42" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width="320" height="220" fill={`url(#${id}-fade)`} />
        </mask>
        <linearGradient id={`${id}-glass`} x2=".8" y2="1">
          <stop stopColor="#f8fbff" />
          <stop offset=".55" stopColor="#dbe8ff" />
          <stop offset="1" stopColor="#9fc0ff" />
        </linearGradient>
        <linearGradient id={`${id}-core`} x1=".1" y1="0" x2=".9" y2="1">
          <stop stopColor="#84baff" />
          <stop offset=".45" stopColor="#497cff" />
          <stop offset="1" stopColor="#2347eb" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x2=".8" y2="1">
          <stop stopColor="#386bfb" />
          <stop offset=".5" stopColor="#234cea" />
          <stop offset="1" stopColor="#203fc4" />
        </linearGradient>
        <linearGradient id={`${id}-deep`} x2=".8" y2="1">
          <stop stopColor="#1f3799" />
          <stop offset="1" stopColor="#1d3177" />
        </linearGradient>
      </defs>
      <g mask={`url(#${id}-mask)`}>
        <rect width="320" height="220" fill={`url(#${id}-grid)`} />
        <path
          d="M-20 42L340 190M-20 188L340 34"
          stroke={c.grid}
          strokeOpacity=".32"
          strokeDasharray="4 7"
        />
      </g>
      {children}
    </svg>
  )
}

function Tile({
  x,
  y,
  w,
  d = 10,
  top,
  edge = c.core,
  side = c.deep,
  rim = c.white,
  opacity = 1,
}: {
  x: number
  y: number
  w: number
  d?: number
  top: string
  edge?: string
  side?: string
  rim?: string
  opacity?: number
}) {
  const h = w / 2
  return (
    <g opacity={opacity}>
      <path
        d={`M${x - w} ${y}L${x} ${y + h}L${x} ${y + h + d}L${x - w} ${y + d}Z`}
        fill={side}
        stroke={edge}
        strokeWidth="1.1"
      />
      <path
        d={`M${x + w} ${y}L${x} ${y + h}L${x} ${y + h + d}L${x + w} ${y + d}Z`}
        fill={edge}
        stroke={rim}
        strokeOpacity=".45"
        strokeWidth="1.1"
      />
      <path
        d={`M${x} ${y - h}L${x + w} ${y}L${x} ${y + h}L${x - w} ${y}Z`}
        fill={top}
        stroke={rim}
        strokeWidth="1.5"
      />
    </g>
  )
}

function Plane({
  x,
  y,
  w,
  children,
  opacity = 1,
}: {
  x: number
  y: number
  w: number
  children: ReactNode
  opacity?: number
}) {
  return (
    <g transform={`matrix(1 .5 -1 .5 ${x} ${y})`} opacity={opacity}>
      {children}
    </g>
  )
}

function Cube({
  x,
  y,
  s = 1,
  top = c.ice,
  side = c.core,
  edge = c.blue,
  children,
}: {
  x: number
  y: number
  s?: number
  top?: string
  side?: string
  edge?: string
  children?: ReactNode
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-16 -8L0 0L0 8L-16 0Z" fill={edge} stroke={edge} strokeWidth="1" />
      <path d="M16 -8L0 0L0 8L16 0Z" fill={side} stroke={edge} strokeWidth="1" />
      <path d="M0 -16L16 -8L0 0L-16 -8Z" fill={top} stroke={c.white} strokeWidth="1.2" />
      {children ?? <circle cx="0" cy="-8" r="3.2" fill={c.white} fillOpacity=".8" />}
    </g>
  )
}

function Plus({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      d={`M${x - 5 * s} ${y}h${10 * s}m${-5 * s} ${-5 * s}v${10 * s}`}
      stroke={c.line}
      strokeWidth={1.6}
      strokeLinecap="round"
      opacity=".8"
    />
  )
}

function ApplicationStack() {
  const id = 'app'
  const g = (name: string) => `url(#${id}-${name})`
  return (
    <Scene id={id}>
      <ellipse cx="160" cy="184" rx="88" ry="18" fill={c.shade} opacity=".14" />
      <Tile x={160} y={152} w={74} d={12} top={g('glass')} edge={c.shade} side={c.deep} />
      <Tile x={160} y={116} w={62} d={11} top={g('glass')} edge={c.core} side={c.deep} />
      <Tile x={160} y={80} w={50} d={10} top={g('core')} edge={c.shade} side={c.deep} />
      <Plane x={160} y={80} w={50}>
        <rect
          x="-13"
          y="-13"
          width="26"
          height="26"
          rx="5"
          fill="#fff"
          fillOpacity=".17"
          stroke="#fff"
          strokeOpacity=".85"
          strokeWidth="1.2"
        />
        <path
          d="M-6 -4h12M-6 2h8M-6 8h5"
          stroke="#fff"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity=".9"
        />
      </Plane>
      <Cube x={68} y={100} s={0.55} />
      <Cube x={252} y={142} s={0.5} top={c.white} side={c.blue} edge={c.core} />
      <Plus x={48} y={58} s={0.9} />
      <Plus x={278} y={72} />
      <Plus x={250} y={188} s={0.8} />
    </Scene>
  )
}

function Deployment() {
  const id = 'deploy'
  const g = (name: string) => `url(#${id}-${name})`
  return (
    <Scene id={id}>
      <ellipse cx="112" cy="186" rx="72" ry="15" fill={c.shade} opacity=".14" />
      <ellipse cx="222" cy="124" rx="38" ry="9" fill={c.shade} opacity=".11" />
      <Tile x={112} y={160} w={62} d={12} top={g('glass')} edge={c.shade} side={c.deep} />
      <Tile x={112} y={134} w={50} d={10} top={g('glass')} edge={c.core} side={c.deep} />
      <Plane x={112} y={134} w={50}>
        <path
          d="M-14 -8h28M-14 0h20M-14 8h12"
          stroke={c.blue}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity=".75"
        />
      </Plane>
      <Tile x={220} y={78} w={44} d={9} top={g('core')} edge={c.shade} side={c.deep} />
      <Plane x={220} y={78} w={44}>
        <rect
          x="-11"
          y="-11"
          width="22"
          height="22"
          rx="4"
          fill="#fff"
          fillOpacity=".18"
          stroke="#fff"
          strokeOpacity=".85"
          strokeWidth="1.1"
        />
        <path d="M-5 -3h10M-5 3h7" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      </Plane>
      <path
        d="M148 134C172 128 190 112 204 94"
        stroke={c.blue}
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <path
        d="M198 88l12 4-6 8"
        stroke={c.blue}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M246 66l10-4M250 80h12M246 94l10 4"
        stroke={c.light}
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".8"
      />
      <Plus x={50} y={88} />
      <Plus x={274} y={164} s={0.85} />
      <Cube x={258} y={104} s={0.45} />
    </Scene>
  )
}

function Marketplace() {
  const id = 'market'
  const g = (name: string) => `url(#${id}-${name})`
  const marks: { x: number; y: number; w: number; lit?: boolean }[] = [
    { x: 88, y: 108, w: 30 },
    { x: 232, y: 108, w: 30 },
    { x: 160, y: 78, w: 34, lit: true },
    { x: 122, y: 140, w: 32 },
    { x: 198, y: 140, w: 32 },
  ]
  return (
    <Scene id={id}>
      <ellipse cx="160" cy="174" rx="110" ry="22" fill={c.shade} opacity=".1" />
      <path
        d="M160 48L208 72L160 96L112 72Z"
        stroke={c.blue}
        strokeWidth="1.5"
        strokeDasharray="4 4"
        opacity=".85"
      />
      {marks.map(({ x, y, w, lit }) => (
        <g key={`${x}-${y}`}>
          <Tile
            x={x}
            y={y}
            w={w}
            d={8}
            top={lit ? g('core') : g('glass')}
            edge={lit ? c.shade : c.core}
            side={lit ? c.deep : c.shade}
          />
          <Plane x={x} y={y} w={w}>
            <rect
              x={-w * 0.22}
              y={-w * 0.22}
              width={w * 0.44}
              height={w * 0.44}
              rx="3"
              fill="#fff"
              fillOpacity={lit ? '.26' : '.52'}
              stroke="#fff"
              strokeOpacity=".85"
              strokeWidth="1"
            />
            <path
              d={`M${-w * 0.1} ${-w * 0.05}h${w * 0.2}M${-w * 0.1} ${w * 0.05}h${w * 0.13}`}
              stroke="#fff"
              strokeWidth="1.1"
              strokeLinecap="round"
              opacity=".9"
            />
          </Plane>
        </g>
      ))}
      <Plus x={44} y={76} />
      <Plus x={278} y={154} s={0.85} />
      <Plus x={46} y={168} s={0.75} />
      <Cube x={276} y={74} s={0.5} />
    </Scene>
  )
}

function ControlPanel() {
  const id = 'panel'
  const g = (name: string) => `url(#${id}-${name})`
  return (
    <Scene id={id}>
      <ellipse cx="160" cy="178" rx="102" ry="24" fill={c.shade} opacity=".11" />
      <path
        d="M82 92C100 98 112 104 122 110M238 90C220 98 208 104 198 110M72 146C94 142 112 136 126 132M248 146C226 142 208 136 194 132"
        stroke={c.blue}
        strokeWidth="1.4"
        strokeDasharray="4 4"
        strokeLinecap="round"
        opacity=".8"
      />
      <Tile x={160} y={120} w={66} d={13} top={g('core')} edge={c.shade} side={c.deep} />
      <Plane x={160} y={120} w={66}>
        <rect
          x="-28"
          y="-28"
          width="56"
          height="56"
          rx="5"
          fill="#0f1e4d"
          fillOpacity=".28"
          stroke="#fff"
          strokeOpacity=".65"
          strokeWidth="1.1"
        />
        <rect x="-22" y="-22" width="20" height="20" rx="3" fill="#fff" fillOpacity=".78" />
        <rect x="2" y="-22" width="20" height="20" rx="3" fill="#fff" fillOpacity=".28" />
        <rect x="-22" y="2" width="34" height="8" rx="2" fill="#fff" fillOpacity=".52" />
        <rect x="-22" y="14" width="24" height="8" rx="2" fill="#fff" fillOpacity=".34" />
        <circle cx="12" cy="12" r="5" fill="#fff" fillOpacity=".86" />
      </Plane>
      <Cube x={64} y={84} s={0.62}>
        <rect x="-5" y="-11" width="10" height="7" rx="1.5" fill="#fff" fillOpacity=".8" />
      </Cube>
      <Cube x={256} y={82} s={0.62}>
        <path d="M-6 -12h12M-6 -8h9" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      </Cube>
      <Cube x={58} y={150} s={0.55} top={c.white} side={c.blue} edge={c.core}>
        <circle cx="0" cy="-8" r="3.5" fill={c.core} fillOpacity=".7" />
      </Cube>
      <Cube x={262} y={152} s={0.55} top={c.white} side={c.blue} edge={c.core}>
        <circle cx="-3" cy="-8" r="2.2" fill={c.core} />
        <circle cx="3" cy="-8" r="2.2" fill={c.core} />
      </Cube>
      <Plus x={272} y={44} />
      <Plus x={38} y={112} s={0.8} />
    </Scene>
  )
}

function Server() {
  const id = 'server'
  const g = (name: string) => `url(#${id}-${name})`
  return (
    <Scene id={id}>
      <ellipse cx="160" cy="192" rx="72" ry="16" fill={c.shade} opacity=".14" />
      <Tile x={160} y={92} w={58} d={54} top={g('core')} edge={c.shade} side={c.deep} />
      {[14, 28, 42].map((k) => (
        <path
          key={k}
          d={`M102 ${92 + k}L160 ${121 + k}L218 ${92 + k}`}
          stroke={c.light}
          strokeOpacity=".42"
          strokeWidth="1.2"
        />
      ))}
      {[14, 28, 42].map((k) => (
        <circle key={k} cx="193" cy={106 + k} r="2.4" fill="#fff" fillOpacity=".82" />
      ))}
      <path
        d="M116 108l28 14M116 122l28 14"
        stroke={c.ice}
        strokeOpacity=".35"
        strokeWidth="1.2"
      />
      <Plane x={160} y={92} w={58}>
        <rect
          x="-20"
          y="-20"
          width="40"
          height="40"
          rx="5"
          fill="#fff"
          fillOpacity=".11"
          stroke="#fff"
          strokeOpacity=".55"
          strokeWidth="1.1"
        />
        <path
          d="M-14 -8h28M-14 0h28M-14 8h20"
          stroke="#fff"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity=".85"
        />
      </Plane>
      <Cube x={68} y={136} s={0.55} />
      <Plus x={48} y={74} />
      <Plus x={276} y={146} s={0.85} />
    </Scene>
  )
}

function Container() {
  const id = 'container'
  const g = (name: string) => `url(#${id}-${name})`
  return (
    <Scene id={id}>
      <ellipse cx="160" cy="186" rx="74" ry="16" fill={c.shade} opacity=".14" />
      <Tile x={160} y={108} w={62} d={46} top={g('glass')} edge={c.shade} side={c.deep} />
      {[0.25, 0.5, 0.75].map((f) => (
        <g key={f} stroke={c.light} strokeOpacity=".34" strokeWidth="1.2">
          <path d={`M${98 + 62 * f} ${108 + 31 * f}V${154 + 31 * f}`} />
          <path d={`M${160 + 62 * f} ${139 - 31 * f}V${185 - 31 * f}`} />
        </g>
      ))}
      <Plane x={160} y={108} w={62}>
        <path
          d="M-27 -17V-26H-18M18 -26H27V-17M27 17V26H18M-18 26H-27V17"
          stroke="#fff"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity=".82"
        />
        <rect
          x="-20"
          y="-20"
          width="40"
          height="40"
          rx="4"
          fill={g('core')}
          stroke="#fff"
          strokeWidth="1.3"
        />
        <rect
          x="-10"
          y="-10"
          width="20"
          height="20"
          rx="3"
          fill="#fff"
          fillOpacity=".16"
          stroke="#fff"
          strokeOpacity=".85"
          strokeWidth="1"
        />
        <path
          d="M-5 -3h10M-5 3h7"
          stroke="#fff"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </Plane>
      <Cube x={70} y={80} s={0.55} />
      <path
        d="M82 88C102 94 116 98 128 102"
        stroke={c.blue}
        strokeWidth="1.4"
        strokeDasharray="4 4"
        strokeLinecap="round"
        opacity=".75"
      />
      <Plus x={42} y={138} s={0.85} />
      <Plus x={274} y={76} />
      <Plus x={262} y={172} s={0.8} />
    </Scene>
  )
}

function Disk({
  x,
  y,
  rx = 38,
  ry = 13,
  h = 13,
  top,
  side,
  edge,
}: {
  x: number
  y: number
  rx?: number
  ry?: number
  h?: number
  top: string
  side: string
  edge: string
}) {
  return (
    <g>
      <path
        d={`M${x - rx} ${y}h${rx * 2}v${h}h${-rx * 2}Z`}
        fill={side}
        stroke={edge}
        strokeWidth="1.1"
      />
      <ellipse cx={x} cy={y + h} rx={rx} ry={ry} fill={side} stroke={edge} strokeWidth="1.1" />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={top} stroke={c.white} strokeWidth="1.4" />
      <ellipse
        cx={x}
        cy={y}
        rx={rx * 0.58}
        ry={ry * 0.58}
        fill="none"
        stroke={edge}
        strokeOpacity=".55"
        strokeWidth="1"
      />
    </g>
  )
}

function Backup() {
  const id = 'backup'
  const g = (name: string) => `url(#${id}-${name})`
  return (
    <Scene id={id}>
      <ellipse cx="160" cy="184" rx="108" ry="20" fill={c.shade} opacity=".1" />
      <Disk x={110} y={148} top={g('glass')} side={c.shade} edge={c.core} />
      <Disk x={110} y={124} top={g('glass')} side={c.shade} edge={c.core} />
      <Disk x={110} y={100} top={g('glass')} side={c.shade} edge={c.core} />
      <ellipse cx="246" cy="126" rx="38" ry="9" fill={c.shade} opacity=".11" />
      <Tile x={246} y={104} w={34} d={9} top={g('core')} edge={c.shade} side={c.deep} />
      <Plane x={246} y={104} w={34}>
        <path
          d="M-8 0l5 5 11-12"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Plane>
      <path
        d="M152 108C172 86 188 82 206 90"
        stroke={c.blue}
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <path
        d="M199 83l9 7-11 4"
        stroke={c.blue}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Plus x={44} y={74} />
      <Plus x={284} y={74} s={0.85} />
      <Plus x={276} y={166} s={0.8} />
    </Scene>
  )
}

function Connector() {
  const id = 'connect'
  const g = (name: string) => `url(#${id}-${name})`
  return (
    <Scene id={id}>
      <ellipse cx="160" cy="178" rx="108" ry="18" fill={c.shade} opacity=".1" />
      <path
        d="M126 88C148 66 172 66 194 88"
        stroke={c.blue}
        strokeWidth="1.6"
        strokeDasharray="3 5"
        strokeLinecap="round"
        opacity=".8"
      />
      <circle cx="160" cy="72" r="4.5" fill={c.white} stroke={c.blue} strokeWidth="1.5" />
      <Tile x={72} y={118} w={40} d={16} top={g('core')} edge={c.shade} side={c.deep} />
      <Plane x={72} y={118} w={40}>
        <circle cx="-6" cy="0" r="5" fill="none" stroke="#fff" strokeWidth="1.4" />
        <circle cx="6" cy="0" r="5" fill="none" stroke="#fff" strokeWidth="1.4" />
        <path d="M-1 0h2" stroke="#fff" strokeWidth="1.4" />
      </Plane>
      <Tile x={248} y={118} w={40} d={16} top={g('glass')} edge={c.shade} side={c.deep} />
      <Plane x={248} y={118} w={40}>
        <path
          d="M-12 -6h24M-12 0h18M-12 6h10"
          stroke={c.blue}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity=".8"
        />
      </Plane>
      <path
        d="M112 118C134 152 186 152 208 118"
        stroke={c.shade}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M112 118C134 152 186 152 208 118"
        stroke={c.mid}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="112" cy="118" r="4" fill="#fff" stroke={c.blue} strokeWidth="1.5" />
      <circle cx="208" cy="118" r="4" fill="#fff" stroke={c.blue} strokeWidth="1.5" />
      <rect
        x="153"
        y="137"
        width="14"
        height="14"
        rx="2"
        transform="rotate(45 160 144)"
        fill={c.white}
        stroke={c.blue}
        strokeWidth="1.4"
      />
      <Plus x={44} y={72} />
      <Plus x={278} y={86} />
      <Plus x={276} y={164} s={0.8} />
    </Scene>
  )
}

function Monitoring() {
  const id = 'monitor'
  const g = (name: string) => `url(#${id}-${name})`
  return (
    <Scene id={id}>
      <ellipse cx="160" cy="184" rx="98" ry="20" fill={c.shade} opacity=".11" />
      <path
        d="M48 98C70 78 86 86 102 94C118 102 132 82 150 80C168 78 182 98 200 100C218 102 234 82 260 72"
        stroke={c.blue}
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".8"
      />
      <circle cx="150" cy="80" r="4" fill={c.white} stroke={c.blue} strokeWidth="1.4" />
      <circle cx="200" cy="100" r="3.5" fill={c.white} stroke={c.blue} strokeWidth="1.4" />
      <path
        d="M84 104C104 112 116 118 128 124M236 108C216 116 204 122 192 128"
        stroke={c.blue}
        strokeWidth="1.4"
        strokeDasharray="4 4"
        strokeLinecap="round"
        opacity=".75"
      />
      <Tile x={160} y={132} w={62} d={14} top={g('glass')} edge={c.core} side={c.deep} />
      <Plane x={160} y={132} w={62}>
        <rect
          x="-26"
          y="-26"
          width="52"
          height="52"
          rx="4"
          fill={c.ink}
          fillOpacity=".82"
          stroke="#fff"
          strokeOpacity=".65"
          strokeWidth="1.1"
        />
        <path
          d="M-20 12H20M-20 4H20M-20 -4H20"
          stroke="#fff"
          strokeOpacity=".14"
          strokeWidth="1"
        />
        <rect x="-20" y="2" width="6" height="16" rx="1.5" fill="#fff" fillOpacity=".36" />
        <rect x="-10" y="-4" width="6" height="22" rx="1.5" fill="#fff" fillOpacity=".52" />
        <rect x="0" y="-10" width="6" height="28" rx="1.5" fill="#fff" fillOpacity=".72" />
        <rect x="10" y="-18" width="6" height="36" rx="1.5" fill={c.light} />
        <circle cx="21" cy="-19" r="3" fill="#fff" fillOpacity=".9" />
      </Plane>
      <Cube x={68} y={148} s={0.55} />
      <Cube x={252} y={96} s={0.5} top={c.white} side={c.blue} edge={c.core} />
      <Plus x={42} y={68} s={0.85} />
      <Plus x={282} y={156} />
      <Plus x={236} y={44} s={0.8} />
    </Scene>
  )
}

function Assistant() {
  const id = 'assistant'
  const g = (name: string) => `url(#${id}-${name})`
  return (
    <Scene id={id}>
      <ellipse cx="160" cy="188" rx="94" ry="18" fill={c.shade} opacity=".11" />
      <ellipse
        cx="218"
        cy="84"
        rx="38"
        ry="18"
        stroke={c.blue}
        strokeWidth="1.4"
        strokeDasharray="4 5"
        opacity=".75"
      />
      <path
        d="M194 102C174 110 162 122 150 136"
        stroke={c.blue}
        strokeWidth="2"
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
      <Tile x={132} y={148} w={54} d={13} top={g('glass')} edge={c.core} side={c.deep} />
      <Plane x={132} y={148} w={54}>
        <rect
          x="-22"
          y="-22"
          width="44"
          height="44"
          rx="4"
          fill={c.ink}
          fillOpacity=".82"
          stroke="#fff"
          strokeOpacity=".65"
          strokeWidth="1.1"
        />
        <path
          d="M-14 -8h18M-14 0h26M-14 8h12"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity=".8"
        />
        <rect x="8" y="6" width="6" height="8" rx="1" fill={c.light} />
      </Plane>
      <Tile x={218} y={86} w={34} d={10} top={g('core')} edge={c.shade} side={c.deep} />
      <Plane x={218} y={86} w={34}>
        <circle cx="0" cy="0" r="9" fill="none" stroke="#fff" strokeWidth="1.4" opacity=".85" />
        <circle cx="0" cy="0" r="3" fill="#fff" />
        <path d="M-17 0h4M13 0h4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      </Plane>
      <path
        d="M250 64q10 12 0 24M258 58q16 18 0 36"
        stroke={c.light}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity=".75"
      />
      <Cube x={62} y={104} s={0.55} />
      <PathLink />
      <Plus x={44} y={72} s={0.85} />
      <Plus x={272} y={156} />
    </Scene>
  )
}

function PathLink() {
  return (
    <path
      d="M74 112C92 126 104 136 116 142"
      stroke={c.blue}
      strokeWidth="1.4"
      strokeDasharray="4 4"
      strokeLinecap="round"
      opacity=".7"
    />
  )
}

const illustrations = [
  {
    id: 'app',
    title: 'Application stack',
    note: 'App, runtime and server shown as stacked planes.',
    Art: ApplicationStack,
  },
  {
    id: 'deploy',
    title: 'Deployment',
    note: 'An application moving onto a target server.',
    Art: Deployment,
  },
  {
    id: 'market',
    title: 'Marketplace',
    note: 'Comparing applications before choosing one.',
    Art: Marketplace,
  },
  {
    id: 'panel',
    title: 'Control panel',
    note: 'Apps and infrastructure connected in one view.',
    Art: ControlPanel,
  },
  {
    id: 'server',
    title: 'Server',
    note: 'An infrastructure host drawn as a layered rack.',
    Art: Server,
  },
  {
    id: 'container',
    title: 'Container runtime',
    note: 'An application packaged inside its runtime.',
    Art: Container,
  },
  {
    id: 'backup',
    title: 'Storage and backup',
    note: 'A storage volume copied into a snapshot.',
    Art: Backup,
  },
  {
    id: 'connect',
    title: 'Connector',
    note: 'Two resources linked through a provider.',
    Art: Connector,
  },
  {
    id: 'assistant',
    title: 'AI assistant',
    note: 'An assistant that reads state and proposes a step.',
    Art: Assistant,
  },
  {
    id: 'monitor',
    title: 'Monitoring',
    note: 'Readings and status for running resources.',
    Art: Monitoring,
  },
] as const

function downloadSvg(name: string, title: string, svg: SVGSVGElement) {
  const clone = svg.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  clone.setAttribute('width', '320')
  clone.setAttribute('height', '220')
  clone.removeAttribute('class')
  clone.removeAttribute('aria-hidden')
  const titleElement = document.createElementNS('http://www.w3.org/2000/svg', 'title')
  titleElement.textContent = title
  clone.insertBefore(titleElement, clone.firstChild)
  const source = new XMLSerializer().serializeToString(clone)
  const blob = new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${source}`], {
    type: 'image/svg+xml',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `websoft9-illustration-${name}.svg`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function IllustrationCard({ id, title, note, Art }: (typeof illustrations)[number]) {
  const frame = useRef<HTMLDivElement>(null)
  return (
    <figure className="illustration-card">
      <div className="illustration-frame" ref={frame}>
        <Art />
      </div>
      <figcaption>
        <div className="illustration-caption">
          <strong>{title}</strong>
          <span>{note}</span>
        </div>
        <button
          type="button"
          className="illustration-download"
          aria-label={`Download ${title} as SVG`}
          title="Download SVG"
          onClick={() => {
            const svg = frame.current?.querySelector('svg')
            if (svg) downloadSvg(id, title, svg)
          }}
        >
          <Download size={18} aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  )
}

export function IllustrationGallery() {
  return (
    <div className="illustration-gallery">
      {illustrations.map((item) => (
        <IllustrationCard key={item.id} {...item} />
      ))}
    </div>
  )
}
