import { useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bell,
  Bookmark,
  Bus,
  ChevronRight,
  CircleUserRound,
  Clock3,
  MapPin,
  Menu,
  Search,
  Send,
  ShieldCheck,
  TicketCheck,
  TrainFront,
  Users,
  X,
} from 'lucide-react'
import './App.css'

const stations = [
  { name: 'Numaish', area: 'M.A Jinnah Road', crowd: 'Moderate', color: 'amber', reports: 7, minutes: 6 },
  { name: 'Saddar', area: 'Saddar', crowd: 'Low', color: 'green', reports: 4, minutes: 12 },
  { name: 'Bait-ul-Mukarram', area: 'Ranchore Line', crowd: 'High', color: 'red', reports: 11, minutes: 3 },
  { name: 'Municipal Park', area: 'Gulshan-e-Iqbal', crowd: 'Low', color: 'green', reports: 3, minutes: 18 },
]

const navItems = [
  { label: 'Home', icon: Bus, view: 'home' },
  { label: 'Routes', icon: MapPin, view: 'routes' },
  { label: 'Stations', icon: TrainFront, view: 'stations' },
  { label: 'Alerts', icon: Bell, view: 'alerts' },
]

function Logo({ compact = false }) {
  return (
    <div className="brand">
      <div className="brand-mark"><Bus size={compact ? 19 : 22} strokeWidth={2.4} /></div>
      {!compact && <div><strong>Route</strong><span>Connect</span></div>}
    </div>
  )
}

function Header({ view, setView, openMenu }) {
  return (
    <header className="header">
      <button className="logo-button" onClick={() => setView('home')}><Logo /></button>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <button key={item.view} className={view === item.view ? 'active' : ''} onClick={() => setView(item.view)}>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="header-actions">
        <button className="icon-button" aria-label="Notifications" onClick={() => setView('alerts')}><Bell size={19} /><i /></button>
        <button className="profile-button" aria-label="Profile"><CircleUserRound size={20} /></button>
        <button className="menu-button" aria-label="Open menu" onClick={openMenu}><Menu size={22} /></button>
      </div>
    </header>
  )
}

function MobileMenu({ close, setView }) {
  const go = (view) => { setView(view); close() }
  return (
    <div className="menu-overlay" onClick={close}>
      <aside className="mobile-menu" onClick={(event) => event.stopPropagation()}>
        <div className="mobile-menu-head"><Logo /><button className="icon-button" onClick={close}><X size={20} /></button></div>
        {navItems.map((item) => (
          <button key={item.view} onClick={() => go(item.view)}><item.icon size={18} />{item.label}<ChevronRight size={17} /></button>
        ))}
        <button onClick={() => go('saved')}><Bookmark size={18} />Saved stations<ChevronRight size={17} /></button>
      </aside>
    </div>
  )
}

function SearchCard({ setView, setSelectedStation }) {
  const [active, setActive] = useState('station')
  return (
    <div className="search-card">
      <div className="search-tabs">
        <button className={active === 'station' ? 'active' : ''} onClick={() => setActive('station')}><MapPin size={16} />Station</button>
        <button className={active === 'route' ? 'active' : ''} onClick={() => setActive('route')}><Bus size={16} />Plan a journey</button>
      </div>
      {active === 'station' ? (
        <div className="station-search">
          <Search size={20} />
          <input aria-label="Search stations" placeholder="Search for a station..." />
          <button onClick={() => setView('stations')}>Search</button>
        </div>
      ) : (
        <div className="journey-search">
          <label><span>FROM</span><input placeholder="Starting station or area" /></label>
          <div className="journey-line"><i /><i /></div>
          <label><span>TO</span><input placeholder="Destination station or area" /></label>
          <button aria-label="Plan journey" onClick={() => setView('routes')}><ArrowRight size={20} /></button>
        </div>
      )}
    </div>
  )
}

function StatusChip({ type, children }) {
  return <span className={`status-chip ${type}`}><ShieldCheck size={13} />{children}</span>
}

