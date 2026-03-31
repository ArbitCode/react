import './App.css'
import Card from './components/Card'
import CTA from './components/CTA'
import Header from './components/Header'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Title from './components/Title'
import { Button } from "@/components/ui/button"

function App() {
  return (
    <div>
      <Hero />
      <Header />
      <Title />
      <Button variant="outline">Click me</Button>
      <div className="flex gap-4">
        <Card title="Paper Plane" />
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  )
}

export default App
