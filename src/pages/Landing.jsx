import { useEffect, useRef } from 'react'
import SplitSvg from '../components/SplitSvg'
import { useIsMobile, useLandingMotion } from '../motion'
import '../motion.css'
import Shell from '../components/Shell'
import { Link } from '../router'
import { jobs } from '../data'
import greetingD from '../assets/headings/greeting-d.svg?raw'
import greetingM from '../assets/headings/greeting-m.svg?raw'
import titleD from '../assets/headings/title-d.svg?raw'
import titleM from '../assets/headings/title-m.svg?raw'
import taglineD from '../assets/headings/tagline-d.svg?raw'
import taglineM from '../assets/headings/tagline-m.svg?raw'
import sky from '../assets/landing/sky.webp'
import cloudBottom from '../assets/landing/cloud-bottom.webp'
import cloudBottomM from '../assets/landing/cloud-bottom-m.webp'
import sunM from '../assets/landing/sun-m.webp'
import dogM from '../assets/landing/dog-m.webp'
import cloudLeft from '../assets/landing/cloud-left.webp'
import cloudRight from '../assets/landing/cloud-right.webp'
import cloudTagline from '../assets/landing/cloud-tagline.webp'
import cat from '../assets/landing/cat.webp'
import night from '../assets/landing/night.webp'
import moon from '../assets/landing/moon.webp'
import profilePhoto from '../assets/landing/profile.webp'
import bubble from '../assets/landing/bubble.webp'
import avatar from '../assets/landing/avatar.webp'
import emailIcon from '../assets/landing/email.webp'
import playIcon from '../assets/landing/play.webp'
import starIcon from '../assets/landing/star.webp'
import card1 from '../assets/landing/card1.webp'
import card2 from '../assets/landing/card2.webp'
import card3 from '../assets/landing/card3.webp'
import card4 from '../assets/landing/card4.webp'

// Everything on the landing page is placed from the Figma frames:
// desktop 1440 wide, mobile 390 wide. P(desktop, mobile) -> CSS variables; the
// stylesheet scales them with --u (viewport width / frame width).
const P = (d, m) => {
  const s = {}
  ;['x', 'y', 'w', 'h'].forEach((k, i) => {
    if (d && d[i] != null) s[`--d${k}`] = d[i]
    // mobile: everything under the bio sits one line (29) lower, as in the Figma frame
    if (m && m[i] != null) s[`--m${k}`] = k === 'y' && m[i] >= 1100 ? m[i] + 29 : m[i]
  })
  return s
}

const cards = [card1, card2, card3, card4]
const cardPos = [
  [[59, 1716, 426, 386], [24, 1372, 167, 167]],
  [[494, 1716, 426, 386], [199, 1372, 167, 167]],
  [[929, 1716, 426, 386], [24, 1547, 167, 167]],
  [[59, 2108, 426, 386], [199, 1547, 167, 167]],
]

const stats = [
  [470, 24, '011', 'project'],
  [849, 140, '003', 'jobs'],
  [1227, 256, '000', 'money'],
]

const bio = [
  'Graphic designer with an architecture background — three years across fintech and tech, designing for how people move and experience space. Great design isn\'t just how it looks ',
  '— it\'s how it works for people. I\'m here to take that next step into UX/UI.',
]
const words = (text) =>
  text.trim().split(' ').map((w, i) => (
    <span key={i}>
      <span className="word">{w}</span>{' '}
    </span>
  ))

const reviewPos = [
  { d: [224, 2599], m: [24, 1858], name: [285, 2596], mname: [85, 1859], desc: [285, 2622], mdesc: [85, 1882], q: [401, 2596], mq: [24, 1911] },
  { d: [770, 2598], m: [24, 1960], name: [831, 2595], mname: [85, 1961], desc: [831, 2621], mdesc: [85, 1984], q: [947, 2595], mq: [24, 2013] },
]

