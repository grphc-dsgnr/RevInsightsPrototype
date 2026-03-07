import { useState, useRef, useEffect } from 'react'
import { CHAT_SCRIPT } from './chatScript'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

// ─── Inline SVG components using exact paths from Figma downloads ─────────────
// Path extracted from /public/icons/breeze-star.svg
function StarIcon4pt({ fill = 'white', size = 12 }: { fill?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.10714 0.111328C6.3438 0.111328 6.53566 0.303254 6.53571 0.5399C6.53571 3.38035 8.83812 5.68276 11.6786 5.68276C11.9152 5.68276 12.1071 5.87468 12.1071 6.11133C12.1071 6.34802 11.9153 6.5399 11.6786 6.5399C8.83816 6.5399 6.53577 8.84236 6.53571 11.6828C6.53571 11.9195 6.34384 12.1113 6.10714 12.1113C5.87045 12.1113 5.67857 11.9195 5.67857 11.6828C5.67851 8.84236 3.37613 6.5399 0.535714 6.5399C0.299021 6.5399 0.107143 6.34802 0.107143 6.11133C0.107199 5.87468 0.299056 5.68276 0.535714 5.68276C3.37616 5.68276 5.67857 3.38035 5.67857 0.5399C5.67863 0.303254 5.87048 0.111328 6.10714 0.111328Z" fill={fill} />
    </svg>
  )
}

// Path extracted from /public/icons/caret-mask.svg
function CaretDownIcon({ fill = '#33475b', size = 8 }: { fill?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.00002 5.8931C4.07581 5.8931 4.1485 5.86299 4.20209 5.80939L7.41633 2.59469C7.49805 2.51296 7.52249 2.39006 7.47826 2.28329C7.43403 2.17652 7.32984 2.1069 7.21427 2.1069H0.785765C0.670194 2.1069 0.566002 2.17652 0.521771 2.28329C0.47754 2.39006 0.50198 2.51296 0.583695 2.59469L3.79795 5.80939L3.80047 5.81188C3.85381 5.86392 3.92541 5.8931 4.00002 5.8931Z" fill={fill} />
    </svg>
  )
}

// ─── Local icon paths — downloaded from Figma, served via /public/icons ───────
const ASSETS = {
  sprocket:      `${import.meta.env.BASE_URL}icons/sprocket.svg`,
  searchIcon:    `${import.meta.env.BASE_URL}icons/search.svg`,
  plusIcon:      `${import.meta.env.BASE_URL}icons/plus.svg`,
  breezeIcon:    `${import.meta.env.BASE_URL}icons/breeze-nav.svg`,
  avatarPhoto:   `${import.meta.env.BASE_URL}icons/avatar.jpg`,
  // Top nav right toolbar icons
  iconUpgrade:   `${import.meta.env.BASE_URL}icons/nav-upgrade.svg`,
  iconCall:      `${import.meta.env.BASE_URL}icons/nav-call.svg`,
  iconMarket:    `${import.meta.env.BASE_URL}icons/nav-market.svg`,
  iconHelp:      `${import.meta.env.BASE_URL}icons/nav-help.svg`,
  iconSettings:  `${import.meta.env.BASE_URL}icons/nav-settings.svg`,
  iconNotif:     `${import.meta.env.BASE_URL}icons/nav-notif.svg`,
  // Side nav icons
  navHome:       `${import.meta.env.BASE_URL}icons/nav-home.svg`,
  navBookmarks:  `${import.meta.env.BASE_URL}icons/nav-bookmarks.svg`,
  navCrm:        `${import.meta.env.BASE_URL}icons/nav-crm.svg`,
  navMarketing:  `${import.meta.env.BASE_URL}icons/nav-marketing.svg`,
  navContent:    `${import.meta.env.BASE_URL}icons/nav-content.svg`,
  navSales:      `${import.meta.env.BASE_URL}icons/nav-sales.svg`,
  navCommerce:   `${import.meta.env.BASE_URL}icons/nav-commerce.svg`,
  navService:    `${import.meta.env.BASE_URL}icons/nav-service.svg`,
  navData:       `${import.meta.env.BASE_URL}icons/nav-data.svg`,
  navAutomation: `${import.meta.env.BASE_URL}icons/nav-automation.svg`,
  navReporting:  `${import.meta.env.BASE_URL}icons/nav-reporting.svg`,
  navBreeze:     `${import.meta.env.BASE_URL}icons/nav-breeze.svg`,
  navCrmDev:     `${import.meta.env.BASE_URL}icons/nav-crmdev.svg`,
  navCollapse:   `${import.meta.env.BASE_URL}icons/nav-collapse.svg`,
  notch:         `${import.meta.env.BASE_URL}icons/notch.svg`,
}

// Shell palette
const SHELL_BG      = '#46062b'
const SHELL_ACTIVE  = '#800051'
const SHELL_BORDER  = '#516f90'
const SHELL_SEARCH  = '#5e043b'

// ─── Chart data ────────────────────────────────────────────────────────────────
const chartData = [
  { month: 'Jan 2026', newBusiness: 210000, expansion: 40000,  contraction: -15000, churn: -10000 },
  { month: 'Feb 2026', newBusiness: 180000, expansion: 55000,  contraction: -20000, churn: -25000 },
  { month: 'Mar 2026', newBusiness: 260000, expansion: 60000,  contraction: -10000, churn: -15000 },
  { month: 'Apr 2026', newBusiness: 220000, expansion: 65000,  contraction: -18000, churn: -20000 },
  { month: 'May 2026', newBusiness: 240000, expansion: 70000,  contraction: -22000, churn: -18000 },
  { month: 'Jun 2026', newBusiness: 200000, expansion: 75000,  contraction: -25000, churn: -30000 },
  { month: 'Jul 2026', newBusiness: 230000, expansion: 80000,  contraction: -30000, churn: -35000 },
  { month: 'Aug 2026', newBusiness: 210000, expansion: 85000,  contraction: -28000, churn: -40000 },
  { month: 'Sep 2026', newBusiness: 250000, expansion: 90000,  contraction: -20000, churn: -25000 },
  { month: 'Oct 2026', newBusiness: 300000, expansion: 95000,  contraction: -18000, churn: -22000 },
  { month: 'Nov 2026', newBusiness: 320000, expansion: 110000, contraction: -15000, churn: -18000 },
  { month: 'Dec 2026', newBusiness: 350000, expansion: 120000, contraction: -20000, churn: -25000 },
]

const formatCurrency = (value: number) => {
  if (value >= 0) return `$${(value / 1000).toFixed(0)}K`
  return `-$${(Math.abs(value) / 1000).toFixed(0)}K`
}

// ─── Mock conversation ─────────────────────────────────────────────────────────
const mockConversation = [
  {
    id: 1,
    role: 'user' as const,
    content: 'Breeze, summarize what actually drove ARR growth last quarter.',
  },
  {
    id: 2,
    role: 'assistant' as const,
    content: `Here's your Q1 2027 recurring revenue movement:\n• New Business: $650K ARR\n• Expansion: $155K ARR\n• Contraction: -$45K ARR\n• Churn: -$50K ARR\n• Net New ARR: +$710K\n\nKey drivers:\n• 65% of growth from new business\n• Expansion trending upward (+18% QoQ)\n• Churn stable at 3.4% of renewing base\n• Enterprise segment driving 72% of new ARR\n\nThis is calculated from:\n• Contract creations (new business)\n• Contract amendments (expansion/contraction)\n• Contract terminations (churn)\nValidated against invoicing and payment data.`,
  },
]

// ─── GlobalShell sub-components ───────────────────────────────────────────────

function ShellDividerH() {
  return (
    <div className="relative h-px w-4 flex-shrink-0">
      <div className="absolute inset-0" style={{ borderTop: `1px solid ${SHELL_BORDER}` }} />
    </div>
  )
}

function ShellDividerV() {
  return (
    <div className="relative flex items-center justify-center w-px h-6 flex-shrink-0">
      <div className="absolute inset-0" style={{ borderLeft: `1px solid ${SHELL_BORDER}` }} />
    </div>
  )
}

