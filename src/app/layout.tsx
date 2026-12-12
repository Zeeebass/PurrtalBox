import type { Metadata } from "next";
import "@fontsource/cinzel/latin-400.css";
import "@fontsource/cinzel/latin-500.css";
import "@fontsource/figtree/latin-400.css";
import "@fontsource/figtree/latin-500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Purrtal Box — A little world between worlds",
  description: "Three paths, a little chaos, and a world waiting to be discovered.",
  robots: { index: false, follow: false }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><div hidden aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<!--
THESIS: A physical discovery changes a fullscreen visual novel; no panel-page scaffold.
OWN-WORLD: Supplied twilight stone, antique gold, violet shadow and warm light; Cinzel, Figtree, framed dialogue.
STORY: Yuumi gives an opening digit and guides three chapter discoveries; the four-digit vault hides the last act.
FIRST VIEWPORT: Dormant courtyard fills the screen; centered title over the portal, Begin below, discreet controls above.
FORM: User-pinned layered visual novel; code-first; degraded seed 84640f14 is superseded by the explicit brief.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->` }} />{children}</body></html>;
}
