/** Re-mounts on every navigation: gives each route a quiet entrance. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="route-enter">{children}</div>;
}
