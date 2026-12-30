import { portfolioData } from "@/data/portfolio-data"

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-t border-border">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-20">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle-foreground">
              Stack &amp; Craft
            </p>
            <h2 className="mt-2 font-serif text-3xl text-foreground sm:text-4xl">
              Tools I work in daily
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Chosen per problem rather than stuffed into one stack—grounded in shipped repos.
          </p>
        </div>

        <div className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.capabilities.map((group) => (
            <div key={group.id}>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2 border-t border-border pt-3.5 text-sm text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
