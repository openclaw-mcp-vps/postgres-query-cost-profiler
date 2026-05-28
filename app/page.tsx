export default function Home() {
  const faqs = [
    {
      q: 'How does it calculate query costs?',
      a: 'It uses your configurable pricing model (CPU, memory, I/O rates) combined with real EXPLAIN ANALYZE data to compute a dollar cost per query execution.'
    },
    {
      q: 'Does it work with managed databases like RDS or Cloud SQL?',
      a: 'Yes. You provide a standard PostgreSQL connection string and the profiler connects securely, regardless of whether it is self-hosted or managed.'
    },
    {
      q: 'Will it impact my production database performance?',
      a: 'No. The profiler uses pg_stat_statements and lightweight sampling so overhead is negligible — typically under 1% additional load.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Developer Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Know the Real Cost of Every{' '}
          <span className="text-[#58a6ff]">PostgreSQL Query</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your database, monitor queries in production, and see exactly how much each query costs in infrastructure dollars — with actionable optimization suggestions.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Profiling — $17/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. No credit card required to try.</p>
      </section>

      {/* Feature highlights */}
      <section className="grid sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: '📊', title: 'Cost Per Query', desc: 'Dollar cost assigned to every query using your cloud pricing model.' },
          { icon: '⚡', title: 'Real-time Monitoring', desc: 'Live dashboard tracking slow and expensive queries as they happen.' },
          { icon: '🔧', title: 'Optimization Tips', desc: 'Automated index and rewrite suggestions to cut costs immediately.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$17</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited query profiling',
              'Up to 5 database connections',
              'Real-time cost dashboard',
              'Optimization suggestions',
              'Cost alerts & notifications',
              'CSV export'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs mt-20">
        © {new Date().getFullYear()} PostgreSQL Query Cost Profiler. All rights reserved.
      </footer>
    </main>
  )
}