function TopNav() {
  const toolbarIcons = [
    { src: ASSETS.iconUpgrade, label: 'Upgrade' },
    { src: ASSETS.iconCall,    label: 'Call' },
    { src: ASSETS.iconMarket,  label: 'Marketplace' },
    { src: ASSETS.iconHelp,    label: 'Help' },
    { src: ASSETS.iconSettings, label: 'Settings' },
    { src: ASSETS.iconNotif,   label: 'Notifications' },
  ]

  return (
    <div
      className="flex items-center justify-between flex-shrink-0 w-full"
      style={{ background: SHELL_BG, padding: '6px 12px', height: 44 }}
    >
      {/* Left: logo + search */}
      <div className="flex items-center gap-3">
        {/* HubSpot sprocket logo */}
        <div
          className="flex items-center justify-center flex-shrink-0 rounded"
          style={{ width: 32, height: 32, background: SHELL_BG }}
        >
          <div className="relative" style={{ width: 23, height: 24 }}>
            <img alt="HubSpot" className="absolute block w-full h-full" src={ASSETS.sprocket} />
          </div>
        </div>

        {/* Search lockup */}
        <div className="flex items-center gap-3">
          {/* Search bar */}
          <div
            className="flex items-center justify-between flex-shrink-0"
            style={{
              width: 500,
              height: 32,
              background: SHELL_SEARCH,
              border: `1px solid #8a8a8a`,
              borderRadius: 999,
              padding: '0 16px',
            }}
          >
            <span style={{ color: 'white', fontSize: 14, fontFamily: "'Lexend Deca', sans-serif", fontWeight: 300, opacity: 0.85 }}>
              Search HubSpot
            </span>
            <div className="relative flex-shrink-0" style={{ width: 14, height: 14 }}>
              <img alt="search" className="absolute block w-full h-full" src={ASSETS.searchIcon} />
            </div>
          </div>

          {/* Create (+) button */}
          <div
            className="flex items-center justify-center flex-shrink-0 cursor-pointer"
            style={{ width: 32, height: 32, border: `1px solid #8a8a8a`, borderRadius: 999 }}
          >
            <div className="relative" style={{ width: 14, height: 14 }}>
              <img alt="create" className="absolute block w-full h-full" src={ASSETS.plusIcon} />
            </div>
          </div>
        </div>
      </div>

      {/* Right: toolbar icons + dividers + assistant + account */}
      <div className="flex items-center gap-3">
        {/* Icon toolbar */}
        <div className="flex items-center gap-2">
          {toolbarIcons.map(({ src, label }) => (
            <div
              key={label}
              className="flex items-center justify-center cursor-pointer flex-shrink-0"
              style={{
                height: 32,
                width: 32,
                padding: 8,
                borderRadius: 3,
                background: 'rgba(20,20,20,0)',
              }}
            >
              <div className="relative" style={{ width: 16, height: 16 }}>
                <img alt={label} className="absolute block w-full h-full" src={src} />
              </div>
            </div>
          ))}
        </div>

        <ShellDividerV />

        {/* Copilot / Assistant */}
        <button
          className="flex items-center gap-2 cursor-pointer flex-shrink-0"
          style={{
            padding: '4px 8px',
            borderRadius: 4,
            background: 'rgba(20,20,20,0)',
            border: 'none',
          }}
        >
          <div className="relative flex-shrink-0" style={{ width: 16, height: 16 }}>
            <img alt="Breeze" className="absolute block w-full h-full" src={ASSETS.breezeIcon} />
          </div>
          <span style={{ color: 'white', fontSize: 14, fontFamily: "'Lexend Deca', sans-serif", fontWeight: 300, whiteSpace: 'nowrap' }}>
            Assistant
          </span>
        </button>

        <ShellDividerV />

        {/* Account menu */}
        <div
          className="flex items-center gap-2 cursor-pointer flex-shrink-0"
          style={{ padding: '4px 8px', borderRadius: 4, background: 'rgba(20,20,20,0)' }}
        >
          {/* Avatar */}
          <div className="relative flex-shrink-0" style={{ width: 20, height: 20, borderRadius: '50%', overflow: 'hidden' }}>
            <img alt="User avatar" className="absolute block w-full h-full object-cover" src={ASSETS.avatarPhoto} />
          </div>
          <span style={{ color: 'white', fontSize: 14, fontFamily: "'Lexend Deca', sans-serif", fontWeight: 300, whiteSpace: 'nowrap' }}>
            FleetStride
          </span>
          <CaretDownIcon fill="white" size={8} />
        </div>
      </div>
    </div>
  )
}