export default function Landing() {
  const root = useRef(null)
  const mobile = useIsMobile()
  useLandingMotion(root)

  // Menu "Work" from another page sets this flag, then lands here
  useEffect(() => {
    let flag = null
    try {
      flag = sessionStorage.getItem('scrollTo')
    } catch {
      /* ignore */
    }
    if (!flag) return undefined
    // the flag is cleared inside the timeout so React StrictMode's double
    // effect run in dev doesn't lose it
    const t = setTimeout(() => {
      try {
        sessionStorage.removeItem('scrollTo')
      } catch {
        /* ignore */
      }
      document.getElementById(flag)?.scrollIntoView()
    }, 0)
    return () => clearTimeout(t)
  }, [])

  return (
    <Shell className="page--landing">
      <div ref={root}>
      <div className="stage">
        {/* dark body background (starts under the hero) */}
        <div className="stage__dark" />

        <div className="hero-track">
        <div className="hero-layer">
        {/* Hero: 1440 x 1072 (desktop), 390 x 600 (mobile) */}
        <img className="abs hero__bg theme-light" style={P([0, 0, 1440, 1072], [0, 0, 390, 600])} src={sky} alt="" />
        <img className="abs hero__bg theme-dark" style={P([0, 0, 1440, 1072], [0, 0, 390, 600])} src={night} alt="" />
        <img className="abs theme-light hero__sun" style={P([69, 75, 263, 256], [4, 64, 150, 146])} src={sunM} alt="" />
        <img className="abs theme-dark" style={P([75, 75, 253, 253], [7.5, 64, 144, 144])} src={moon} alt="" />
        <img className="abs cloud" style={P([128, 266, 478, 98], [40, 170, 220, 45])} src={cloudLeft} alt="" />
        <img className="abs cloud" style={P([1108, 284, 251, 80], [250, 120, 130, 41])} src={cloudRight} alt="" />
        <img className="abs cloud hide-m" style={P([992, 712, 353, 64])} src={cloudTagline} alt="" />
        <img className="abs theme-light hero__pet" style={P([537, 421, 189, 253], [269, 256, 97, 130])} src={dogM} alt="" />
        <img className="abs theme-dark hero__pet" style={P([531, 316, 208, 367], [253, 196, 114, 202])} src={cat} alt="" />

        {/* Hero headings are outlined SVG from Figma: the licensed font must not be shipped to the web */}
        <p className="abs hero__text hero__hi" style={P([105.35, 448.84, 391, 50], [25.04, 270.32, 217, 28])}>
          <SplitSvg svg={mobile ? greetingM : greetingD} label="Hi hello I’m Shom." delay={100} />
        </p>
        <h1 className="abs hero__text hero__multi" style={P([98.64, 510.5, 394, 159], [22.84, 303.43, 202, 82])}>
          <SplitSvg svg={mobile ? titleM : titleD} label="Multi" delay={500} />
        </h1>
        <p className="abs hero__text hero__skilled" style={P([744.19, 481.38, 631, 214], [15.99, 391.67, 361, 33])}>
          <SplitSvg svg={mobile ? taglineM : taglineD} label="Skilled by trade, UX/UI by growth" delay={800} />
        </p>
        <span className="tag tag--a">UX/UI</span>
        <span className="tag tag--b">Graphic design</span>
        </div>
        </div>
        <div className="sheet" />
        <img className="abs sheet-cloud theme-light hide-m" style={P([0, 810, 1440, 262])} src={cloudBottom} alt="" />
        <img className="abs sheet-cloud theme-light only-m-block" style={P([0,0,0,0],[0, 480, 390, 120])} src={cloudBottomM} alt="" />

        {/* Profile */}
        <img data-reveal className="abs profile__photo" style={P([73, 1128, 295, 282], [105, 624, 180, 172])} src={profilePhoto} alt="" />
        <p data-reveal className="abs profile__name" style={P([470, 1151], [24, 812, 342, 67])}>
          <span className="profile__first">Shom</span>
          <span className="profile__gap">{'  '}</span>
          <span className="profile__last">Natchanon Phoemphian</span>
        </p>
        {stats.map(([x, mx, v, label], i) => (
          <div key={label}>
            <p data-reveal className="abs stat__value" style={{ ...P([x, 1247], [mx, 895, 110]), '--delay': `${i * 120}ms` }}>{v}</p>
            <p data-reveal className="abs stat__label" style={{ ...P([x, 1327], [mx, 930, 110]), '--delay': `${i * 120}ms` }}>{label}</p>
          </div>
        ))}
        <p className="abs profile__bio" style={P([69, 1452, 1322], [24, 970, 342])}>
          {words(bio[0])}
          <br />
          {words(bio[1])}
        </p>

        {/* Contact chips */}
        <a className="abs chip" style={P([67, 1610, 358, 68], [24, 1168, 342, 52])} href="mailto:shom4055@gmail.com">
          <span className="chip__pill hide-m" style={{ '--pl': 89, '--pw': 265 }} />
          <span className="chip__text" style={{ '--tx': 104, '--mtx': 67 }}>shom4055@gmail.com</span>
        </a>
        <img className="abs" style={P([95, 1613, 61, 61], [45, 1177, 34, 34])} src={emailIcon} alt="" />
        <div className="abs chip" style={P([454, 1610, 293, 68], [24, 1232, 342, 52])}>
          <span className="chip__pill hide-m" style={{ '--pl': 81, '--pw': 212 }} />
          <span className="chip__text" style={{ '--tx': 108, '--mtx': 67 }}>
            Firestarter <span className="chip__muted">KDA</span>
          </span>
        </div>
        <img className="abs" style={P([468, 1601, 86, 86], [45, 1241, 34, 34])} src={playIcon} alt="" />
        <div className="abs chip" style={P([783, 1610, 216, 68], [24, 1296, 342, 52])}>
          <span className="chip__pill hide-m" style={{ '--pl': 72, '--pw': 127 }} />
          <span className="chip__text" style={{ '--tx': 87, '--mtx': 66 }}>pet owner</span>
        </div>
        <img className="abs" style={P([796, 1609, 66, 69], [44.5, 1304.5, 34, 35])} src={starIcon} alt="" />

        {/* Gallery */}
        <h2 className="visually-hidden" id="work-title">Work</h2>
        <div className="abs" id="work" style={P([0, 1716, 1440, 784], [0, 1372, 390, 350])} />
        {jobs.slice(0, 4).map((job, i) => (
          <Link
            data-reveal
            to={`/work/${job.slug}`}
            className="abs card"
            key={job.slug}
            style={{ ...P(cardPos[i][0], cardPos[i][1]), '--delay': `${(i % 3) * 140}ms` }}
            aria-label={job.name}
          >
            <img src={cards[i]} alt="" />
          </Link>
        ))}

        {/* Reviews */}
        <img className="abs" style={P([59, 2556, 130, 130], [24, 1762, 72, 72])} src={bubble} alt="" />
        {reviewPos.map((r, i) => (
          <div key={i}>
            <img data-reveal className="abs review__avatar" style={P([...r.d, 45, 45], [...r.m, 45, 45])} src={avatar} alt="" />
            <p data-reveal className="abs review__name" style={P(r.name, r.mname)}>Name</p>
            <p data-reveal className="abs review__desc" style={P(r.desc, r.mdesc)}>Description</p>
            <p data-reveal className="abs review__quote" style={P([...r.q, 341], [...r.mq, 342])}>“A terrific piece of praise”</p>
          </div>
        ))}
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((n) => (
            <span key={n}>Graphic Design ✦ UX/UI ✦ Branding ✦ Architecture ✦</span>
          ))}
        </div>
      </div>
      </div>
    </Shell>
  )
}
