import { useEffect, useRef } from "react";
import { Transformer } from "markmap-lib";
import { Markmap } from "markmap-view";

const transformer = new Transformer();

/** Hiển thị sơ đồ tư duy từ markdown bằng markmap. */
export default function Mindmap({ markdown, height = 460 }: { markdown: string; height?: number }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const mmRef = useRef<Markmap>();

  useEffect(() => {
    if (!svgRef.current) return;
    const { root } = transformer.transform(markdown);
    if (!mmRef.current) {
      mmRef.current = Markmap.create(svgRef.current, { duration: 300, spacingVertical: 6, paddingX: 12 }, root);
    } else {
      mmRef.current.setData(root);
    }
    mmRef.current.fit();
  }, [markdown]);

  return (
    <div className="markmap-wrap card overflow-hidden bg-white" style={{ height }}>
      <svg ref={svgRef} className="h-full w-full" />
    </div>
  );
}
