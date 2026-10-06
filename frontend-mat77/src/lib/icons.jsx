import {
  FlaskConical,
  Briefcase,
  Cog,
  Cpu,
  Leaf,
  Landmark,
  HardHat,
  Droplet,
  Factory,
  Home,
  Users,
  BarChart2,
  FileText,
  GraduationCap,
  Plane,
  Calendar,
  Building2,
  ThumbsUp,
  CircleDollarSign,
  Clock,
  Handshake,
  Shield,
  Truck,
  MapPin,
  Globe2,
  CheckCircle2,
  CircleOff,
  ClipboardList,
  MessagesSquare,
  HelpCircle,
  ListOrdered,
  BadgeCheck,
  BookOpen,
  UserRound,
  Scale,
  FileCheck,
} from 'lucide-react'

const icons = {
  briefcase: Briefcase,
  cpu: Cpu,
  leaf: Leaf,
  landmark: Landmark,
  shield: Shield,
  droplet: Droplet,
  factory: Factory,
  'hard-hat': HardHat,
  truck: Truck,
  home: Home,
  cog: Cog,
  users: Users,
  'bar-chart': BarChart2,
  flask: FlaskConical,
  'file-text': FileText,
  'graduation-cap': GraduationCap,
  plane: Plane,
  'map-pin': MapPin,
  calendar: Calendar,
  building: Building2,
  'thumbs-up': ThumbsUp,
  'dollar-sign': CircleDollarSign,
  clock: Clock,
  handshake: Handshake,
  users2: Users,
  globe: Globe2,
  check: CheckCircle2,
  ban: CircleOff,
  clipboard: ClipboardList,
  messages: MessagesSquare,
  help: HelpCircle,
  steps: ListOrdered,
  badge: BadgeCheck,
  book: BookOpen,
  person: UserRound,
  scale: Scale,
  'file-check': FileCheck,
}

const chromeIcons = new Set(['check', 'ban', 'clipboard', 'messages', 'help', 'steps', 'badge', 'book', 'person', 'scale', 'file-check'])
export const iconNames = Object.keys(icons)
export const serviceIconNames = iconNames.filter((name) => !chromeIcons.has(name))

export function ServiceIcon({ name, size = 22 }) {
  const Icon = icons[name] || Briefcase
  return <Icon size={size} strokeWidth={1.5} />
}

const emojiToIcon = {
  '🎓': 'graduation-cap',
  '🏛': 'landmark',
  '🏛️': 'landmark',
  '🌍': 'globe',
  '🌎': 'globe',
  '🌏': 'globe',
  '🏢': 'building',
  '🏫': 'building',
  '🤝': 'handshake',
  '📍': 'map-pin',
  '🌐': 'globe',
}

function iconFromLabel(label) {
  const key = String(label || '').toLowerCase()
  if (key.includes('student')) return 'graduation-cap'
  if (key.includes('universit') || key.includes('partner')) return 'landmark'
  if (key.includes('countr') || key.includes('reach')) return 'globe'
  if (key.includes('office')) return 'building'
  if (key.includes('family') || key.includes('people')) return 'users'
  return 'briefcase'
}

export function statIconName(item) {
  const stored = String(item?.emoji || item?.icon || (typeof item === 'string' ? item : '')).trim()
  if (icons[stored]) return stored
  if (emojiToIcon[stored]) return emojiToIcon[stored]
  return iconFromLabel(item?.label)
}

export function IconFrame({ name, size = 20, className = '' }) {
  return (
    <span
      className={`inline-flex h-11 w-11 items-center justify-center border border-[#2d7a3a]/45 bg-[#071a0e] text-[#a8d5a2] shrink-0 ${className}`}
    >
      <ServiceIcon name={name} size={size} />
    </span>
  )
}

export function ListBullet({ className = 'mt-[0.55em]' }) {
  return <span className={`h-1.5 w-1.5 shrink-0 rounded-full bg-[#6ab87a] ${className}`} aria-hidden="true" />
}

export function StatIcon({ label, emoji, name, size = 22 }) {
  const resolved = name || statIconName({ label, emoji, icon: name })
  return (
    <span className="inline-flex text-[#6ab87a]">
      <ServiceIcon name={resolved} size={size} />
    </span>
  )
}
