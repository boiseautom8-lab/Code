import Nav from './components/Nav'
import Hero from './components/Hero'

export default function App() {
  return (
    <div
      className="min-h-screen bg-[#F4EFE9]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <Nav />
      <Hero />
    </div>
  )
}
