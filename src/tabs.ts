import type { IconName } from './components/Icon';

// Top-level sections of the app, shown as tabs once a timetable is loaded.
export type TabId = 'home' | 'search' | 'availability' | 'departments' | 'campus' | 'students';

export const TABS: { id: TabId; icon: IconName; label: string; description: string }[] = [
  { id: 'home', icon: 'home', label: 'Home', description: 'Key numbers and shortcuts' },
  { id: 'search', icon: 'search', label: 'Search', description: 'Find a class, room, instructor or student and see their week' },
  { id: 'availability', icon: 'clock', label: 'Availability', description: 'Who is free at a time, and a meeting time for chosen instructors' },
  { id: 'departments', icon: 'departments', label: 'Departments', description: 'Room use per department, room reports and the space report (PDF / Excel)' },
  { id: 'campus', icon: 'compass', label: 'Campus Plan', description: 'Consolidation figures: classrooms and labs needed, rooms, students and staff' },
  { id: 'students', icon: 'students', label: 'Students', description: 'Student status, timetables, clashes, class sizes and time on campus' }
];

/** Sub-views inside a section. */
export type SearchScope = 'classes' | 'instructors' | 'rooms' | 'students';
