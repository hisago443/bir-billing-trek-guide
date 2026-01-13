interface NotFoundPageProps {
  /** What the visitor was looking for: "café", "walk", "place". Leave out for unknown addresses. */
  what?: string
}

/** Placeholder until this page is built. */
export default function NotFoundPage({ what }: NotFoundPageProps) {
  return <h1 className="page-x py-60 text-hero">{what ? `No ${what} by that name` : 'Nothing here'}</h1>
}
