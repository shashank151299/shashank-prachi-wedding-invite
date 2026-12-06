import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "શુભ વિવાહ · ચિ. શશાંક & ચિ. પ્રાચી" },
      { name: "description", content: "ચિ. શશાંક અને ચિ. પ્રાચીના શુભ લગ્નનું આમંત્રણ · ૨ ફેબ્રુઆરી ૨૦૨૭" },
    ],
  }),
  component: Index,
});

// The invitation is a standalone HTML file in public/invite; this route shows it full screen.
function Index() {
  return (
    <iframe
      src="/invite/index.html"
      title="શુભ વિવાહ આમંત્રણ"
      allow="autoplay; clipboard-write"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0 }}
    />
  );
}
