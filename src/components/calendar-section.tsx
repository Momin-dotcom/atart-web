import { exhibitions } from '@/lib/gallery-data'

export function CalendarSection() {
  return (
    <section
      className="calendar-section"
      id="calendar"
      aria-labelledby="calendar-heading"
    >
      <div className="calendar-section__inner">
        <header className="calendar-section__head">
          <p className="calendar-section__eyebrow">
            EXHIBITIONS &amp; EVENTS — PROGRAMME
          </p>
          <h2 className="calendar-section__title" id="calendar-heading">
            Dates on the wall.
          </h2>
        </header>

        <div className="calendar-table" role="list">
          {exhibitions.map((exhibition) => {
            const isActive = exhibition.status === 'On View'
            return (
              <article
                className="calendar-row"
                key={exhibition.title}
                role="listitem"
              >
                <p className="calendar-row__date">{exhibition.date}</p>

                <div className="calendar-row__main">
                  <h3 className="calendar-row__title">{exhibition.title}</h3>
                  <p className="calendar-row__desc">{exhibition.description}</p>
                </div>

                <p className="calendar-row__curator">{exhibition.curator}</p>

                <p
                  className="calendar-row__status"
                  data-active={isActive ? 'true' : undefined}
                >
                  {isActive && (
                    <span className="calendar-row__dot" aria-hidden="true" />
                  )}
                  {exhibition.status}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
