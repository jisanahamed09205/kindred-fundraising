import { StrictMode, createContext, useContext, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Outlet, NavLink, Link, useParams, ScrollRestoration, useSearchParams, useLocation } from 'react-router'
import { money, parseIds, filterCampaigns } from './lib.js'
import { Landing, About, Stories, Gallery, Involved } from './pages.jsx'
import './style.css'

const Store = createContext()
const useStore = () => useContext(Store)
const read = k => { try { return localStorage.getItem(k) } catch { return null } }
const save = (k, v) => { try { localStorage.setItem(k, v) } catch { /* storage blocked */ } }

function useSaved(key) {
  const [ids, set] = useState(() => parseIds(read(key)))
  useEffect(() => save(key, JSON.stringify(ids)), [key, ids])
  return [ids, set]
}

function Layout() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  const [donated, setDonated] = useSaved('donates')
  const [favs, setFavs] = useSaved('favourites')
  const [theme, setTheme] = useState(() => read('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  const load = () => {
    setError(false)
    fetch('/donation.json').then(r => r.ok ? r.json() : Promise.reject()).then(setData).catch(() => setError(true))
  }
  useEffect(load, [])
  useEffect(() => { document.documentElement.dataset.theme = theme; save('theme', theme) }, [theme])
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setMenu(false), [pathname])
  const toggleFav = id => setFavs(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id])

  return <Store value={{ data, donated, setDonated, favs, toggleFav }}>
    <a className="skip" href="#main">Skip to content</a>
    <header>
      <Link to="/" className="logo">kindred</Link>
      <button className="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
      <nav className={menu ? 'open' : ''}>
        {[['/campaigns', 'Campaigns'], ['/about', 'About'], ['/stories', 'Stories'], ['/gallery', 'Gallery'], ['/involved', 'Get involved'], ['/donation', 'My giving'], ['/statistics', 'Statistics']].map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}
      </nav>
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? 'Light' : 'Dark'} mode</button>
    </header>
    <main id="main">
      {error ? <Empty title="Campaigns didn’t load"><p>Check your connection.</p><button onClick={load}>Try again</button></Empty>
        : !data ? <div className="grid" role="status" aria-label="Loading">{[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="skeleton" />)}</div>
        : <Outlet />}
    </main>
    <footer><div><strong className="logo">kindred</strong><p>A portfolio demo. All campaigns are sample data and no money is collected.</p></div>
      <div><Link to="/campaigns">Campaigns</Link><Link to="/about">About</Link><Link to="/stories">Stories</Link></div>
      <div><Link to="/gallery">Gallery</Link><Link to="/involved">Volunteer and contact</Link><Link to="/donation">My giving</Link></div></footer>
    <ScrollRestoration />
  </Store>
}

function useTitle(t) { useEffect(() => { document.title = `${t} | Kindred` }, [t]) }
const Empty = ({ title, children }) => <section className="empty"><h1>{title}</h1>{children}</section>

function Card({ c }) {
  const { favs, toggleFav, donated } = useStore()
  const fav = favs.includes(c.id)
  return <article className={`card ${c.category}`}>
    <img src={c.picture} alt="" loading="lazy" />
    <div>
      <small>{c.category}</small>
      <h3><Link to={`/donations/${c.id}`}>{c.title}</Link></h3>
      <progress aria-label="Sample funding progress" value={25 + c.id * 17 % 60 + (donated.includes(c.id) ? 2 : 0)} max="100" />
      <p>{25 + c.id * 17 % 60 + (donated.includes(c.id) ? 2 : 0)}% funded (sample)</p>
      <p><b>{money(c.price)}</b>{donated.includes(c.id) && ' · Donated'}</p>
      <button className="fav" aria-pressed={fav} onClick={() => toggleFav(c.id)}>{fav ? '♥ Saved' : '♡ Save'}</button>
    </div>
  </article>
}

