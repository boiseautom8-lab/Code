import Nav from './components/Nav'
import Hero from './components/Hero'

export default function App() {
  return (
    <div
      className="min-h-screen bg-[#F8F7F4] tracking-[-0.02em]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <Nav />
      <Hero />
    </div>
  )
}