function Home({ setView, setSelectedStation, saved, toggleSaved }) {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">KARACHI PUBLIC TRANSPORT</span>
          <h1>Know before<br />you <em>travel.</em></h1>
          <p>Routes, station information and recent passenger updates — in one clear place.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="route-line"><i /><i /><i /><i /></div>
          <div className="bus-card">
            <div className="bus-icon"><Bus size={34} /></div>
            <div><span>Numaish</span><strong>Green Line</strong></div>
            <div className="live-dot">MODERATE</div>
          </div>
        </div>
      </section>
      <div className="content-shell">
        <SearchCard setView={setView} />
        <section className="section-block">
          <div className="section-heading">
            <div><span className="section-kicker">NEAR YOU</span><h2>Popular stations</h2></div>
            <button className="text-button" onClick={() => setView('stations')}>View all <ArrowRight size={16} /></button>
          </div>
          <div className="station-grid">
            {stations.slice(0, 3).map((station) => (
              <article className="station-card" key={station.name}>
                <button className={`save-button ${saved.includes(station.name) ? 'saved' : ''}`} aria-label="Save station" onClick={() => toggleSaved(station.name)}>
                  <Bookmark size={16} fill={saved.includes(station.name) ? 'currentColor' : 'none'} />
                </button>
                <button className="station-card-main" onClick={() => { setSelectedStation(station); setView('station') }}>
                  <div className="station-name"><div className="station-symbol"><TrainFront size={19} /></div><div><h3>{station.name}</h3><p>{station.area}</p></div></div>
                  <div className="station-info">
                    <div><span>Crowding</span><strong className={station.color}><i />{station.crowd}</strong></div>
                    <div><span>Updated</span><strong>{station.minutes} min ago</strong></div>
                  </div>
                  <StatusChip type="community">Community reports</StatusChip>
                </button>
              </article>
            ))}
          </div>
        </section>
        <section className="alert-preview" onClick={() => setView('alerts')}>
          <div className="alert-icon"><AlertCircle size={20} /></div>
          <div><span>SERVICE UPDATE</span><h3>Green Line service advisory</h3><p>Allow extra travel time during evening peak hours.</p></div>
          <ChevronRight size={20} />
        </section>
      </div>
    </main>
  )
}

