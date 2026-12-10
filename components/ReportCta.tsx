interface Props {
  slug: string
}

const OFFER_URL = 'https://devforge.systems/offers'

export default function ReportCta({ slug }: Props) {
  const params = new URLSearchParams({
    utm_source: 'benchmarkmd',
    utm_medium: 'report',
    utm_campaign: slug,
  })
  const href = `${OFFER_URL}?${params.toString()}#ai-readiness`

  return (
    <aside className="mt-16 rounded-lg border border-red-500/30 bg-red-500/5 p-6">
      <h2 className="text-xl font-bold mb-2">Can AI agents read your website?</h2>
      <p className="text-gray-400 mb-4">
        DevForge Systems runs an AI agent-readiness audit: we test your site in
        real AI assistants and list what is missing in your llms.txt,
        structured data and Wikidata entry.
      </p>
      <a
        href={href}
        className="inline-block px-4 py-2 rounded bg-red-500 text-white font-medium hover:bg-red-400 transition-colors"
      >
        See the AI agent-readiness audit
      </a>
    </aside>
  )
}
