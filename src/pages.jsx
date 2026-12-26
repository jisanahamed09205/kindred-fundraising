import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { money } from './lib.js'

const useTitle = t => useEffect(() => { document.title = `${t} | Kindred` }, [t])
const causes = { Health: 'Clean water and care for children', Food: 'Regular, nourishing meals', Clothing: 'Warm clothes for families', Education: 'Books, lessons and a place to learn' }
const stories = [
  { id: 'water', pic: 0, title: 'A tap within reach', text: ['Imagine a school where the youngest pupils can fill a cup without asking for help. Low taps and simple filters make that possible.', 'Water projects work best when families also learn how to look after the equipment.'] },
  { id: 'meals', pic: 1, title: 'What one school meal changes', text: ['A dependable lunch helps a child concentrate and gives parents one less worry.', 'Community kitchens can buy from nearby growers, so support reaches further.'] },
  { id: 'books', pic: 3, title: 'A shelf of shared books', text: ['A small classroom library gives children a reason to stay after lessons.', 'Older pupils can read with younger ones, at very little cost.'] },
]
const voices = [['Amina, monthly giver', 'I can see where my giving went without digging for it.'], ['Rafi, volunteer', 'I signed up for one weekend and kept coming back.'], ['Nadia, teacher', 'Small, specific campaigns are easy to explain to my students.']]

const Head = ({ title, to, link }) => <div className="head"><h2>{title}</h2>{to && <Link to={to}>{link}</Link>}</div>
const StoryList = ({ data }) => <div className="grid">{stories.map(s => <article key={s.id} className="story"><img src={data[s.pic]?.picture} alt="" loading="lazy" /><h3><Link to={`/stories/${s.id}`}>{s.title}</Link></h3></article>)}</div>
const Photos = ({ list }) => <div className="mosaic">{list.map(c => <figure key={c.id}><img src={c.picture} alt={c.title} loading="lazy" /><figcaption>{c.title}</figcaption></figure>)}</div>

function Form({ title, button, children }) {
  const [sent, setSent] = useState(false)
  return <form className="panel" onSubmit={e => { e.preventDefault(); e.target.reset(); setSent(true) }}>
    <h2>{title}</h2>
    {children}
    <label>Email<input type="email" required maxLength="100" autoComplete="email" /></label>
    <button className="primary">{button}</button>
    <p role="status">{sent && 'Form checked. This is a demo, so nothing was sent.'}</p>
  </form>
}

export function Landing({ data, Card }) {
  useTitle('Give where it matters')
  const go = useNavigate()
  const [pick, setPick] = useState(data[0].id)
  return <>
    <section className="hero full" style={{ backgroundImage: `linear-gradient(90deg,#24103aee,#24103a66),url(${data[0].picture})` }}>
      <div>
        <h1>Small gifts. Full plates, clean water, open books.</h1>
        <p>Choose a campaign, give what you can and follow your giving.</p>
        <Link className="btn primary" to="/campaigns">Explore campaigns</Link>
      </div>
      <form className="panel" onSubmit={e => { e.preventDefault(); go(`/donations/${pick}`) }}>
        <h2>Quick give</h2>
        <label>Campaign<select value={pick} onChange={e => setPick(Number(e.target.value))}>{data.map(c => <option key={c.id} value={c.id}>{c.title} ({money(c.price)})</option>)}</select></label>
        <button className="primary">Review donation</button>
      </form>
    </section>
    <ul className="numbers">
      <li><b>{data.length}</b> campaigns</li><li><b>{Object.keys(causes).length}</b> causes</li><li><b>{money(Math.min(...data.map(c => c.price)))}</b> smallest gift</li>
    </ul>
    <Head title="Pick a cause" />
    <div className="causes">{Object.entries(causes).map(([k, v]) => <Link key={k} className={k} to={`/campaigns?category=${k}`}><h3>{k}</h3><p>{v}</p></Link>)}</div>
    <Head title="Featured campaigns" to="/campaigns" link="See all campaigns" />
    <div className="grid">{data.slice(0, 3).map(c => <Card key={c.id} c={c} />)}</div>
    <section className="band">
      <h2>How giving works</h2>
      <ol><li><b>Choose</b> a campaign that fits your budget.</li><li><b>Confirm</b> your demo donation.</li><li><b>Follow</b> it in My giving and statistics.</li></ol>
    </section>
    <Head title="From the field" to="/gallery" link="Open the gallery" />
    <Photos list={data.slice(2, 7)} />
    <Head title="What supporters say (sample)" />
    <div className="grid">{voices.map(([who, q]) => <blockquote key={who} className="panel"><p>{q}</p><cite>{who}</cite></blockquote>)}</div>
    <Head title="Stories" to="/stories" link="Read all stories" />
    <StoryList data={data} />
    <section className="faq">
      <h2>Questions</h2>
      <details><summary>Is real money taken?</summary><p>No. There is no payment system in this demo.</p></details>
      <details><summary>Are the totals real?</summary><p>No. Goals and amounts raised are sample data.</p></details>
      <details><summary>Where is my history kept?</summary><p>Only in this browser.</p></details>
    </section>
    <Form title="Get campaign news" button="Subscribe" />
  </>
}

export function About() {
  useTitle('About')
  return <section className="prose">
    <h1>Giving should be easy to follow</h1>
    <p>Kindred is a demonstration donation platform for health, food, clothing and education campaigns.</p>
    <h2>What we aim for</h2>
    <ul><li>Show the amount before you give.</li><li>Keep your history easy to find.</li><li>Never pass sample figures off as real results.</li></ul>
    <Link className="btn primary" to="/involved">Get involved</Link>
  </section>
}

export function Stories({ data }) {
  const { slug } = useParams()
  const s = stories.find(x => x.id === slug)
  useTitle(s?.title ?? 'Stories')
  if (!s) return <><h1>{slug ? 'Story not found' : 'Stories'}</h1><StoryList data={data} /></>
  return <article className="prose"><img src={data[s.pic]?.picture} alt="" /><h1>{s.title}</h1><p><small>Illustrative sample story</small></p>{s.text.map(p => <p key={p}>{p}</p>)}<Link to="/stories">All stories</Link></article>
}

export function Gallery({ data }) {
  useTitle('Gallery')
  const [cat, setCat] = useState('All')
  return <>
    <h1>Gallery</h1>
    <div className="filters">{['All', ...Object.keys(causes)].map(k => <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>{k}</button>)}</div>
    <Photos list={data.filter(c => cat === 'All' || c.category === cat)} />
  </>
}

export function Involved() {
  useTitle('Get involved')
  return <><h1>Get involved</h1><div className="grid">
    <Form title="Volunteer" button="Check application">
      <label>Name<input required minLength="2" maxLength="60" /></label>
      <label>How would you like to help?<select><option>Packing food</option><option>Sorting clothes</option><option>Tutoring</option></select></label>
    </Form>
    <Form title="Contact us" button="Check message">
      <label>Message<textarea required minLength="10" maxLength="500" rows="4" /></label>
    </Form>
  </div></>
}
