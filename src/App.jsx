import './App.css'

import heroImage from './assets/hero.webp'
import image1 from './assets/image1.webp'
import image2 from './assets/image2.webp'
import image3 from './assets/image3.webp'
import image4 from './assets/image4.webp'
import image5 from './assets/image5.webp'
import image6 from './assets/image6.webp'
import avatar1 from './assets/avatar1.png'
import avatar2 from './assets/avatar2.png'
import avatar3 from './assets/avatar3.png'
import icon1 from './assets/icon1.svg'
import icon2 from './assets/icon2.svg'
import icon3 from './assets/icon3.svg'
import icon4 from './assets/icon4.svg'

function Button({ variant = 'primary', size = 'lg', children }) {
  return (
    <button className={`btn btn--${variant} btn--${size}`} type="button">
      {children}
    </button>
  )
}

function Navigation() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <span className="nav__brand">Site name</span>
        <nav className="nav__items">
          <a href="#">Page</a>
          <a href="#">Page</a>
          <a href="#">Page</a>
          <Button variant="primary" size="sm">
            Button
          </Button>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero container">
      <div className="hero__copy">
        <div className="hero__title-block">
          <h1 className="h1">Landing page title</h1>
          <p className="hero__sub">
            Subheading that sets up context, shares more info about the website,
            or generally gets people psyched to keep scrolling.
          </p>
        </div>
        <Button variant="primary" size="lg">
          Button
        </Button>
      </div>
      <div className="hero__image">
        <img src={heroImage} alt="" />
      </div>
    </section>
  )
}

const imageCards = [
  {
    img: image1,
    body: 'Body text for whatever you’d like to add more to the subheading.',
  },
  {
    img: image2,
    body: 'Body text for whatever you’d like to expand on the main point.',
  },
  {
    img: image3,
    body: 'Body text for whatever you’d like to share more.',
  },
]

function ImageCardsSection() {
  return (
    <section className="section container">
      <h2 className="section-heading">Section heading</h2>
      <div className="cards cards--3">
        {imageCards.map((card, i) => (
          <article className="card" key={i}>
            <div className="card__media card__media--tall">
              <img src={card.img} alt="" />
            </div>
            <div className="card__copy">
              <p className="card__subheading">Subheading</p>
              <p className="card__body">{card.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const splitTexts = [
  {
    body: 'Body text for whatever you’d like to expand on the main point.',
  },
  {
    body: 'Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes.',
  },
  {
    body: 'Body text for whatever you’d like to add more to the main point. It provides details, explanations, and context.',
  },
]

function SplitSection() {
  return (
    <section className="split-section">
      <div className="container">
        <h2 className="section-heading">Section heading</h2>
      </div>
      <div className="split">
        <div className="split__content">
          <div className="split__text">
            {splitTexts.map((t, i) => (
              <div className="split__text-item" key={i}>
                <p className="card__subheading">Subheading</p>
                <p className="card__body">{t.body}</p>
              </div>
            ))}
          </div>
          <div className="split__buttons">
            <Button variant="primary" size="md">
              Button
            </Button>
            <Button variant="secondary" size="md">
              Secondary button
            </Button>
          </div>
        </div>
        <div className="split__media">
          <img src={image4} alt="" />
        </div>
      </div>
    </section>
  )
}

const wideCards = [
  {
    img: image5,
    body: 'Body text for whatever you’d like to add more to the subheading.',
  },
  {
    img: image6,
    body: 'Body text for whatever you’d like to expand on the main point.',
  },
]

function WideCardsSection() {
  return (
    <section className="section container">
      <h2 className="section-heading">Section heading</h2>
      <div className="cards cards--2">
        {wideCards.map((card, i) => (
          <article className="card card--wide" key={i}>
            <div className="card__media card__media--wide">
              <img src={card.img} alt="" />
            </div>
            <div className="card__copy">
              <p className="card__subheading">Subheading</p>
              <p className="card__body">{card.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const testimonials = [
  { quote: '“A terrific piece of praise”', avatar: avatar1 },
  { quote: '“A fantastic bit of feedback”', avatar: avatar2 },
  { quote: '“A genuinely glowing review”', avatar: avatar3 },
]

function TestimonialsSection() {
  return (
    <section className="section container">
      <h2 className="section-heading">Section heading</h2>
      <div className="cards cards--3">
        {testimonials.map((t, i) => (
          <article className="quote-card" key={i}>
            <p className="quote-card__text">{t.quote}</p>
            <div className="quote-card__author">
              <img className="quote-card__avatar" src={t.avatar} alt="" />
              <div className="quote-card__meta">
                <span className="quote-card__name">Name</span>
                <span className="quote-card__desc">Description</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function CtaSection() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <h2 className="section-heading">Section heading</h2>
        <div className="cta__buttons">
          <Button variant="primary" size="lg">
            Button
          </Button>
          <Button variant="secondary" size="lg">
            Secondary button
          </Button>
        </div>
      </div>
    </section>
  )
}

const footerColumns = [
  ['Topic', 'Page', 'Page', 'Page'],
  ['Topic', 'Page', 'Page', 'Page'],
  ['Topic', 'Page', 'Page', 'Page'],
]

const socialIcons = [icon1, icon2, icon3, icon4]

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand-col">
          <span className="footer__brand">Site name</span>
          <div className="footer__social">
            {socialIcons.map((icon, i) => (
              <a className="footer__social-btn" href="#" key={i}>
                <img src={icon} alt="" />
              </a>
            ))}
          </div>
        </div>
        <div className="footer__columns">
          {footerColumns.map((col, i) => (
            <div className="footer__column" key={i}>
              {col.map((label, j) => (
                <a
                  className={j === 0 ? 'footer__link footer__link--topic' : 'footer__link'}
                  href="#"
                  key={j}
                >
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="page">
      <Navigation />
      <main>
        <Hero />
        <ImageCardsSection />
        <SplitSection />
        <WideCardsSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