function SideNav() {
  const topItems = [
    { src: ASSETS.navHome,      label: 'Home',       active: false },
    { src: ASSETS.navBookmarks, label: 'Bookmarks',  active: false },
  ]
  const mainItems = [
    { src: ASSETS.navCrm,        label: 'CRM',        active: false },
    { src: ASSETS.navMarketing,  label: 'Marketing',  active: false },
    { src: ASSETS.navContent,    label: 'Content',    active: false },
    { src: ASSETS.navSales,      label: 'Sales',      active: false },
    { src: ASSETS.navCommerce,   label: 'Commerce',   active: false },
    { src: ASSETS.navService,    label: 'Service',    active: false },
    { src: ASSETS.navData,       label: 'Data Mgmt',  active: false },
    { src: ASSETS.navAutomation, label: 'Automation', active: false },
    { src: ASSETS.navReporting,  label: 'Reporting',  active: true  },
  ]
  const bottomItems = [
    { src: ASSETS.navBreeze,  label: 'Breeze',  active: false },
    { src: ASSETS.navCrmDev, label: 'CRM Dev', active: false },
  ]

  return (
    <div
      className="flex flex-col items-end justify-between flex-shrink-0"
      style={{
        background: SHELL_BG,
        padding: '16px 12px',
        minHeight: 0,
        flex: '1 0 0',
      }}
    >
      {/* Nav items list */}
      <div className="flex flex-col items-center gap-3 overflow-y-auto flex-1 min-h-0">
        {/* Home + Bookmarks */}
        {topItems.map(({ src, label, active }) => (
          <NavItem key={label} src={src} label={label} active={active} />
        ))}

        <ShellDividerH />

        {/* Main nav items */}
        {mainItems.map(({ src, label, active }) => (
          <NavItem key={label} src={src} label={label} active={active} />
        ))}

        <ShellDividerH />

        {/* Breeze + CRM Dev */}
        {bottomItems.map(({ src, label, active }) => (
          <NavItem key={label} src={src} label={label} active={active} />
        ))}
      </div>

      {/* Footer: collapse */}
      <div className="flex flex-col items-start pt-4 flex-shrink-0">
        <div
          className="flex items-center cursor-pointer"
          style={{
            width: 40, height: 40,
            padding: '8px 12px',
            borderRadius: 4,
            background: SHELL_BG,
          }}
        >
          <div className="relative flex-shrink-0" style={{ width: 16, height: 16 }}>
            {/* rotate 180 = pointing left = collapse */}
            <div className="absolute inset-0" style={{ transform: 'rotate(180deg)' }}>
              <img alt="Collapse" className="absolute block w-full h-full" src={ASSETS.navCollapse} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function NavItem({ src, label, active }: { src: string; label: string; active: boolean }) {
  return (
    <div
      className="flex items-center justify-center cursor-pointer flex-shrink-0"
      style={{
        width: 40,
        height: 40,
        padding: '8px 12px',
        borderRadius: 4,
        background: active ? SHELL_ACTIVE : 'rgba(20,20,20,0)',
      }}
      title={label}
    >
      <div className="relative flex-shrink-0" style={{ width: 16, height: 16 }}>
        <img alt={label} className="absolute block w-full h-full" src={src} />
      </div>
    </div>
  )
}

// ─── Main content sub-components ──────────────────────────────────────────────

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PlusIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function StatusDot({ color }: { color: string }) {
  return <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
}

function StatusTag({ type }: { type: 'New Business' | 'Expansion' | 'Contraction' | 'Churn' }) {
  const config = {
    'New Business': { bg: '#e8f2fe', text: '#33475b', dot: '#81c1fd' },
    'Expansion':    { bg: '#eaf5e8', text: '#33475b', dot: '#a4d398' },
    'Contraction':  { bg: '#fef2ee', text: '#33475b', dot: '#fea58e' },
    'Churn':        { bg: '#fceef4', text: '#33475b', dot: '#ea90b1' },
  }
  const { bg, text, dot } = config[type]
  return (
    <div
      className="flex items-center gap-1 text-xs font-medium flex-shrink-0"
      style={{ color: text, fontFamily: "'Lexend Deca', sans-serif" }}
    >
      <StatusDot color={dot} />
      {type}
    </div>
  )
}

function HeaderButton({ label, variant }: { label: string; variant: 'primary' | 'secondary' }) {
  const isPrimary = variant === 'primary'
  return (
    <button
      className="flex items-center gap-2 flex-shrink-0 cursor-pointer"
      style={{
        minHeight: 32,
        padding: '1px 17px',
        borderRadius: 4,
        border: isPrimary ? 'none' : '1px solid #cbd6e2',
        background: isPrimary ? '#141414' : 'white',
        color: isPrimary ? 'white' : '#33475b',
        fontSize: 12,
        fontWeight: 300,
        fontFamily: "'Lexend Deca', sans-serif",
      }}
    >
      {label}
      <CaretDownIcon fill={isPrimary ? 'white' : '#33475b'} size={8} />
    </button>
  )
}

// ─── Chart colors (Figma reporting tokens) ────────────────────────────────────
const CHART_COLORS = {
  newBusiness: '#81c1fd', // light-blue
  expansion:   '#a4d398', // light-green  (topmost positive → gets rounded top)
  contraction: '#fea58e', // light-orange
  churn:       '#ea90b1', // light-pink   (bottommost negative → gets rounded bottom)
}

// Custom bar shapes — only the outermost segment of the stack gets rounded corners.
// Positive stack top (upgrade) → rounded top-left + top-right
// Negative stack bottom (churn) → rounded bottom-left + bottom-right
const RADIUS = 4

const TopRoundedBar = (props: {
  x?: number; y?: number; width?: number; height?: number; fill?: string
}) => {
  const { x = 0, y = 0, width = 0, height = 0, fill } = props
  if (!height || height < 1) return null
  const r = Math.min(RADIUS, height / 2)
  return (
    <path
      d={`M${x + r},${y}
         L${x + width - r},${y}
         Q${x + width},${y} ${x + width},${y + r}
         L${x + width},${y + height}
         L${x},${y + height}
         L${x},${y + r}
         Q${x},${y} ${x + r},${y}
         Z`}
      fill={fill}
    />
  )
}

const BottomRoundedBar = (props: {
  x?: number; y?: number; width?: number; height?: number; fill?: string
}) => {
  const { x = 0, y = 0, width = 0, height = 0, fill } = props
  const absH = Math.abs(height)
  if (!absH || absH < 1) return null
  const r = Math.min(RADIUS, absH / 2)
  const top = height < 0 ? y + height : y
  return (
    <path
      d={`M${x},${top}
         L${x + width},${top}
         L${x + width},${top + absH - r}
         Q${x + width},${top + absH} ${x + width - r},${top + absH}
         L${x + r},${top + absH}
         Q${x},${top + absH} ${x},${top + absH - r}
         Z`}
      fill={fill}
    />
  )
}

// ─── Custom chart tooltip ──────────────────────────────────────────────────────
interface TooltipPayloadItem {
  name: string
  value: number
  fill: string
  dataKey: string
}

interface CustomTooltipProps {
  active?: boolean
  payload?: TooltipPayloadItem[]
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null

  // Filter to only segments with a non-zero value
  const segments = payload.filter((p) => p.value !== 0)

  const totalAbsolute = segments.reduce((sum, p) => sum + Math.abs(p.value), 0)
  const netTotal = segments.reduce((sum, p) => sum + p.value, 0)

  const formatValue = (v: number) => {
    const abs = Math.abs(v)
    const formatted =
      abs >= 1000
        ? `$${abs.toLocaleString()}`
        : `$${abs}`
    return v < 0 ? `–${formatted}` : formatted
  }

  const formatPct = (v: number) => {
    if (totalAbsolute === 0) return '(0%)'
    const pct = Math.round((Math.abs(v) / totalAbsolute) * 100)
    return `(${pct}%)`
  }

  // Order: positives first (existing, new, upgrade), then negatives (downgrade, churn)
  const positives = segments.filter((p) => p.value > 0)
  const negatives = segments.filter((p) => p.value < 0)
  const ordered = [...positives, ...negatives]

  const FONT = "'Lexend Deca', sans-serif"

  return (
    <div style={{
      background: 'white',
      border: '1px solid #dde3eb',
      borderRadius: 6,
      overflow: 'hidden',
      boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
      minWidth: 260,
      fontFamily: FONT,
    }}>
      {/* Dark header */}
      <div style={{
        background: '#1c1c1c',
        padding: '8px 14px',
      }}>
        <span style={{ color: 'white', fontSize: 14, fontWeight: 700 }}>
          {label}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: '10px 14px 8px' }}>
        {/* Category label */}
        <p style={{ fontSize: 12, color: '#516f90', marginBottom: 8, fontWeight: 300 }}>
          Revenue Breakdown
        </p>

        {/* Series rows */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {ordered.map((item, i) => (
            <div key={item.dataKey}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                padding: '5px 0',
                gap: 8,
              }}>
                {/* Color dot */}
                <div style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: item.fill,
                  flexShrink: 0,
                }} />
                {/* Name */}
                <span style={{
                  fontSize: 13,
                  color: '#1c1c1c',
                  fontWeight: i === 0 ? 600 : 300,
                  flex: 1,
                }}>
                  {item.name}
                </span>
                {/* Value */}
                <span style={{
                  fontSize: 13,
                  color: '#1c1c1c',
                  fontWeight: i === 0 ? 600 : 400,
                  marginLeft: 16,
                  tabularNums: true,
                } as React.CSSProperties}>
                  {formatValue(item.value)}
                </span>
                {/* Percentage */}
                <span style={{
                  fontSize: 12,
                  color: '#7c98b6',
                  fontWeight: 300,
                  width: 48,
                  textAlign: 'right',
                }}>
                  {formatPct(item.value)}
                </span>
              </div>
              {/* Divider between rows */}
              {i < ordered.length - 1 && (
                <div style={{ height: 1, background: '#f0f3f7', margin: '0 0' }} />
              )}
            </div>
          ))}
        </div>

        {/* Totals row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          paddingTop: 8,
          marginTop: 4,
          borderTop: '1px solid #dde3eb',
        }}>
          <span style={{ fontSize: 13, color: '#1c1c1c', flex: 1, fontWeight: 300 }}>
            Totals:
          </span>
          <span style={{ fontSize: 13, color: '#1c1c1c', fontWeight: 600 }}>
            {formatValue(netTotal)}
          </span>
          <span style={{ width: 48 }} />
        </div>
      </div>
    </div>
  )
}

// X icon for "close panel" state
function ChatCloseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M1.5 1.5L10.5 10.5M10.5 1.5L1.5 10.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function RevenueChart({ chatOpen, onToggleChat }: { chatOpen: boolean; onToggleChat: () => void }) {
  return (
    <div className="bg-white rounded-lg p-5" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.10)' }}>
      <div className="flex items-start justify-between mb-1">
        <h2 style={{ fontSize: 17, fontWeight: 600, color: '#33475b', fontFamily: "'Lexend Deca', sans-serif" }}>
          Revenue Report
        </h2>
        <button
          onClick={onToggleChat}
          title={chatOpen ? 'Close AI assistant' : 'Open AI assistant'}
          className="flex items-center justify-center flex-shrink-0 hover:opacity-90 transition-opacity"
          style={{
            background: '#d20688',
            borderRadius: 9999,
            padding: 10,
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <StarIcon4pt fill="white" size={12} />
        </button>
      </div>
      <p style={{ fontSize: 12, color: '#7c98b6', marginBottom: 12, fontFamily: "'Lexend Deca', sans-serif", fontWeight: 300 }}>
        Date range: Current year
      </p>
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        {(['New Business', 'Expansion', 'Contraction', 'Churn'] as const).map((type) => (
          <StatusTag key={type} type={type} />
        ))}
      </div>
      <ResponsiveContainer width="100%" height={340}>
        <BarChart
          data={chartData}
          margin={{ top: 5, right: 16, left: 10, bottom: 20 }}
          stackOffset="sign"
          barSize={40}
          barCategoryGap="30%"
        >
          <CartesianGrid stroke="#eaf0f6" vertical={false} strokeWidth={1} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: '#33475b', fontFamily: "'Lexend Deca', sans-serif", fontWeight: 300 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: string) => v.slice(0, 3) + ' ' + v.slice(-4)}
            dy={6}
            label={{
              value: 'Month',
              position: 'insideBottom',
              offset: -12,
              style: { fontSize: 12, fill: '#33475b', fontWeight: 600, fontFamily: "'Lexend Deca', sans-serif" },
            }}
          />
          <YAxis
            domain={[-100000, 500000]}
            ticks={[-100000, 0, 100000, 200000, 300000, 400000, 500000]}
            tickFormatter={(v: number) => {
              if (v === 0) return '$0'
              if (v < 0) return `–$${Math.abs(v / 1000).toFixed(0)}K`
              return `$${(v / 1000).toFixed(0)}K`
            }}
            tick={{ fontSize: 12, fill: '#33475b', fontFamily: "'Lexend Deca', sans-serif", fontWeight: 300 }}
            tickLine={false}
            axisLine={false}
            width={72}
            label={{
              value: '(Sum) Revenue breakdown',
              angle: -90,
              position: 'insideLeft',
              offset: 16,
              style: { fontSize: 12, fill: '#33475b', fontWeight: 600, fontFamily: "'Lexend Deca', sans-serif", textAnchor: 'middle' },
            }}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: 'rgba(0,0,0,0.04)' }}
          />
          {/* Positive stack — bottom to top. "expansion" is topmost → rounded top corners. */}
          <Bar dataKey="newBusiness" name="New Business" stackId="stack" fill={CHART_COLORS.newBusiness} />
          <Bar dataKey="expansion"   name="Expansion"    stackId="stack" fill={CHART_COLORS.expansion}
            shape={(p: { x?: number; y?: number; width?: number; height?: number; fill?: string }) => <TopRoundedBar {...p} />}
          />
          {/* Negative stack — "churn" is furthest from zero → rounded bottom corners. */}
          <Bar dataKey="contraction" name="Contraction"  stackId="stack" fill={CHART_COLORS.contraction} />
          <Bar dataKey="churn"       name="Churn"        stackId="stack" fill={CHART_COLORS.churn}
            shape={(p: { x?: number; y?: number; width?: number; height?: number; fill?: string }) => <BottomRoundedBar {...p} />}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

