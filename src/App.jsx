import { useMemo, useState } from 'react'
import './App.css'

const navigation = [
  { name: 'Overview', icon: 'overview' },
  { name: 'Threats', icon: 'threats', count: '12' },
  { name: 'Assets', icon: 'assets' },
  { name: 'Reports', icon: 'reports' },
]

const events = [
  { name: 'Unusual sign-in attempt', detail: 'Authentication · alex.morgan', time: '2 min ago', severity: 'High', color: 'red' },
  { name: 'New device connected', detail: 'Endpoint · Design workstation', time: '18 min ago', severity: 'Medium', color: 'amber' },
  { name: 'Firewall policy updated', detail: 'Network · North America', time: '46 min ago', severity: 'Low', color: 'blue' },
  { name: 'Multi-factor authentication enabled', detail: 'Identity · j.chen@company.com', time: '1 hr ago', severity: 'Low', color: 'blue' },
  { name: 'Malware signature blocked', detail: 'Endpoint · Finance laptop', time: '2 hrs ago', severity: 'High', color: 'red' },
]

const assets = [
  { name: 'Design workstation', owner: 'Alex Morgan', type: 'Windows device', status: 'Protected', color: 'green' },
  { name: 'Finance laptop', owner: 'Jamie Chen', type: 'macOS device', status: 'Protected', color: 'green' },
  { name: 'Production server', owner: 'IT Operations', type: 'Linux server', status: 'Needs review', color: 'amber' },
  { name: 'Marketing phone', owner: 'Taylor Reed', type: 'Mobile device', status: 'Protected', color: 'green' },
]

const trendValues = {
  '7 days': [24, 37, 30, 52, 43, 62, 49, 73, 56, 68, 45, 59],
  '30 days': [42, 30, 48, 37, 58, 42, 65, 50, 39, 61, 47, 72],
}