function Stations({ setView, setSelectedStation, saved, toggleSaved }) {
  const [query, setQuery] = useState('')
  const filtered = stations.filter((station) => `${station.name} ${station.area}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <Page title="Stations" subtitle="Find details and recent updates for your station">
      <div className="page-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search stations" /></div>
      <div className="station-list">
        {filtered.map((station) => (
          <button className="station-row" key={station.name} onClick={() => { setSelectedStation(station); setView('station') }}>
            <div className="station-row-symbol"><TrainFront size={21} /></div>
            <div className="station-row-name"><h3>{station.name}</h3><p>{station.area} · Green Line</p></div>
            <div className="station-row-status"><span className={station.color}><i />{station.crowd}</span><small>{station.minutes} min ago</small></div>
            <ChevronRight size={18} />
          </button>
        ))}
      </div>
    </Page>
  )
}

function StationDetail({ station, setView, saved, toggleSaved }) {
  return (
    <Page back={() => setView('stations')} title={station.name} subtitle={`${station.area} · Green Line`}>
      <div className="detail-layout">
        <div className="detail-main">
          <section className="detail-card crowd-card">
            <div className="card-head"><div><span>RECENT CROWD LEVEL</span><h2><i className={station.color} />{station.crowd}</h2></div><button className={`save-button large ${saved.includes(station.name) ? 'saved' : ''}`} onClick={() => toggleSaved(station.name)}><Bookmark size={18} fill={saved.includes(station.name) ? 'currentColor' : 'none'} /></button></div>
            <div className="crowd-scale"><div className="scale-track"><span className={station.color} /></div><div><small>Low</small><small>Moderate</small><small>High</small></div></div>
            <div className="detail-meta"><span><Users size={15} />{station.reports} recent reports</span><span><Clock3 size={15} />Updated {station.minutes} min ago</span></div>
            <StatusChip type="community">Community reported · Not an official count</StatusChip>
            <button className="primary-button" onClick={() => setView('report')}><Send size={17} />Report crowd level</button>
          </section>
          <section className="detail-card">
            <div className="card-title"><h2>Station facilities</h2><StatusChip type="verified">Staff checked</StatusChip></div>
            <div className="facility-grid">
              <div><span className="facility-icon good">↑</span><div><strong>Elevator</strong><p>Working</p></div></div>
              <div><span className="facility-icon good">≋</span><div><strong>Escalator</strong><p>Working</p></div></div>
              <div><span className="facility-icon caution">♿</span><div><strong>Accessible entrance</strong><p>Ramp available</p></div></div>
            </div>
            <p className="verified-note">Last checked 2 days ago · Verification date shown</p>
          </section>
        </div>
        <aside className="detail-side">
          <div className="side-card">
            <span className="side-kicker">INFORMATION TRUST</span>
            <h3>How we label updates</h3>
            <div className="trust-item"><ShieldCheck size={18} /><div><strong>Official</strong><p>Confirmed by an authorized source</p></div></div>
            <div className="trust-item"><TicketCheck size={18} /><div><strong>Staff verified</strong><p>Checked by approved field staff</p></div></div>
            <div className="trust-item"><Users size={18} /><div><strong>Community reported</strong><p>Passenger observation, not an official count</p></div></div>
          </div>
        </aside>
      </div>
    </Page>
  )
}

function Routes({ setView }) {
  return (
    <Page title="Plan your journey" subtitle="Choose your starting point and destination">
      <div className="route-planner">
        <div className="route-fields">
          <label><span>FROM</span><div><MapPin size={17} /><input placeholder="Starting area or station" defaultValue="Saddar" /></div></label>
          <div className="route-switch">⇅</div>
          <label><span>TO</span><div><MapPin size={17} /><input placeholder="Destination area or station" defaultValue="Numaish" /></div></label>
        </div>
        <button className="primary-button">Find routes <ArrowRight size={17} /></button>
      </div>
      <section className="route-results">
        <div className="results-head"><h2>Suggested information</h2><span>Illustrative routes</span></div>
        <article className="route-result">
          <div className="route-badge"><Bus size={21} /><strong>Green Line</strong></div>
          <div className="route-journey">
            <div><span>Saddar</span><i /><span>Numaish</span></div>
            <p>Direct service · 3 station stops</p>
          </div>
          <button onClick={() => setView('station')}>View route <ChevronRight size={16} /></button>
        </article>
      </section>
    </Page>
  )
}

function Alerts({ setView }) {
  return (
    <Page title="Service alerts" subtitle="Recent announcements and passenger updates">
      <div className="alert-list">
        <article className="full-alert active-alert"><div className="alert-icon"><AlertCircle size={20} /></div><div><div className="alert-meta"><StatusChip type="verified">Staff verified</StatusChip><span>Today · 8:20 PM</span></div><h3>Evening peak crowding</h3><p>Allow extra travel time at Numaish and Bait-ul-Mukarram stations.</p></div></article>
        <article className="full-alert"><div className="alert-icon neutral"><Bell size={20} /></div><div><div className="alert-meta"><StatusChip type="community">Community reported</StatusChip><span>Yesterday · 6:42 PM</span></div><h3>Escalator maintenance reported</h3><p>A passenger reported an escalator issue at Bait-ul-Mukarram. Re-verification pending.</p></div></article>
        <button className="alert-feedback" onClick={() => setView('feedback')}><Send size={17} />Report a service issue</button>
      </div>
    </Page>
  )
}

function Report({ setView, station }) {
  const [level, setLevel] = useState('')
  const [submitted, setSubmitted] = useState(false)
  if (submitted) return (
    <Page title="Report submitted" subtitle="Thank you for contributing local transport information">
      <div className="success-card"><div className="success-icon"><ShieldCheck size={32} /></div><h2>Observation received</h2><p>Your report will be time-stamped and checked against other recent observations.</p><button className="primary-button" onClick={() => setView('station')}>Back to station <ArrowRight size={17} /></button></div>
    </Page>
  )
  return (
    <Page back={() => setView('station')} title="Report crowd level" subtitle={`At ${station.name}`}>
      <div className="report-card">
        <span className="section-kicker">HOW CROWDED IS IT?</span>
        <div className="level-options">
          {['Low', 'Moderate', 'High'].map((item) => (
            <button key={item} className={level === item ? 'selected' : ''} onClick={() => setLevel(item)}><i className={item.toLowerCase()} /><strong>{item}</strong><span>{item === 'Low' ? 'Easy to find space' : item === 'Moderate' ? 'Some crowding' : 'Very crowded'}</span></button>
          ))}
        </div>
        <label className="comment-label">Optional comment<textarea placeholder="Add a short observation..." /></label>
        <div className="report-disclaimer"><ShieldCheck size={17} /><p>Your report is timestamped and expires quickly. It is not an official passenger count.</p></div>
        <button className="primary-button" disabled={!level} onClick={() => setSubmitted(true)}>Submit report <Send size={17} /></button>
      </div>
    </Page>
  )
}

function Saved({ setView, setSelectedStation, saved, toggleSaved }) {
  const items = stations.filter((station) => saved.includes(station.name))
  return (
    <Page title="Saved stations" subtitle="Your frequently used locations">
      {items.length ? <div className="station-list">{items.map((station) => (
        <button className="station-row" key={station.name} onClick={() => { setSelectedStation(station); setView('station') }}>
          <div className="station-row-symbol"><TrainFront size={21} /></div><div className="station-row-name"><h3>{station.name}</h3><p>{station.area} · Green Line</p></div>
          <span className={`saved-status ${station.color}`}>{station.crowd}</span><button className="inline-save" onClick={(event) => { event.stopPropagation(); toggleSaved(station.name) }}><Bookmark size={16} fill="currentColor" /></button>
        </button>
      ))}</div> : <div className="empty-state"><Bookmark size={30} /><h2>No saved stations</h2><p>Save a station to find it quickly here.</p><button className="primary-button" onClick={() => setView('stations')}>Browse stations</button></div>}
    </Page>
  )
}

function Feedback({ setView }) {
  return (
    <Page back={() => setView('home')} title="Send feedback" subtitle="Help improve RouteConnect">
      <div className="feedback-card">
        <label>What is this about?<select><option>Incorrect station information</option><option>Service disruption</option><option>Facility status</option><option>General suggestion</option></select></label>
        <label>Station or route (optional)<input placeholder="Example: Numaish" /></label>
        <label>Details<textarea placeholder="Tell us what you noticed..." /></label>
        <button className="primary-button" onClick={() => setView('home')}>Submit feedback <Send size={17} /></button>
      </div>
    </Page>
  )
}

function Page({ title, subtitle, back, children }) {
  return (
    <main className="page-main">
      <div className="content-shell page-shell">
        {back && <button className="back-button" onClick={back}><ArrowLeft size={17} />Back</button>}
        <div className="page-heading"><h1>{title}</h1><p>{subtitle}</p></div>
        {children}
      </div>
    </main>
  )
}

function BottomNav({ view, setView }) {
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      {navItems.map((item) => (
        <button key={item.view} className={view === item.view ? 'active' : ''} onClick={() => setView(item.view)}><item.icon size={20} /><span>{item.label}</span></button>
      ))}
    </nav>
  )
}

function App() {
  const [view, setView] = useState('home')
  const [selectedStation, setSelectedStation] = useState(stations[0])
  const [saved, setSaved] = useState(['Numaish'])
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleSaved = (name) => setSaved((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name])
  const navigate = (nextView) => { setView(nextView); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <div className="app">
      <Header view={view} setView={navigate} openMenu={() => setMenuOpen(true)} />
      {menuOpen && <MobileMenu close={() => setMenuOpen(false)} setView={navigate} />}
      {view === 'home' && <Home setView={navigate} setSelectedStation={setSelectedStation} saved={saved} toggleSaved={toggleSaved} />}
      {view === 'stations' && <Stations setView={navigate} setSelectedStation={setSelectedStation} saved={saved} toggleSaved={toggleSaved} />}
      {view === 'station' && <StationDetail station={selectedStation} setView={navigate} saved={saved} toggleSaved={toggleSaved} />}
      {view === 'routes' && <Routes setView={navigate} />}
      {view === 'alerts' && <Alerts setView={navigate} />}
      {view === 'report' && <Report setView={navigate} station={selectedStation} />}
      {view === 'saved' && <Saved setView={navigate} setSelectedStation={setSelectedStation} saved={saved} toggleSaved={toggleSaved} />}
      {view === 'feedback' && <Feedback setView={navigate} />}
      <BottomNav view={view} setView={navigate} />
      <footer className="footer"><div className="footer-brand"><Logo compact /><span>RouteConnect</span></div><p>Passenger information prototype · Demonstration data only</p><button onClick={() => navigate('feedback')}>Send feedback</button></footer>
    </div>
  )
}

export default App
