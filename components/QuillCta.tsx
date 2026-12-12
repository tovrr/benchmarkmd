interface Props {
  slug: string
  title: string
}

const QUILL_AGENT_URL = 'https://quill-ai-xi.vercel.app/agent'

// Opens Quill's agent with a pre-filled draft (?draft= fills the composer
// without sending it, so the visitor reviews the prompt first).
export default function QuillCta({ slug, title }: Props) {
  const draft = `I just read the BenchmarkMD report "${title}" (https://benchmarkmd.ai/reports/${slug}). Help me apply its findings to my own AI agents: what should I test, route or limit first?`
  const params = new URLSearchParams({
    draft,
    utm_source: 'benchmarkmd',
    utm_medium: 'report',
    utm_campaign: slug,
  })
  const href = `${QUILL_AGENT_URL}?${params.toString()}`

  return (
    <aside className="mt-16 rounded-lg border border-white/10 bg-white/5 p-6">
      <h2 className="text-xl font-bold mb-2">Try it in Quill</h2>
      <p className="text-gray-400 mb-4">
        Quill is a secure control plane for AI agents: cloud and local models,
        usage rules, routing and cost control. Open this report&apos;s question
        in Quill and run it on your own agents.
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="inline-block px-4 py-2 rounded border border-white/20 text-white font-medium hover:bg-white/10 transition-colors"
      >
        Try in Quill →
      </a>
    </aside>
  )
}
