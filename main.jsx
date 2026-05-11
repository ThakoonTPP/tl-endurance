import React from 'react'
import { createRoot } from 'react-dom/client'
import { Search, CalendarDays, MapPin, Bike, Trophy, ArrowRight, Users, Mountain } from 'lucide-react'
import './styles.css'

const events = [
  { type: 'Cycling', title: 'Bangkok Endurance Ride', date: '19 Jul 2026', location: 'Bangkok - Khun Dan', detail: '200 km challenge', icon: Bike },
  { type: 'Run', title: 'City Night Run', date: 'Coming Soon', location: 'Bangkok', detail: '10K / 21K', icon: Users },
  { type: 'Triathlon', title: 'Coastal Tri Quest', date: 'Coming Soon', location: 'Eastern Seaboard', detail: 'Swim / Bike / Run', icon: Trophy },
]

function App() {
  return (
    <main>
      <section className="hero">
        <nav className="nav">
          <div className="brand">
            <div className="logo">TL</div>
            <div>
              <h1>TL ENDURANCE</h1>
              <span>GROUP</span>
            </div>
          </div>
          <div className="navlinks">
            <a href="#events">Events</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="heroContent">
          <div className="pill">รวมอีเวนต์ Endurance ทั่วไทย</div>
          <h2>ค้นหาเส้นชัย<br /><strong>ของคุณ</strong></h2>
          <p>รวมงานวิ่ง ปั่นจักรยาน และไตรกีฬาจากทั่วประเทศ — พร้อมลิงก์สมัครตรงในที่เดียว</p>

          <div className="searchBox">
            <Search size={22} />
            <input placeholder="ค้นหางาน เช่น ปั่น 200 km, วิ่ง 10K, ไตรกีฬา..." />
            <button>ค้นหา</button>
          </div>

          <div className="stats">
            <div><b>200+</b><span>Event Listings</span></div>
            <div><b>3</b><span>Sport Types</span></div>
            <div><b>TH</b><span>Nationwide</span></div>
          </div>
        </div>
      </section>

      <section className="section" id="events">
        <div className="sectionHead">
          <p>Upcoming Events</p>
          <h3>อีเวนต์แนะนำ</h3>
        </div>

        <div className="cards">
          {events.map((event) => {
            const Icon = event.icon
            return (
              <article className="card" key={event.title}>
                <div className="cardIcon"><Icon size={26}/></div>
                <span>{event.type}</span>
                <h4>{event.title}</h4>
                <p>{event.detail}</p>
                <div className="meta"><CalendarDays size={16}/>{event.date}</div>
                <div className="meta"><MapPin size={16}/>{event.location}</div>
                <button className="ghost">ดูรายละเอียด <ArrowRight size={16}/></button>
              </article>
            )
          })}
        </div>
      </section>

      <section className="split" id="about">
        <div>
          <p className="eyebrow">Built for Athletes</p>
          <h3>แพลตฟอร์มสำหรับคนรักความท้าทาย</h3>
          <p>TL Endurance Group ถูกออกแบบให้เป็นศูนย์รวมกิจกรรม Endurance ที่ค้นหาง่าย ดูน่าเชื่อถือ และพร้อมต่อยอดเป็นระบบสมัครงาน Event ในอนาคต</p>
        </div>
        <div className="featureList">
          <div><Mountain/> ค้นหากิจกรรมตามประเภทกีฬา</div>
          <div><CalendarDays/> รวมวัน เวลา และสถานที่จัดงาน</div>
          <div><Trophy/> รองรับงานแข่ง งานปั่น และ Challenge</div>
        </div>
      </section>

      <section className="cta" id="contact">
        <h3>Ready to find your next finish line?</h3>
        <p>TL Endurance Group — Run, Ride, Race, Repeat.</p>
        <a href="mailto:info@tlendurance.com">Contact Us</a>
      </section>
    </main>
  )
}

export default App