function Icon({ name, size = 18 }) {
  const paths = {
    overview: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    threats: <><path d="M12 3 21 19H3L12 3Z" /><path d="M12 9v4m0 3h.01" /></>,
    assets: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4" /></>,
    reports: <><path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v6h6M9 14h6m-6 4h6" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5m-5 5V3" /></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [period, setPeriod] = useState('7 days')
  const [query, setQuery] = useState('')

  const filteredEvents = useMemo(
    () => events.filter((event) => `${event.name} ${event.detail} ${event.severity}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  )

  function exportReport() {
    const rows = [
      ['Event', 'Details', 'Time', 'Severity'],
      ...events.map((event) => [event.name, event.detail, event.time, event.severity]),
    ]
    const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'cybershield-security-report.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const pageCopy = {
    Overview: ['Security overview', 'Here’s what’s happening across your workspace.'],
    Threats: ['Threat monitor', 'Review and prioritize recent security events.'],
    Assets: ['Your assets', 'A snapshot of the devices connected to your workspace.'],
    Reports: ['Security reports', 'Export a snapshot of recent activity for your team.'],
  }
  const [title, subtitle] = pageCopy[activePage]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" onClick={() => setActivePage('Overview')}>
          <span className="brand-mark"><Icon name="shield" size={21} /></span>
          <span>cyber<span className="brand-light">shield</span></span>
        </a>

        <div className="workspace-switcher">
          <span className="workspace-avatar">N</span>
          <span className="workspace-copy"><strong>Northstar Studio</strong><small>Free workspace</small></span>
          <span className="workspace-chevron"><Icon name="chevron" size={15} /></span>
        </div>

        <p className="nav-label">WORKSPACE</p>
        <nav className="navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              className={`nav-item ${activePage === item.name ? 'active' : ''}`}
              key={item.name}
              onClick={() => setActivePage(item.name)}
              type="button"
            >
              <Icon name={item.icon} />
              <span>{item.name}</span>
              {item.count && <span className="nav-count">{item.count}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="plan-card">
            <div className="plan-heading"><span className="plan-dot" /> Workspace health</div>
            <p>All systems operational</p>
            <div className="plan-meter"><span /></div>
            <small>Security score <strong>92 / 100</strong></small>
          </div>
          <button className="profile" type="button" aria-label="Account: Alex Morgan">
            <span className="profile-avatar">AM</span>
            <span className="profile-copy"><strong>Alex Morgan</strong><small>Admin</small></span>
            <span className="profile-menu">···</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14} /><strong>{activePage}</strong></div>
          <div className="topbar-actions">
            <label className="search-box">
              <Icon name="search" size={17} />
              <input aria-label="Search events" onChange={(event) => setQuery(event.target.value)} placeholder="Search events..." value={query} />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button notification-button" type="button" aria-label="Notifications">
              <Icon name="bell" size={19} /><span />
            </button>
            <span className="top-avatar">AM</span>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow"><span className="live-dot" /> LIVE SECURITY OVERVIEW <span className="demo-label">SAMPLE DATA</span></div>
              <h1>{title}</h1>
              <p>{subtitle}</p>
            </div>
            <div className="heading-actions">
              <label className="period-select">
                <Icon name="clock" size={16} />
                <select aria-label="Chart time period" onChange={(event) => setPeriod(event.target.value)} value={period}>
                  <option>7 days</option>
                  <option>30 days</option>
                </select>
              </label>
              <button className="primary-button" onClick={exportReport} type="button"><Icon name="download" size={16} /> Export report</button>
            </div>
          </div>

          {activePage === 'Reports' ? (
            <section className="report-card">
              <span className="large-icon"><Icon name="reports" size={25} /></span>
              <h2>Share a security snapshot</h2>
              <p>Download a CSV of the sample security events shown in this dashboard.</p>
              <button className="primary-button" onClick={exportReport} type="button"><Icon name="download" size={16} /> Download CSV report</button>
            </section>
          ) : activePage === 'Assets' ? (
            <AssetsTable />
          ) : (
            <>
              <section className="metrics-grid" aria-label="Security metrics">
                <article className="metric-card posture-card">
                  <div className="metric-topline"><span>Security posture</span><span className="metric-icon purple"><Icon name="shield" size={17} /></span></div>
                  <div className="posture-content">
                    <div className="score-ring"><div><strong>92</strong><small>/ 100</small></div></div>
                    <div className="posture-copy"><strong>Excellent</strong><span>Your workspace is well protected.</span><a href="#recommendations">View recommendations <Icon name="arrow" size={13} /></a></div>
                  </div>
                </article>
                <MetricCard label="Open alerts" value="12" change="3 need attention" icon="threats" tone="orange" changeTone="warn" />
                <MetricCard label="Devices protected" value="128" suffix="/ 132" change="97% coverage" icon="assets" tone="blue" changeTone="good" />
                <MetricCard label="Integrations" value="8" change="All connected" icon="reports" tone="green" changeTone="good" />
              </section>

              {activePage === 'Overview' && (
                <section className="middle-grid">
                  <article className="panel trend-panel">
                    <div className="panel-heading">
                      <div><h2>Threat activity</h2><p>Events monitored over time</p></div>
                      <button className="subtle-select" onClick={() => setPeriod(period === '7 days' ? '30 days' : '7 days')} type="button">{period} <span>⌄</span></button>
                    </div>
                    <div className="chart-legend"><span><i className="legend-dot purple-dot" /> Events detected</span><span className="chart-total">248 <small>total events</small></span></div>
                    <div className="chart-wrap">
                      <div className="y-labels"><span>80</span><span>60</span><span>40</span><span>20</span><span>0</span></div>
                      <div className="bar-chart" role="img" aria-label={`Threat activity chart for the last ${period}`}>
                        {[20, 40, 60, 80].map((line) => <div className="grid-line" key={line} style={{ bottom: `${line}%` }} />)}
                        {trendValues[period].map((value, index) => <div className="bar-column" key={`${period}-${index}`}><span className={index === 9 ? 'bar active-bar' : 'bar'} style={{ height: `${value}%` }} /></div>)}
                      </div>
                    </div>
                    <div className="x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                  </article>

                  <article className="panel recommendations-panel" id="recommendations">
                    <div className="panel-heading"><div><h2>Recommended actions</h2><p>Small steps, stronger security</p></div><span className="recommendation-count">2</span></div>
                    <div className="recommendation-item">
                      <span className="recommendation-icon amber-bg"><Icon name="assets" size={17} /></span>
                      <div><strong>Review unprotected devices</strong><p>4 devices need your attention</p></div>
                      <Icon name="chevron" size={16} />
                    </div>
                    <div className="recommendation-item">
                      <span className="recommendation-icon violet-bg"><Icon name="shield" size={17} /></span>
                      <div><strong>Enable MFA for your team</strong><p>2 members haven't enabled MFA</p></div>
                      <Icon name="chevron" size={16} />
                    </div>
                    <button className="text-button" type="button" onClick={() => setActivePage('Assets')}>View all recommendations <Icon name="arrow" size={13} /></button>
                  </article>
                </section>
              )}

              <EventsTable events={filteredEvents} query={query} onViewAll={() => setActivePage('Threats')} />
            </>
          )}

          <footer className="page-footer"><span>CyberShield dashboard <b>·</b> Demo interface with sample data</span><span>Last updated just now <span className="footer-status" /></span></footer>
        </div>
      </main>
    </div>
  )
}

function MetricCard({ label, value, suffix, change, icon, tone, changeTone }) {
  return (
    <article className="metric-card">
      <div className="metric-topline"><span>{label}</span><span className={`metric-icon ${tone}`}><Icon name={icon} size={17} /></span></div>
      <div className="metric-value">{value}<small>{suffix}</small></div>
      <div className={`metric-change ${changeTone}`}><span className="change-indicator">{changeTone === 'warn' ? '!' : '↗'}</span>{change}</div>
    </article>
  )
}

function EventsTable({ events: visibleEvents, query, onViewAll }) {
  return (
    <section className="panel events-panel">
      <div className="panel-heading">
        <div><h2>Recent security events</h2><p>Keep track of important activity in your workspace</p></div>
        <button className="text-button" onClick={onViewAll} type="button">View all events <Icon name="arrow" size={13} /></button>
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>EVENT</th><th>TIME</th><th>SEVERITY</th><th aria-label="Details" /></tr></thead>
          <tbody>
            {visibleEvents.length ? visibleEvents.map((event) => (
              <tr key={event.name}>
                <td><span className={`event-mark ${event.color}`}><Icon name={event.color === 'red' ? 'threats' : event.color === 'amber' ? 'assets' : 'shield'} size={15} /></span><span className="event-copy"><strong>{event.name}</strong><small>{event.detail}</small></span></td>
                <td className="event-time">{event.time}</td>
                <td><span className={`severity ${event.color}`}>{event.severity}</span></td>
                <td><button className="row-action" type="button" aria-label={`Open ${event.name}`}><Icon name="chevron" size={15} /></button></td>
              </tr>
            )) : <tr><td className="empty-row" colSpan="4">No events match “{query}”.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function AssetsTable() {
  return (
    <section className="panel assets-panel">
      <div className="panel-heading"><div><h2>Connected devices</h2><p>Example assets in your workspace</p></div><span className="asset-total">4 sample devices</span></div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>DEVICE</th><th>OWNER</th><th>TYPE</th><th>STATUS</th></tr></thead>
          <tbody>{assets.map((asset) => (
            <tr key={asset.name}>
              <td><span className="asset-device-icon"><Icon name="assets" size={16} /></span><strong>{asset.name}</strong></td>
              <td className="event-time">{asset.owner}</td>
              <td className="event-time">{asset.type}</td>
              <td><span className={`severity ${asset.color}`}>{asset.status}</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  )
}

export default App
