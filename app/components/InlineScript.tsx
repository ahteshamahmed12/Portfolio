/* Inline script that runs during HTML parsing (before first paint).
   On the client React would warn about rendering a <script>, so the type
   becomes text/plain there; suppressHydrationWarning absorbs the mismatch.
   Pattern from Next's "Preventing flash before hydration" guide. */
const InlineScript = ({ html }: { html: string }) => (
  <script
    type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
    suppressHydrationWarning
    dangerouslySetInnerHTML={{ __html: html }}
  />
);

export default InlineScript;