// ─── Chat panel ───────────────────────────────────────────────────────────────

// ─── Chat panel icons (exact Figma paths) ─────────────────────────────────────

function ChatVerticalMenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18.2857 18.2857" fill="none">
      <path d="M9.14286 13.7143C9.77404 13.7143 10.2857 14.226 10.2857 14.8571C10.2857 15.4883 9.77404 16 9.14286 16C8.51167 16 8 15.4883 8 14.8571C8 14.226 8.51167 13.7143 9.14286 13.7143Z" fill="currentColor" />
      <path d="M9.14286 8C9.77404 8 10.2857 8.51167 10.2857 9.14286C10.2857 9.77404 9.77404 10.2857 9.14286 10.2857C8.51167 10.2857 8 9.77404 8 9.14286C8 8.51167 8.51167 8 9.14286 8Z" fill="currentColor" />
      <path d="M9.14286 2.28571C9.77404 2.28571 10.2857 2.79739 10.2857 3.42857C10.2857 4.05975 9.77404 4.57143 9.14286 4.57143C8.51167 4.57143 8 4.05975 8 3.42857C8 2.79739 8.51167 2.28571 9.14286 2.28571Z" fill="currentColor" />
    </svg>
  )
}

function ChatDescriptionIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M12.5714 1.14286C13.5143 1.14286 14.2857 1.91429 14.2857 2.85714V5.71429C14.2857 6.02857 14.0286 6.28571 13.7143 6.28571C13.4 6.28571 13.1429 6.02857 13.1429 5.71429V2.85714C13.1429 2.54286 12.8857 2.28571 12.5714 2.28571H2.28571C1.97143 2.28571 1.71429 2.54286 1.71429 2.85714V13.1429C1.71429 13.4571 1.97143 13.7143 2.28571 13.7143H4.57143C4.88571 13.7143 5.14286 13.9714 5.14286 14.2857C5.14286 14.6 4.88571 14.8571 4.57143 14.8571H2.28571C1.34286 14.8571 0.571429 14.0857 0.571429 13.1429V2.85714C0.571429 1.91429 1.34286 1.14286 2.28571 1.14286H12.5714Z" fill="currentColor" />
      <path fillRule="evenodd" clipRule="evenodd" d="M11.1657 5.71429C11.32 5.71429 11.4629 5.77717 11.5714 5.88002L15.2628 9.57143C15.4857 9.79429 15.4857 10.1544 15.2628 10.3772L10.9542 14.6858C10.8457 14.7943 10.7028 14.8516 10.5485 14.8516V14.8571H6.85714C6.54286 14.8571 6.28571 14.6 6.28571 14.2857V10.5943C6.28571 10.44 6.3486 10.2972 6.45145 10.1886L10.76 5.88002C10.8686 5.77146 11.0115 5.71429 11.1657 5.71429ZM7.42857 10.8287V13.7143H10.3142L12.3343 11.6942L9.44866 8.80859L7.42857 10.8287ZM10.2545 8.00279L13.1401 10.8884L14.0513 9.97712L11.1657 7.09152L10.2545 8.00279Z" fill="currentColor" />
    </svg>
  )
}

function ChatExpandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18.2857 18.2857" fill="none">
      <path d="M2.85703 10.2857C3.17132 10.2857 3.42846 10.5429 3.42846 10.8571V14.0513L7.02277 10.457C7.2456 10.2342 7.60571 10.2342 7.82857 10.457C8.05143 10.6799 8.05143 11.04 7.82857 11.2628L4.23427 14.8571H7.42846C7.74275 14.8571 7.99989 15.1143 7.99989 15.4286C7.99989 15.7429 7.74275 16 7.42846 16H2.85145C2.82432 15.9992 2.79718 15.9968 2.77054 15.9927C2.59089 15.9402 2.51629 15.896 2.45134 15.8343C2.33297 15.7158 2.27817 15.5587 2.28561 15.404V10.8571C2.28561 10.5429 2.5428 10.2858 2.85703 10.2857Z" fill="currentColor" />
      <path d="M15.4285 2.28571C15.7427 2.28571 15.9999 2.54286 15.9999 2.85714V7.42857C15.9999 7.74286 15.7427 8 15.4285 8C15.1142 7.99994 14.857 7.74282 14.857 7.42857V4.23438L11.2571 7.83426C11.1436 7.94783 11.0018 7.9988 10.8542 7.99944C10.7067 7.99869 10.5649 7.94212 10.4513 7.83426C10.2286 7.6114 10.2285 7.25129 10.4513 7.02846L14.0512 3.42857H10.857C10.5428 3.42851 10.2856 3.17139 10.2856 2.85714C10.2856 2.54289 10.5428 2.28577 10.857 2.28571H15.4285Z" fill="currentColor" />
    </svg>
  )
}

function ChatRemoveIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M1.88586 1.8795C2.10866 1.65699 2.46832 1.65697 2.6911 1.8795L7.9997 7.19424L13.3083 1.88564C13.5311 1.66279 13.8912 1.66279 14.1141 1.88564C14.3369 2.1085 14.3369 2.4686 14.1141 2.69145L8.8055 8.00004L14.1258 13.3025C14.3486 13.5253 14.3485 13.8854 14.1258 14.1083C14.0116 14.2168 13.8686 14.274 13.7201 14.274C13.5716 14.274 13.4287 14.2225 13.3144 14.1083L8.00584 8.79971L2.69724 14.1083C2.58302 14.2168 2.44003 14.274 2.29155 14.274C2.14303 14.274 2.00013 14.2225 1.88586 14.1083C1.663 13.8854 1.663 13.5254 1.88586 13.3025L7.19389 7.9939L1.88586 2.68531C1.663 2.46245 1.663 2.10236 1.88586 1.8795Z" fill="currentColor" />
    </svg>
  )
}

function ChatSendIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 11.0825 11.2049" fill="none">
      <path d="M10.7929 0.221114C10.5454 0.00361412 10.2042 -0.0601359 9.90793 0.0598641L0.889176 3.38611C0.382926 3.54361 0.0454256 3.94486 0.00417563 4.43986C-0.0333244 4.88611 0.184176 5.29111 0.559176 5.47486C0.941676 5.66236 2.23543 6.35611 3.13918 6.84736C3.26668 6.91486 3.42043 6.90361 3.53668 6.81361L7.79668 3.51736C7.91668 3.43486 8.05543 3.59236 7.95793 3.70111L4.40668 7.63111C4.31293 7.73611 4.29418 7.88986 4.36168 8.01361L5.87293 10.7624C6.05293 11.0436 6.36418 11.2049 6.70543 11.2049C6.75043 11.2049 6.79918 11.2011 6.84418 11.1936C7.35418 11.1299 7.78543 10.7511 7.96543 10.2074L11.0517 1.09111C11.1379 0.772364 11.0404 0.438614 10.7929 0.221114Z" fill="white" />
    </svg>
  )
}

function ChatThumbsUpIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M2.14287 4.7145C2.37858 4.7145 2.57144 4.90735 2.57144 5.14307V10.2859C2.57144 10.5216 2.37858 10.7145 2.14287 10.7145C1.90716 10.7145 1.7143 10.5216 1.7143 10.2859V5.14307C1.7143 4.90735 1.90716 4.7145 2.14287 4.7145Z" fill="currentColor" />
      <path fillRule="evenodd" clipRule="evenodd" d="M5.66143 1.28592C6.20571 1.28592 6.71159 1.55611 7.01159 2.01039C7.31148 2.46465 7.36271 3.03457 7.14845 3.53592L6.64706 4.71031H8.14287C8.16218 4.71031 8.18114 4.71199 8.19979 4.7145H9.03015C9.7372 4.71461 10.3159 5.29314 10.3159 6.00021C10.3159 6.32924 10.1892 6.62933 9.98397 6.85735C10.1892 7.08538 10.3159 7.38547 10.3159 7.7145C10.3159 8.30592 9.9126 8.8072 9.36832 8.95292C9.42832 9.09863 9.45872 9.26164 9.45872 9.42878C9.45872 10.1359 8.88005 10.7144 8.173 10.7145H5.57144C4.38858 10.7145 3.42858 9.7545 3.42858 8.57164V5.32722C3.42861 4.95442 3.52726 4.58596 3.71151 4.26458L5.28852 1.50021C5.36566 1.36736 5.50715 1.28593 5.66143 1.28592ZM4.45272 4.68436C4.3413 4.87721 4.28155 5.10019 4.28154 5.32303V8.56745C4.2816 9.27455 4.86015 9.85317 5.56726 9.85317H8.173C8.40862 9.85724 8.60158 9.66443 8.60158 9.42878C8.60158 9.19314 8.40862 9.00032 8.173 9.00021C7.93729 9.00021 7.74443 8.80735 7.74443 8.57164C7.74443 8.33592 7.93729 8.14307 8.173 8.14307H9.03015C9.26577 8.14295 9.45872 7.95014 9.45872 7.7145C9.45872 7.47885 9.26577 7.28604 9.03015 7.28592H8.173C7.93729 7.28592 7.74443 7.09307 7.74443 6.85735C7.74443 6.62164 7.93729 6.42878 8.173 6.42878H9.03015C9.26577 6.42878 9.45872 6.22117 9.45872 6.00021C9.45872 5.76457 9.26577 5.57175 9.03015 5.57164H6.00001C5.8543 5.56745 5.72141 5.49451 5.64427 5.37451C5.56284 5.25451 5.55005 5.10433 5.60576 4.97147L6.35995 3.20152C6.46275 2.96158 6.43727 2.70018 6.29591 2.48165C6.19737 2.33169 6.05577 2.22464 5.88869 2.1732L4.45272 4.68436Z" fill="currentColor" />
    </svg>
  )
}

function ChatThumbsDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M5.12361 1.73165C5.12858 1.73148 5.13366 1.73124 5.13868 1.73124H6.4202C7.59868 1.73135 8.55427 2.6914 8.55427 3.86991V7.10135C8.55425 7.47417 8.45561 7.83842 8.27135 8.15981L6.69852 10.9112C6.62138 11.0441 6.4799 11.1255 6.32562 11.1255C5.78562 11.1296 5.28421 10.8598 4.98424 10.4056C4.68429 9.95141 4.63279 9.38137 4.84696 8.88428L5.34417 7.71408H2.97447C2.26733 7.71408 1.69294 7.13969 1.69294 6.43255C1.69297 6.10377 1.81796 5.80446 2.02191 5.5775C1.81803 5.35053 1.69294 5.05118 1.69294 4.72245C1.69304 4.13111 2.09166 3.63401 2.63588 3.48403C2.58019 3.33835 2.54592 3.17986 2.5459 3.01277C2.5459 2.30562 3.12029 1.73124 3.82743 1.73124H5.10854C5.11355 1.73124 5.11864 1.73148 5.12361 1.73165ZM5.10854 2.58838H3.82743C3.59172 2.58838 3.40304 2.78134 3.40304 3.01277C3.40311 3.24414 3.59604 3.43673 3.82743 3.43673C4.05871 3.43684 4.25589 3.62975 4.256 3.8653C4.256 4.10095 4.06305 4.29377 3.82743 4.29388H2.97447C2.73879 4.29388 2.55014 4.48688 2.55009 4.71826C2.55009 4.94969 2.74304 5.14265 2.97447 5.14265H3.82743C4.06305 5.14276 4.256 5.33557 4.256 5.57122C4.256 5.57959 4.256 5.81524 4.06305 6.00816H2.97447C2.73879 6.00816 2.55014 6.20116 2.55009 6.43255C2.55009 6.66398 2.74304 6.85693 2.97447 6.85693H5.99163C6.13726 6.857 6.26985 6.92995 6.34696 7.04987C6.42835 7.16982 6.44151 7.31969 6.38589 7.4525L5.63128 9.21826C5.52844 9.45394 5.55436 9.71539 5.69573 9.93394C5.79431 10.0839 5.93592 10.1868 6.09878 10.2382L7.53014 7.73542C7.6415 7.54263 7.69711 7.32412 7.69713 7.10135V3.86991C7.69713 3.16283 7.12297 2.58849 6.4202 2.58838H5.13868C5.13366 2.58838 5.12858 2.58772 5.12361 2.58754C5.11864 2.58771 5.11355 2.58838 5.10854 2.58838Z" fill="currentColor" />
      <path d="M9.8358 1.73124C10.0715 1.73124 10.2644 1.92409 10.2644 2.15981V7.28551C10.2644 7.52122 10.0715 7.71408 9.8358 7.71408C9.60009 7.71408 9.40723 7.52122 9.40723 7.28551V2.15981C9.40723 1.92409 9.60009 1.73124 9.8358 1.73124Z" fill="currentColor" />
    </svg>
  )
}

function ChatCopyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 13.7143 13.7143" fill="none">
      <path d="M4.71429 10.2857C4.93532 10.2857 5.11878 10.4553 5.14076 10.6708L5.14495 10.7578C5.16547 10.959 5.32674 11.1202 5.5279 11.1408L5.61496 11.145C5.83043 11.1669 6 11.3504 6 11.5714C6 11.8071 5.80714 12 5.57143 12C4.86429 12 4.28571 11.4214 4.28571 10.7143C4.28571 10.4786 4.47857 10.2857 4.71429 10.2857Z" fill="currentColor" />
      <path d="M9 11.1429C9.23572 11.1429 9.42857 11.3357 9.42857 11.5714C9.42857 11.8071 9.23572 12 9 12H7.28571C7.05 12 6.85714 11.8071 6.85714 11.5714C6.85714 11.3357 7.05 11.1429 7.28571 11.1429H9Z" fill="currentColor" />
      <path d="M11.5714 10.2857C11.8071 10.2857 12 10.4786 12 10.7143C12 11.4214 11.4214 12 10.7143 12C10.4786 12 10.2857 11.8071 10.2857 11.5714C10.2857 11.3504 10.4553 11.1669 10.6708 11.145L10.7578 11.1408C10.959 11.1202 11.1202 10.959 11.1408 10.7578L11.145 10.6708C11.1669 10.4553 11.3504 10.2857 11.5714 10.2857Z" fill="currentColor" />
      <path d="M8.14286 1.71429C8.85 1.71429 9.42857 2.29286 9.42857 3C9.42857 3.23571 9.23572 3.42857 9 3.42857C8.77897 3.42857 8.59551 3.25901 8.57352 3.04353L8.56934 2.95647C8.54735 2.741 8.36389 2.57143 8.14286 2.57143H3C2.76429 2.57143 2.57143 2.76429 2.57143 3V8.14286C2.57143 8.36389 2.741 8.54735 2.95647 8.56934L3.04353 8.57352C3.25901 8.59551 3.42857 8.77897 3.42857 9C3.42857 9.23572 3.23571 9.42857 3 9.42857C2.29286 9.42857 1.71429 8.85 1.71429 8.14286V3C1.71429 2.29286 2.29286 1.71429 3 1.71429H8.14286Z" fill="currentColor" />
      <path d="M4.71429 6.85714C4.95 6.85714 5.14286 7.05 5.14286 7.28571V9C5.14286 9.23572 4.95 9.42857 4.71429 9.42857C4.47857 9.42857 4.28571 9.23572 4.28571 9V7.28571C4.28571 7.05 4.47857 6.85714 4.71429 6.85714Z" fill="currentColor" />
      <path d="M11.5714 6.85714C11.8071 6.85714 12 7.05 12 7.28571V9C12 9.23572 11.8071 9.42857 11.5714 9.42857C11.3357 9.42857 11.1429 9.23572 11.1429 9V7.28571C11.1429 7.05 11.3357 6.85714 11.5714 6.85714Z" fill="currentColor" />
      <path d="M5.57143 4.28571C5.80714 4.28571 6 4.47857 6 4.71429C6 4.93532 5.83043 5.11878 5.61496 5.14076L5.5279 5.14495C5.32674 5.16547 5.16547 5.32674 5.14495 5.5279L5.14076 5.61496C5.11878 5.83043 4.93532 6 4.71429 6C4.47857 6 4.28571 5.80714 4.28571 5.57143C4.28571 4.86429 4.86429 4.28571 5.57143 4.28571Z" fill="currentColor" />
      <path d="M10.7143 4.28571C11.4214 4.28571 12 4.86429 12 5.57143C12 5.80714 11.8071 6 11.5714 6C11.3504 6 11.1669 5.83043 11.145 5.61496L11.1408 5.5279C11.1202 5.32674 10.959 5.16547 10.7578 5.14495L10.6708 5.14076C10.4553 5.11878 10.2857 4.93532 10.2857 4.71429C10.2857 4.47857 10.4786 4.28571 10.7143 4.28571Z" fill="currentColor" />
      <path d="M9 4.28571C9.23572 4.28571 9.42857 4.47857 9.42857 4.71429C9.42857 4.95 9.23572 5.14286 9 5.14286H7.28571C7.05 5.14286 6.85714 4.95 6.85714 4.71429C6.85714 4.47857 7.05 4.28571 7.28571 4.28571H9Z" fill="currentColor" />
    </svg>
  )
}

function ChatAttachIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M5.405 13.13C4.535 13.13 3.66 12.8 3 12.135C2.34 11.47 2.005 10.635 2.005 9.73C2.005 8.825 2.36 7.965 3 7.325L6.42 3.905C6.615 3.71 6.93 3.71 7.125 3.905C7.32 4.1 7.32 4.415 7.125 4.61L3.705 8.03C3.25 8.485 3 9.09 3 9.73C3 10.37 3.25 10.975 3.705 11.43C4.64 12.365 6.165 12.365 7.105 11.43L12.58 5.955C13.14 5.395 13.14 4.485 12.58 3.925C12.02 3.365 11.11 3.365 10.55 3.925L5.075 9.4C4.895 9.585 4.895 9.88 5.075 10.06C5.25 10.235 5.56 10.235 5.735 10.06L9.155 6.64C9.35 6.445 9.665 6.445 9.86 6.64C10.055 6.835 10.055 7.15 9.86 7.345L6.44 10.765C5.885 11.32 4.92 11.32 4.365 10.765C3.795 10.195 3.795 9.26 4.365 8.69L9.84 3.215C10.79 2.265 12.335 2.265 13.285 3.215C14.235 4.165 14.235 5.71 13.285 6.66L7.81 12.135C7.145 12.8 6.275 13.13 5.405 13.13Z" fill="currentColor" />
    </svg>
  )
}

function ChatFavoriteIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M7.56998 1.74992C7.75001 1.43998 8.25522 1.43994 8.43521 1.74992L10.5251 5.36516L14.61 6.23479C14.785 6.26979 14.9251 6.40023 14.9801 6.57023C15.035 6.74013 14.995 6.92506 14.8752 7.05998L12.0851 10.165L12.5202 14.3149C12.5402 14.4898 12.46 14.6649 12.3151 14.7699C12.1701 14.8749 11.98 14.8952 11.82 14.8202L8.00504 13.1249L4.1901 14.8202C4.12511 14.8502 4.05501 14.8652 3.98502 14.8652C3.88003 14.8652 3.78009 14.8349 3.6901 14.7699C3.5451 14.6649 3.47002 14.4899 3.48502 14.3149L3.92008 10.165L1.13004 7.05998C1.01008 6.92503 0.970149 6.74018 1.02506 6.57023C1.08006 6.40023 1.22018 6.27479 1.39518 6.23479L5.48014 5.36516L7.56998 1.74992ZM6.23014 6.05998C6.16014 6.18497 6.04005 6.27021 5.90006 6.30021L2.44498 7.03508L4.80484 9.66008C4.89981 9.76504 4.9448 9.90489 4.92984 10.0448L4.56021 13.5551L7.78482 12.12C7.8498 12.0901 7.91993 12.0751 7.9899 12.0751H8.00016C8.0701 12.0751 8.14028 12.0901 8.20523 12.12L11.4298 13.5551L11.0602 10.0448C11.0453 9.90489 11.0902 9.76504 11.1852 9.66008L13.5451 7.03508L10.09 6.30021C9.95 6.27021 9.82992 6.18498 9.75992 6.05998L7.99478 2.99992L6.23014 6.05998Z" fill="currentColor" />
    </svg>
  )
}

function ChatInfoIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6 0C2.68182 0 0 2.68182 0 6C0 9.31818 2.68182 12 6 12C9.31818 12 12 9.31818 12 6C12 2.68182 9.31818 0 6 0ZM6 1.81818C6.5 1.81818 6.90909 2.22727 6.90909 2.72727C6.90909 3.22727 6.5 3.63636 6 3.63636C5.5 3.63636 5.09091 3.22727 5.09091 2.72727C5.09091 2.22727 5.5 1.81818 6 1.81818ZM8 9.31818C8 9.40909 7.95455 9.45455 7.86364 9.45455H4.63636C4.54545 9.45455 4.5 9.40909 4.5 9.31818V8.68182C4.5 8.59091 4.54545 8.54545 4.63636 8.54545H5.54545C5.63636 8.54545 5.68182 8.5 5.68182 8.40909V5.22727C5.68182 5.13636 5.63636 5.09091 5.54545 5.09091H4.90909C4.81818 5.09091 4.77273 5.04545 4.77273 4.95455V4.5C4.77273 4.40909 4.81818 4.36364 4.90909 4.36364H6.68182C6.77273 4.36364 6.81818 4.40909 6.81818 4.5V8.40909C6.81818 8.5 6.86364 8.54545 6.95455 8.54545H7.86364C7.95455 8.54545 8 8.59091 8 8.68182V9.31818Z" fill="currentColor" />
    </svg>
  )
}

function ChatDownCaratIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 9.14286 9.14286" fill="none">
      <path d="M4.30809 5.97507C4.45426 6.10483 4.69025 6.10482 4.83643 5.97507L7.46097 3.64251C7.5697 3.54588 7.59996 3.40232 7.54372 3.27902C7.48747 3.15581 7.34871 3.07243 7.19881 3.07239H1.94571C1.79582 3.07244 1.65704 3.15248 1.6008 3.27902C1.54081 3.40232 1.57482 3.54588 1.68355 3.64251L4.30809 5.97507Z" fill="currentColor" />
    </svg>
  )
}

// ─── Chat panel ────────────────────────────────────────────────────────────────

type ChatMessage = { role: 'user' | 'assistant'; content: string }

const BREEZE_LOGO_URL = 'https://www.figma.com/api/mcp/asset/6ad94988-b75a-4181-b4fa-9e007e6e57b3'

function ChatEmptyState({ font }: { font: string }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '32px 0' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <img
          src={BREEZE_LOGO_URL}
          alt="Breeze"
          style={{ width: 96, height: 67.686, display: 'block', objectFit: 'contain' }}
        />
        <p style={{ fontSize: 24, fontWeight: 300, color: '#33475b', fontFamily: font, margin: 0, lineHeight: '29px', textAlign: 'center' }}>
          Copilot
        </p>
      </div>
      <p style={{ fontSize: 14, fontWeight: 300, color: '#33475b', fontFamily: font, margin: 0, lineHeight: '24px', textAlign: 'center' }}>
        How can Breeze Copilot help you?
      </p>
    </div>
  )
}

function ChatPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputValue, setInputValue] = useState(CHAT_SCRIPT[0].userPrompt)
  const [isLoading, setIsLoading] = useState(false)
  const [turnIndex, setTurnIndex] = useState(0)
  const latestUserMsgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messages.length > 0) {
      latestUserMsgRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [messages])

  const FONT = "'Lexend Deca', sans-serif"
  const iconBtn: React.CSSProperties = {
    border: 'none', background: 'none', cursor: 'pointer', padding: 0,
    color: '#33475b', display: 'flex', alignItems: 'center', flexShrink: 0,
  }

  const handleSend = () => {
    if (!inputValue.trim() || isLoading) return

    const userText = inputValue.trim()

    setMessages((prev) => [...prev, { role: 'user', content: userText }])
    setInputValue('')
    setIsLoading(true)

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'assistant', content: '__rendered__' }])
      setIsLoading(false)
      const nextTurnIndex = turnIndex + 1
      setTurnIndex(nextTurnIndex)
      const nextScript = CHAT_SCRIPT[nextTurnIndex]
      setInputValue(nextScript ? nextScript.userPrompt : '')
    }, 1200)
  }

  const hasStarted = messages.length > 0

  return (
    <div
      className="flex flex-col flex-shrink-0"
      style={{
        background: 'white',
        border: '1px solid #d20688',
        borderRadius: 16,
        width: 400,
        paddingBottom: 24,
        paddingTop: 1,
        paddingLeft: 24,
        paddingRight: 24,
        margin: '12px 12px 12px 0',
        maxHeight: 'calc(100vh - 44px - 24px)',
        fontFamily: FONT,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingTop: 24, paddingBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button style={iconBtn}><ChatVerticalMenuIcon /></button>
          <button style={iconBtn}><ChatDescriptionIcon /></button>
          <button style={iconBtn}><ChatExpandIcon /></button>
          <button onClick={onClose} style={iconBtn}><ChatRemoveIcon /></button>
        </div>
      </div>

      {/* Empty state or conversation */}
      {!hasStarted ? (
        <ChatEmptyState font={FONT} />
      ) : (
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0 }}>
          {messages.map((msg, i) => {
            const isLastUserMsg = msg.role === 'user' && !messages.slice(i + 1).some((m) => m.role === 'user')

            if (msg.role === 'user') {
              return (
                <div key={i} ref={isLastUserMsg ? latestUserMsgRef : undefined} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ background: '#fcebf2', borderRadius: 6, padding: 16 }}>
                    <p style={{ fontSize: 14, color: 'black', lineHeight: '24px', fontWeight: 300, margin: 0, fontFamily: FONT }}>
                      {msg.content}
                    </p>
                  </div>
                </div>
              )
            }

            const responseIndex = messages.slice(0, i).filter((m) => m.role === 'assistant').length
            const scriptEntry = CHAT_SCRIPT[responseIndex]

            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p style={{ fontSize: 12, color: '#666', fontWeight: 300, lineHeight: '14px', margin: 0, fontFamily: FONT }}>
                  Reasoned for 30 seconds
                </p>
                <div style={{ fontSize: 14, color: 'black', fontWeight: 300, lineHeight: '24px', fontFamily: FONT }}>
                  {scriptEntry ? scriptEntry.renderResponse() : null}
                </div>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 6, borderRadius: 4, color: '#33475b', display: 'flex', alignItems: 'center' }}>
                    <ChatThumbsUpIcon />
                  </button>
                  <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 6, borderRadius: 4, color: '#33475b', display: 'flex', alignItems: 'center' }}>
                    <ChatThumbsDownIcon />
                  </button>
                  <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 6, borderRadius: 4, color: '#33475b', display: 'flex', alignItems: 'center' }}>
                    <ChatCopyIcon />
                  </button>
                </div>
              </div>
            )
          })}

          {isLoading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p style={{ fontSize: 12, color: '#666', fontWeight: 300, lineHeight: '14px', margin: 0, fontFamily: FONT }}>
                Reasoning...
              </p>
              <div style={{ display: 'flex', gap: 4 }}>
                {[0, 1, 2].map((dot) => (
                  <div
                    key={dot}
                    style={{
                      width: 8, height: 8, borderRadius: '50%', background: '#d20688',
                      animation: `pulse 1.2s ease-in-out ${dot * 0.2}s infinite`,
                      opacity: 0.6,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* Input + footer */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', flexShrink: 0, paddingTop: 16 }}>
        {/* Input box */}
        <div style={{ border: '1px solid #8a8a8a', borderRadius: 16, width: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Textarea */}
          <div style={{ borderBottom: '1px solid #8a8a8a', height: 84, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '12px 12px 16px 16px' }}>
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSend()
                }
              }}
              placeholder="Ask me anything."
              style={{
                flex: 1, fontSize: 16, color: '#141414', background: 'transparent',
                border: 'none', outline: 'none', resize: 'none', fontFamily: FONT,
                fontWeight: 300, lineHeight: '24px', width: '100%', overflow: 'hidden',
              }}
            />
          </div>
          {/* Bottom action row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {/* 5 Apps dropdown */}
              <button style={{ display: 'flex', alignItems: 'center', gap: 4, border: '1px solid #8a8a8a', borderRadius: 999, padding: '5px 12px', background: 'none', cursor: 'pointer', color: '#141414', fontSize: 12, fontWeight: 300, fontFamily: FONT }}>
                <div style={{ display: 'flex', alignItems: 'center', marginRight: 2 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#9c27b0', display: 'inline-block' }} />
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ea4335', display: 'inline-block', marginLeft: -3, border: '1px solid white' }} />
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4285f4', display: 'inline-block', marginLeft: -3, border: '1px solid white' }} />
                </div>
                5 Apps
                <ChatDownCaratIcon />
              </button>
              <button style={{ ...iconBtn, padding: 4 }}><ChatAttachIcon /></button>
              <button style={{ ...iconBtn, padding: 4 }}><ChatFavoriteIcon /></button>
            </div>
            {/* Send button */}
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isLoading}
              style={{
                background: inputValue.trim() && !isLoading ? '#d20688' : '#fbdbe9',
                borderRadius: 999, padding: 6,
                cursor: inputValue.trim() && !isLoading ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                border: 'none', transition: 'background 0.2s',
              }}
            >
              <ChatSendIcon />
            </button>
          </div>
        </div>

        {/* Legal */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: 0.8, color: '#33475b' }}>
          <span style={{ fontSize: 12, fontWeight: 300, fontFamily: FONT, whiteSpace: 'nowrap' }}>AI-generated content may be inaccurate.</span>
          <ChatInfoIcon />
        </div>
      </div>
    </div>
  )
}

// ─── Main page toolbar ─────────────────────────────────────────────────────────

function QuickFiltersIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0.91075 7.89687H6.07537V13.0893C6.07537 13.5924 6.48298 14 6.98612 14C7.48925 14 7.89687 13.5924 7.89687 13.0893V7.92463H13.0615C13.5646 7.92463 13.9722 7.51702 13.9722 7.01388C13.9722 6.51075 13.5646 6.10313 13.0615 6.10313H7.89687V0.91075C7.89687 0.407616 7.48925 0 6.98612 0C6.48298 0 6.07537 0.407616 6.07537 0.91075V6.07537H0.91075C0.407616 6.07537 0 6.48298 0 6.98612C0 7.48925 0.407616 7.89687 0.91075 7.89687Z" fill="currentColor" />
    </svg>
  )
}

function AdvancedFiltersIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0.874708 12.6741H3.49883V12.9641C3.49883 13.4473 3.89034 13.8388 4.37354 13.8388C4.85673 13.8388 5.24825 13.4473 5.24825 12.9641V10.6253C5.24825 10.1421 4.85673 9.75056 4.37354 9.75056C3.89034 9.75056 3.49883 10.1421 3.49883 10.6253V10.9387H0.874708C0.391514 10.9387 0 11.3302 0 11.8134C0 12.2966 0.391514 12.6881 0.874708 12.6881V12.6741ZM13.1113 10.9387H6.40829V12.6881H13.1113C13.5945 12.6881 13.986 12.2966 13.986 11.8134C13.986 11.3302 13.5945 10.9387 13.1113 10.9387ZM0.874708 8.0105H8.7424V8.35664C8.7424 8.8085 9.10912 9.17522 9.56098 9.17522H9.67324C10.1251 9.17522 10.4918 8.8085 10.4918 8.35664V5.91495C10.4918 5.46309 10.1251 5.09637 9.67324 5.09637H9.56098C9.10912 5.09637 8.7424 5.46309 8.7424 5.91495V6.26109H0.874708C0.391514 6.26109 0 6.6526 0 7.1358C0 7.61899 0.391514 8.0105 0.874708 8.0105ZM13.1113 6.26109H11.6706V8.0105H13.1253C13.6085 8.0105 14 7.61899 14 7.1358C14 6.6526 13.6085 6.26109 13.1253 6.26109H13.1113ZM0.874708 3.35163H3.49883V3.69777C3.49883 4.14963 3.86555 4.51635 4.31741 4.51635H4.42967C4.88152 4.51635 5.24825 4.14963 5.24825 3.69777V1.25608C5.24825 0.803755 4.88152 0.4375 4.42967 0.4375H4.31741C3.86555 0.4375 3.49883 0.803755 3.49883 1.25608V1.58351H0.874708C0.391514 1.58351 0 1.97502 0 2.45821C0 2.94141 0.391514 3.33292 0.874708 3.33292V3.35163ZM6.40829 1.58351V3.35163H13.1113C13.5945 3.35163 13.986 2.96012 13.986 2.47693C13.986 1.99373 13.5945 1.60222 13.1113 1.60222L6.40829 1.58351Z" fill="currentColor" />
    </svg>
  )
}

function ToolbarRefreshIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.75997 8.71987C2.06854 8.66274 2.36578 8.86876 2.42292 9.18304C2.90871 11.9087 5.27433 13.8856 8.04569 13.8856H8.14279C11.0674 13.8856 12.7046 12.1067 13.4291 11.0285H10.4118C10.0975 11.0285 9.84033 10.7713 9.84033 10.457C9.84039 10.1428 10.0975 9.88561 10.4118 9.88561H14.3922C14.4677 9.88297 14.5444 9.89543 14.6182 9.92523C14.831 10.0086 14.9831 10.2157 14.9832 10.457V14.457C14.9832 14.7712 14.7259 15.0283 14.4118 15.0285C14.0975 15.0285 13.8403 14.7713 13.8403 14.457V12.3711C12.8114 13.5934 10.9955 15.0284 8.13721 15.0285H8.04569C4.71998 15.0285 1.88022 12.6571 1.29736 9.38282C1.24022 9.07425 1.44569 8.77702 1.75997 8.71987Z" fill="currentColor" />
      <path d="M8.23431 1.28572C11.5599 1.28578 14.3997 3.65717 14.9826 6.93137C15.0398 7.2399 14.8342 7.53712 14.52 7.59432C14.4857 7.60003 14.4511 7.60548 14.4168 7.60548L14.4112 7.5999C14.1371 7.59984 13.8973 7.4058 13.8515 7.1317C13.3658 4.40607 11 2.4287 8.22873 2.42858H8.13107C5.20656 2.42868 3.5692 4.20755 2.8448 5.28572H5.85707C6.17136 5.28572 6.4285 5.54286 6.4285 5.85715C6.4285 6.17144 6.17136 6.42858 5.85707 6.42858H1.88721C1.85848 6.42985 1.82962 6.42903 1.80071 6.42579C1.78732 6.42446 1.7742 6.42189 1.76109 6.41965C1.75665 6.41882 1.75213 6.41836 1.7477 6.41742C1.48531 6.36598 1.28564 6.13402 1.28564 5.85715V1.85715C1.28564 1.54286 1.54279 1.28572 1.85707 1.28572C2.17136 1.28572 2.4285 1.54286 2.4285 1.85715V3.94811C3.45661 2.72464 5.2746 1.28572 8.13721 1.28572H8.23431Z" fill="currentColor" />
    </svg>
  )
}

function ToolbarSuccessIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14.0113 3.18289C14.2285 2.9486 14.5885 2.94244 14.8171 3.15387H14.8227C15.057 3.36529 15.0683 3.7311 14.8512 3.95967L6.27973 13.1025C6.1655 13.2225 6.01137 13.2855 5.86287 13.2856C5.71438 13.2856 5.57144 13.234 5.45718 13.1198L1.45718 9.11983C1.23432 8.89697 1.23432 8.53688 1.45718 8.31403C1.68001 8.09135 2.03961 8.09133 2.26243 8.31403L5.84557 11.8972L14.0113 3.18289Z" fill="currentColor" />
    </svg>
  )
}

// ─── Root component ────────────────────────────────────────────────────────────
export default function RevenuesDashboard() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ fontFamily: "'Lexend Deca', sans-serif", background: '#f0f0f0' }}
    >
      <TopNav />

      <div className="flex flex-1 min-h-0">
        {/* GlobalShell: side nav */}
        <div className="relative flex-shrink-0" style={{ background: SHELL_BG }}>
          <SideNav />
          {/* Notch triangle at top-right of sidebar */}
          <div className="absolute" style={{ left: 63, top: -1, width: 9, height: 9 }}>
            <img alt="" className="absolute block w-full h-full" src={ASSETS.notch} />
          </div>
        </div>

        {/* Main content area */}
        <div className="flex flex-1 flex-col min-w-0" style={{ background: '#f0f0f0' }}>
          {/* Dashboard header */}
          <div
            className="flex items-center flex-shrink-0"
            style={{
              background: 'white',
              borderBottom: '1px solid #cbd6e2',
              padding: '20px 48px',
            }}
          >
            <h1 style={{ flex: 1, fontSize: 20, fontWeight: 600, color: '#33475b', fontFamily: "'Lexend Deca', sans-serif" }}>
              Revenue Dashboard
            </h1>
            <div className="flex items-center gap-2">
              <HeaderButton label="Actions" variant="secondary" />
              <HeaderButton label="Share"   variant="secondary" />
              <HeaderButton label="Add Content" variant="primary" />
            </div>
          </div>

          <div className="flex flex-1 min-h-0">
            {/* Content + toolbar */}
            <div className="flex-1 flex flex-col min-w-0 overflow-auto">
              {/* Toolbar */}
              <div
                className="flex items-center justify-between flex-shrink-0"
                style={{ padding: '20px 32px 0', background: 'transparent' }}
              >
                {/* Left: filter buttons */}
                <div className="flex items-center flex-wrap gap-3">
                  <button
                    className="flex items-center flex-shrink-0 cursor-pointer"
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: '4px 0',
                      color: '#006162',
                      fontSize: 14,
                      fontWeight: 600,
                      fontFamily: "'Lexend Deca', sans-serif",
                      gap: 8,
                    }}
                  >
                    <QuickFiltersIcon size={14} />
                    Quick filters
                  </button>
                  <button
                    className="flex items-center flex-shrink-0 cursor-pointer"
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: '4px 0',
                      color: '#006162',
                      fontSize: 14,
                      fontWeight: 600,
                      fontFamily: "'Lexend Deca', sans-serif",
                      gap: 8,
                    }}
                  >
                    <AdvancedFiltersIcon size={14} />
                    Advanced filters
                  </button>
                </div>

                {/* Right: actions */}
                <div className="flex items-center gap-3">
                  <button
                    className="flex items-center flex-shrink-0 cursor-pointer"
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#33475b',
                      fontSize: 14,
                      fontWeight: 300,
                      fontFamily: "'Lexend Deca', sans-serif",
                      gap: 4,
                      padding: 0,
                    }}
                  >
                    Refresh
                    <ToolbarRefreshIcon />
                  </button>
                  <div className="flex items-center" style={{ gap: 4, color: '#33475b' }}>
                    <ToolbarSuccessIcon />
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#33475b', fontFamily: "'Lexend Deca', sans-serif" }}>
                      Autosaved
                    </span>
                  </div>
                  <div className="flex items-center" style={{ gap: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 300, color: '#33475b', fontFamily: "'Lexend Deca', sans-serif" }}>
                      Assigned:
                    </span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: '#006162', fontFamily: "'Lexend Deca', sans-serif", cursor: 'pointer' }}>
                      Everyone can edit
                    </span>
                  </div>
                </div>
              </div>

              {/* Chart area */}
              <div style={{ padding: '16px 32px 20px', overflow: 'auto' }}>
                <RevenueChart chatOpen={chatOpen} onToggleChat={() => setChatOpen((o) => !o)} />

                {/* Placeholder graph sections */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12, marginTop: 16 }}>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} style={{ background: '#e6e6e6', borderRadius: 8, height: 180 }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Chat panel */}
            {chatOpen && <ChatPanel onClose={() => setChatOpen(false)} />}

          </div>
        </div>
      </div>
    </div>
  )
}
