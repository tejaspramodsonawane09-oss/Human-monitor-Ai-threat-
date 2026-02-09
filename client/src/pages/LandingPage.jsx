import { Link } from 'react-router-dom';
import { Shield, Eye, UserCheck, FileCheck, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-900 text-slate-100">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-blue/10 via-transparent to-transparent" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent-blue/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 py-24 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-blue/20 text-accent-blue text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Responsible AI for Public Safety
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              Alert AI
            </h1>
            <p className="text-xl sm:text-2xl text-accent-cyan font-medium mb-6">
              "AI must explain before it acts"
            </p>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              A demo system showing how AI-generated policing alerts must be{' '}
              <span className="text-white">explainable</span>,{' '}
              <span className="text-white">confidence-aware</span>, and{' '}
              <span className="text-white">human-approved</span> before any action
              is taken. Built for transparency and accountability.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent-blue hover:bg-accent-blue/90 text-white font-semibold text-lg transition-all hover:scale-[1.02] shadow-lg shadow-accent-blue/25"
            >
              View AI Alert Dashboard
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Problem section */}
      <section className="py-20 border-t border-dark-600">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-12">
            The Problem with Opaque AI Alerts
          </h2>
          <p className="text-slate-400 text-center max-w-2xl mx-auto text-lg leading-relaxed">
            Traditional AI surveillance systems often operate as black boxes—
            generating alerts without explaining <em>why</em> something was
            flagged. This undermines trust, makes false positives hard to catch,
            and removes human accountability. Explain-Alert AI demonstrates a
            better approach.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 bg-dark-800/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-16">
            Core Principles
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: 'Explainable AI',
                desc: 'Every alert includes human-readable explanations of why it was flagged.',
              },
              {
                icon: UserCheck,
                title: 'Human-in-the-Loop',
                desc: 'No decision is automated. Officers must approve, reject, or escalate each alert.',
              },
              {
                icon: FileCheck,
                title: 'Accountability',
                desc: 'Full audit trail of AI outputs and human decisions for traceability.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-6 rounded-xl bg-dark-700 border border-dark-600 hover:border-accent-blue/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-accent-blue/20 flex items-center justify-center mb-4 group-hover:bg-accent-blue/30 transition-colors">
                  <Icon className="w-6 h-6 text-accent-blue" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-slate-500 text-sm mb-4">
            This is a safe demonstration project. No real surveillance. Simulated
            data only.
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent-blue/20 hover:bg-accent-blue/30 text-accent-blue font-semibold transition-all"
          >
            Explore the Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
