interface FAQItem {
  q?: string
  question?: string
  a?: string
  answer?: string
}

export function FAQ({ items }: { items: FAQItem[] }) {
  if (!items.length) return null

  return (
    <section className="border-b border-gray-900 px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-10 text-2xl font-bold uppercase tracking-wider md:text-3xl">
          Your dumb questions.
        </h2>
        <dl>
          {items.map((item, i) => (
            <div key={i} className="border-b border-gray-800 py-8">
              <dt className="mb-3 text-base font-bold md:text-lg">
                {item.q || item.question}
              </dt>
              <dd className="text-sm leading-relaxed text-gray-300 md:text-base">
                {item.a || item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
