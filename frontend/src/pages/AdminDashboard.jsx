import { useState } from 'react'
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Flame,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreHorizontal,
  Search,
  Settings,
  Sparkles,
  Users,
  Video,
  X,
} from 'lucide-react'
import '../App.css'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Students', icon: Users },
  { label: 'Courses', icon: BookOpen },
  { label: 'Attendance', icon: ClipboardCheck },
  { label: 'Schedule', icon: CalendarDays },
]

const stats = [
  {
    label: 'Total Students',
    value: '1,284',
    change: '+12%',
    icon: Users,
    tone: 'saffron',
  },
  {
    label: 'Active Courses',
    value: '24',
    change: '+4',
    icon: BookOpen,
    tone: 'green',
  },
  {
    label: 'Today’s Classes',
    value: '18',
    change: '8 online',
    icon: Video,
    tone: 'blue',
  },
  {
    label: 'Attendance',
    value: '92.8%',
    change: '+2.4%',
    icon: ClipboardCheck,
    tone: 'purple',
  },
]

const classes = [
  {
    time: '08:00',
    period: 'AM',
    title: 'Rig Veda - Mandala I',
    meta: 'Batch A • 32 students',
    teacher: 'Sri Narayana',
    tone: 'saffron',
  },
  {
    time: '10:30',
    period: 'AM',
    title: 'Sanskrit Grammar',
    meta: 'Batch C • 28 students',
    teacher: 'Sri Venkat',
    tone: 'green',
  },
  {
    time: '02:00',
    period: 'PM',
    title: 'Yajur Veda Practice',
    meta: 'Batch B • 25 students',
    teacher: 'Sri Prasad',
    tone: 'blue',
  },
]

const activities = [
  {
    name: 'Ananya Sharma',
    action: 'completed',
    subject: 'Sanskrit Foundation',
    time: '12 min ago',
    initials: 'AS',
  },
  {
    name: 'Rohan Kumar',
    action: 'joined',
    subject: 'Rig Veda - Batch A',
    time: '38 min ago',
    initials: 'RK',
  },
  {
    name: 'Meera Iyer',
    action: 'submitted',
    subject: 'Veda Parayanam',
    time: '1 hr ago',
    initials: 'MI',
  },
]

const chartBars = [42, 58, 48, 72, 64, 88, 76, 94, 82, 98, 86, 100]

