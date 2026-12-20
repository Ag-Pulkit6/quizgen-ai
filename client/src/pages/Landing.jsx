import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  History,
  ListChecks,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'AI-written questions',
    text: 'Enter any topic and get multiple-choice questions written for you in seconds.',
  },
  {
    icon: ListChecks,
    title: 'Explanations included',
    text: 'Every question has four options, one correct answer and a short explanation.',
  },
  {
    icon: ShieldCheck,
    title: 'Validated output',
    text: 'Generated questions are checked by the server before they are ever saved.',
  },
  {
    icon: BarChart3,
    title: 'Instant results',
    text: 'Get your score, percentage and a full answer-by-answer review.',
  },
  {
    icon: History,
    title: 'Saved quizzes',
    text: 'Revisit and retake any quiz you generated earlier.',
  },
  {
    icon: Lock,
    title: 'Private by default',
    text: 'Your quizzes and attempts are visible only to you.',
  },
]

const steps = [
  {
    title: 'Choose a topic',
    text: 'Type a subject like Python or DBMS, then pick difficulty and number of questions.',
  },
  {
    title: 'Generate with AI',
    text: 'The AI creates your quiz. You preview every question before you start.',
  },
  {
    title: 'Take the quiz',
    text: 'Answer one question at a time, submit, and review your results.',
  },
]

// A decorative example card (not real quiz data).
function SampleQuestionCard() {
  const options = ['var', 'let', 'define', 'static']
  return (
    <div className="card relative animate-fade-up p-6 sm:p-8">
      <span className="mb-4 inline-block rounded-full bg-coral/15 px-3 py-1 text-xs font-medium text-coral">
        Example preview
      </span>
      <p className="text-xs uppercase tracking-wider text-slate-400">Question 1 of 10</p>
      <h3 className="mt-2 text-lg font-semibold text-white">
        Which keyword declares a block-scoped variable in JavaScript?
      </h3>

      <ul className="mt-5 space-y-3">
        {options.map((option, index) => (
          <li
            key={option}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
              index === 1
                ? 'border-cyan-electric bg-cyan-electric/10 text-cyan-glow'
                : 'border-navy-700 bg-navy-950 text-slate-300'
            }`}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current text-xs">
              {String.fromCharCode(65 + index)}
            </span>
            {option}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Landing() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-electric/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-coral/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy-700 bg-navy-900 px-3 py-1 text-xs text-cyan-glow">
              <Sparkles className="h-3.5 w-3.5" /> Powered by Google Gemini
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Turn any topic into a <span className="text-cyan-electric">practice quiz</span> in seconds
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              AI Question Generator creates multiple-choice questions with answers and explanations
              for subjects like JavaScript, DBMS, Operating Systems and more. Take the quiz and
              track your results.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary">
                Start for free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="btn-secondary">
                I already have an account
              </Link>
            </div>
          </div>

          <SampleQuestionCard />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white">Everything you need to practice</h2>
          <p className="mt-3 text-slate-400">
            From generating questions to reviewing your mistakes, all in one place.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="card transition duration-200 hover:-translate-y-1 hover:border-cyan-electric/50"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-electric/15 text-cyan-electric">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 bg-navy-900/50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-white">How it works</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="card text-center">
                <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-coral/15 text-lg font-bold text-coral">
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="card flex flex-col items-center gap-5 bg-navy-800/60 p-10 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to build your first quiz?</h2>
          <p className="max-w-xl text-slate-300">Create a free account and generate your first quiz today.</p>
          <Link to="/register" className="btn-primary">
            Create your account <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}