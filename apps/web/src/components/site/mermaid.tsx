import { useEffect, useId, useState } from "react";

/** Renders a Mermaid diagram in the browser; shows the source until (or unless) it renders. */
export function Mermaid({ code }: { code: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [svg, setSvg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          fontFamily: "IBM Plex Sans, sans-serif",
          themeVariables: {
            darkMode: true,
            background: "#11151e",
            primaryColor: "#232a3a",
            primaryTextColor: "#efe9dc",
            primaryBorderColor: "#e2b96b",
            lineColor: "#9aa3b5",
            secondaryColor: "#1b2231",
            tertiaryColor: "#161b27",
            clusterBkg: "#161b27",
            clusterBorder: "#3a4257",
            edgeLabelBackground: "#161b27",
            titleColor: "#efe9dc",
          },
        });
        const result = await mermaid.render(`m${id}`, code);
        if (!cancelled) setSvg(result.svg);
      } catch {
        if (!cancelled) setSvg(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, id]);

  if (svg) {
    return <div className="mermaid-figure" dangerouslySetInnerHTML={{ __html: svg }} />;
  }
  return (
    <pre>
      <code>{code}</code>
    </pre>
  );
}
