import {
  AlertTriangle, BarChart3, BookOpen, Building, Building2, CalendarClock, CalendarDays, CheckCircle2, Clock,
  Compass, FileSpreadsheet, FileText, FolderOpen, GraduationCap, Home, Landmark, Monitor, PartyPopper,
  Presentation, ScanSearch, School, Search, Settings, Tag, Upload, Users, type LucideIcon
} from 'lucide-react';

// One place for the app's icons: a short name maps to a line icon.
const ICONS = {
  lens: ScanSearch,
  home: Home,
  search: Search,
  clock: Clock,
  calendar: CalendarDays,
  meeting: CalendarClock,
  departments: Landmark,
  compass: Compass,
  students: GraduationCap,
  classes: BookOpen,
  room: School,
  building: Building2,
  instructor: Presentation,
  report: FileText,
  pdf: FileText,
  excel: FileSpreadsheet,
  chart: BarChart3,
  space: Building,
  virtual: Monitor,
  folder: FolderOpen,
  upload: Upload,
  settings: Settings,
  tag: Tag,
  users: Users,
  warning: AlertTriangle,
  check: CheckCircle2,
  party: PartyPopper
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export default function Icon({ name, size = 16, className = '' }: { name: IconName; size?: number; className?: string }) {
  const C = ICONS[name];
  return <C size={size} strokeWidth={2} className={`icon ${className}`.trim()} aria-hidden focusable={false} />;
}
