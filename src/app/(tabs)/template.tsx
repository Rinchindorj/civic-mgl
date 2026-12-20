/** Fades each tab's content in. The header and bottom nav live in the layout, so they never move. */
export default function TabTemplate({ children }: { children: React.ReactNode }) {
  return <div className="animate-page">{children}</div>;
}
