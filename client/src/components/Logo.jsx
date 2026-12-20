import { Link } from 'react-router-dom'
import { BrainCircuit } from 'lucide-react'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-white">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-electric/15 text-cyan-electric">
        <BrainCircuit className="h-5 w-5" />
      </span>
      <span className="text-lg font-bold tracking-tight">
        AI Question <span className="text-cyan-electric">Generator</span>
      </span>
    </Link>
  )
}