function App() {
  const [activeNav, setActiveNav] = useState('Dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')

  const filteredClasses = classes.filter((item) =>
    `${item.title} ${item.teacher}`.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar--open' : ''}`}>
        <div className="brand">
          <div className="brand__mark" aria-hidden="true">
            <span>ॐ</span>
          </div>
          <div>
            <strong>Vedic Brothers</strong>
            <small>Learning Portal</small>
          </div>
          <button
            className="icon-button sidebar__close"
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar__nav" aria-label="Main navigation">
          <p className="sidebar__label">Workspace</p>
          {navItems.map(({ label, icon: Icon }) => (
            <button
              type="button"
              key={label}
              className={activeNav === label ? 'nav-item nav-item--active' : 'nav-item'}
              onClick={() => {
                setActiveNav(label)
                setMobileOpen(false)
              }}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{label}</span>
              {label === 'Attendance' && <em>8</em>}
            </button>
          ))}

          <p className="sidebar__label sidebar__label--second">Management</p>
          <button type="button" className="nav-item">
            <GraduationCap size={19} strokeWidth={1.8} />
            <span>Teachers</span>
          </button>
          <button type="button" className="nav-item">
            <Settings size={19} strokeWidth={1.8} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="sidebar__footer">
          <div className="daily-quote">
            <Sparkles size={18} />
            <p>“Knowledge is the greatest wealth.”</p>
            <span>— Vedic Wisdom</span>
          </div>
          <button type="button" className="nav-item">
            <LogOut size={19} strokeWidth={1.8} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <main className="main">
        <header className="topbar">
          <div className="topbar__title">
            <button
              type="button"
              className="icon-button menu-button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <div>
              <span>Sunday, 15 December</span>
              <h1>Namaste, Acharya <span>🙏</span></h1>
            </div>
          </div>

          <div className="topbar__actions">
            <label className="search-box">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search classes..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <kbd>⌘ K</kbd>
            </label>
            <button type="button" className="icon-button notification-button" aria-label="Notifications">
              <Bell size={20} />
              <span />
            </button>
            <button type="button" className="profile-button">
              <span className="avatar avatar--profile">AP</span>
              <span className="profile-button__copy">
                <strong>Acharya Prasad</strong>
                <small>Administrator</small>
              </span>
              <ChevronDown size={16} />
            </button>
          </div>
        </header>

        <div className="dashboard">
          <section className="welcome-banner">
            <div className="welcome-banner__content">
              <span className="eyebrow">
                <Flame size={15} /> Today’s overview
              </span>
              <h2>Preserving ancient wisdom,<br />inspiring modern minds.</h2>
              <p>
                Your institute is thriving. Review today’s learning activity and keep every
                student connected to their path.
              </p>
              <button type="button" className="primary-button">
                View full report <ArrowUpRight size={17} />
              </button>
            </div>
            <div className="mandala" aria-hidden="true">
              <div className="mandala__ring mandala__ring--one" />
              <div className="mandala__ring mandala__ring--two" />
              <div className="mandala__core">ॐ</div>
              {Array.from({ length: 12 }).map((_, index) => (
                <i key={index} style={{ '--i': index }} />
              ))}
            </div>
          </section>

          <section className="stats-grid" aria-label="Institute statistics">
            {stats.map(({ label, value, change, icon: Icon, tone }) => (
              <article className="stat-card" key={label}>
                <div className={`stat-card__icon stat-card__icon--${tone}`}>
                  <Icon size={21} strokeWidth={1.8} />
                </div>
                <div className="stat-card__heading">
                  <span>{label}</span>
                  <button type="button" aria-label={`More options for ${label}`}>
                    <MoreHorizontal size={18} />
                  </button>
                </div>
                <strong>{value}</strong>
                <small className={tone === 'saffron' ? 'positive' : ''}>{change}</small>
                <span className="stat-card__caption">from last month</span>
              </article>
            ))}
          </section>

          <section className="content-grid">
            <article className="panel enrollment-panel">
              <div className="panel__header">
                <div>
                  <span className="section-kicker">Growth</span>
                  <h3>Student Enrollment</h3>
                </div>
                <button type="button" className="filter-button">
                  Last 12 months <ChevronDown size={15} />
                </button>
              </div>
              <div className="chart-summary">
                <strong>1,284</strong>
                <span><ArrowUpRight size={14} /> 12.5%</span>
                <small>vs. 1,141 last year</small>
              </div>
              <div className="chart" aria-label="Monthly student enrollment chart">
                <div className="chart__grid">
                  <span>1.2k</span>
                  <span>900</span>
                  <span>600</span>
                  <span>300</span>
                  <span>0</span>
                </div>
                <div className="chart__bars">
                  {chartBars.map((height, index) => (
                    <div className="chart__bar-wrap" key={index}>
                      <div
                        className={`chart__bar ${index === chartBars.length - 1 ? 'chart__bar--active' : ''}`}
                        style={{ '--height': `${height}%` }}
                      />
                      <small>{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}</small>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <article className="panel attendance-panel">
              <div className="panel__header">
                <div>
                  <span className="section-kicker">Today</span>
                  <h3>Attendance Overview</h3>
                </div>
                <button type="button" className="icon-button" aria-label="Attendance options">
                  <MoreHorizontal size={18} />
                </button>
              </div>
              <div className="attendance-ring">
                <div className="attendance-ring__inner">
                  <strong>92.8%</strong>
                  <span>Present</span>
                </div>
              </div>
              <div className="attendance-legend">
                <div><i className="dot dot--present" /><span>Present</span><strong>1,191</strong></div>
                <div><i className="dot dot--absent" /><span>Absent</span><strong>93</strong></div>
              </div>
              <button type="button" className="text-button">View attendance details <ArrowUpRight size={15} /></button>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel schedule-panel">
              <div className="panel__header">
                <div>
                  <span className="section-kicker">Your timetable</span>
                  <h3>Today’s Classes</h3>
                </div>
                <button type="button" className="text-button">View schedule <ArrowUpRight size={15} /></button>
              </div>
              <div className="class-list">
                {filteredClasses.length > 0 ? (
                  filteredClasses.map((item) => (
                    <div className="class-item" key={item.title}>
                      <div className="class-time">
                        <strong>{item.time}</strong>
                        <small>{item.period}</small>
                      </div>
                      <div className={`class-marker class-marker--${item.tone}`} />
                      <div className="class-details">
                        <strong>{item.title}</strong>
                        <span>{item.meta}</span>
                      </div>
                      <div className="teacher">
                        <span className="avatar">{item.teacher.split(' ').slice(-1)[0][0]}</span>
                        <span>{item.teacher}</span>
                      </div>
                      <button type="button" className="join-button">
                        <Video size={15} /> Join
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">No classes match your search.</div>
                )}
              </div>
            </article>

            <article className="panel activity-panel">
              <div className="panel__header">
                <div>
                  <span className="section-kicker">Live updates</span>
                  <h3>Recent Activity</h3>
                </div>
                <button type="button" className="icon-button" aria-label="Activity options">
                  <MoreHorizontal size={18} />
                </button>
              </div>
              <div className="activity-list">
                {activities.map((item) => (
                  <div className="activity-item" key={item.name}>
                    <span className="avatar">{item.initials}</span>
                    <div>
                      <p><strong>{item.name}</strong> {item.action}</p>
                      <span>{item.subject}</span>
                    </div>
                    <small>{item.time}</small>
                  </div>
                ))}
              </div>
              <div className="activity-status">
                <CheckCircle2 size={17} />
                <span>All systems are running smoothly</span>
                <Clock3 size={15} />
              </div>
            </article>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
