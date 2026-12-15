// Temporary stand-in so the nav links (Experience / Beyond / Contact) have somewhere to scroll.
// Delete a placeholder when its real section is built.
export default function PlaceholderSection({ id, label }: { id: string; label: string }) {
  return (
    <section id={id} className="grid min-h-[50vh] scroll-mt-16 place-items-center border-t border-line px-6">
      <p className="text-[12px] font-medium tracking-[0.28em] text-muted">{label} — coming next</p>
    </section>
  )
}