function Campaigns() {
  useTitle('Campaigns')
  const { data, favs } = useStore()
  const top = Math.ceil(Math.max(...data.map(c => c.price)))
  const [params] = useSearchParams()
  const [f, set] = useState({ q: '', category: params.get('category') || 'All', max: top, sort: 'featured' })
  const [onlyFavs, setOnly] = useState(false)
  const up = k => e => set({ ...f, [k]: k === 'max' ? Number(e.target.value) : e.target.value })
  const shown = filterCampaigns(data, f).filter(c => !onlyFavs || favs.includes(c.id))
  const reset = () => { set({ q: '', category: 'All', max: top, sort: 'featured' }); setOnly(false) }
  return <>
    <section className="hero">
      <h1>I grow by helping people in need</h1>
      <label>I can give up to <output>${f.max}</output>
        <input type="range" min="20" max={top} value={f.max} onChange={up('max')} />
      </label>
      <p aria-live="polite">{shown.length} of {data.length} campaigns match.</p>
    </section>
    <div className="filters">
      <input type="search" aria-label="Search by name or category" placeholder="Search by name or category" maxLength="60" value={f.q} onChange={up('q')} />
      <select aria-label="Category" value={f.category} onChange={up('category')}>{['All', ...new Set(data.map(c => c.category))].map(x => <option key={x}>{x}</option>)}</select>
      <select aria-label="Sort" value={f.sort} onChange={up('sort')}><option value="featured">Featured</option><option value="low">Lowest amount</option><option value="high">Highest amount</option></select>
      <button aria-pressed={onlyFavs} onClick={() => setOnly(!onlyFavs)}>Saved only</button>
    </div>
    {shown.length ? <div className="grid">{shown.map(c => <Card key={c.id} c={c} />)}</div>
      : <Empty title="No campaigns match"><button onClick={reset}>Clear filters</button></Empty>}
  </>
}

function Detail() {
  const { id } = useParams()
  const { data, donated, setDonated } = useStore()
  const c = data.find(x => x.id === Number(id))
  const dialog = useRef(null)
  useTitle(c?.title ?? 'Not found')
  if (!c) return <NotFound />
  const done = donated.includes(c.id)
  return <article className={`detail ${c.category}`}>
    <img src={c.picture} alt={c.title} />
    <small>{c.category}</small>
    <h1>{c.title}</h1>
    <p>{c.description}</p>
    <button className="primary" disabled={done} onClick={() => dialog.current.showModal()}>{done ? 'Donated' : `Donate ${money(c.price)}`}</button>
    <p role="status">{done && <>Thank you. <Link to="/donation">See your giving</Link></>}</p>
    <dialog ref={dialog} aria-labelledby="confirm">
      <form method="dialog">
        <h2 id="confirm">Donate {money(c.price)}?</h2>
        <p>This is a demo. You will not be charged.</p>
        <button>Cancel</button>
        <button className="primary" onClick={() => setDonated(d => d.includes(c.id) ? d : [...d, c.id])}>Donate</button>
      </form>
    </dialog>
  </article>
}

function useMine() {
  const { data, donated } = useStore()
  return donated.map(id => data.find(c => c.id === id)).filter(Boolean)
}

function Giving() {
  useTitle('My giving')
  const mine = useMine()
  const [all, setAll] = useState(false)
  if (!mine.length) return <Empty title="No donations yet"><Link to="/campaigns">Find a campaign</Link></Empty>
  return <>
    <h1>My giving: {money(mine.reduce((s, c) => s + c.price, 0))}</h1>
    <div className="grid">{(all ? mine : mine.slice(0, 4)).map(c => <Card key={c.id} c={c} />)}</div>
    {!all && mine.length > 4 && <button onClick={() => setAll(true)}>See all</button>}
  </>
}

function Stats() {
  useTitle('Statistics')
  const { data } = useStore()
  const mine = useMine()
  const pct = data.length ? mine.length / data.length * 100 : 0
  return <section className="stats">
    <h1>Your share of all campaigns</h1>
    <div className="donut" style={{ '--p': `${pct}%` }} role="img" aria-label={`You donated to ${pct.toFixed(0)}% of campaigns`}><b>{pct.toFixed(0)}%</b></div>
    <p>Yours: {mine.length} (green). Remaining: {data.length - mine.length} (red).</p>
    <h2>By category</h2>
    {[...new Set(data.map(c => c.category))].map(cat => {
      const total = data.filter(c => c.category === cat).length
      const n = mine.filter(c => c.category === cat).length
      return <label key={cat}>{cat}: {n} of {total}<progress value={n} max={total} /></label>
    })}
  </section>
}

function Page({ as: View }) {
  return <View data={useStore().data} Card={Card} />
}

function NotFound() {
  useTitle('Page not found')
  return <Empty title="404: page not found"><Link to="/campaigns">Back to campaigns</Link></Empty>
}

const router = createBrowserRouter([{
  element: <Layout />,
  errorElement: <Empty title="Something broke"><a href="/">Reload the site</a></Empty>,
  children: [
    { path: '/', element: <Page as={Landing} /> },
    { path: '/campaigns', element: <Campaigns /> },
    { path: '/about', element: <About /> },
    { path: '/stories/:slug?', element: <Page as={Stories} /> },
    { path: '/gallery', element: <Page as={Gallery} /> },
    { path: '/involved', element: <Involved /> },
    { path: '/donation', element: <Giving /> },
    { path: '/statistics', element: <Stats /> },
    { path: '/donations/:id', element: <Detail /> },
    { path: '*', element: <NotFound /> },
  ],
}])
createRoot(document.getElementById('root')).render(<StrictMode><RouterProvider router={router} /></StrictMode>)
