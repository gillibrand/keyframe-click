import { getCssKeyframeAnimation } from "@export/output";
import { PreviewGraphic } from "@preview/PreviewGraphic";
import { DefaultPreviewText } from "@preview/previewTypes";
import { Layers } from "@timeline/Layers";
import { useMemo } from "react";
import { SavedDemo } from "./demoTypes";

/** How to play a demo. "loop" only repeats if the demo is meant to. */
export type PlayMode = "stopped" | "once" | "loop";

interface Props {
  demo: SavedDemo | null;

  /** Unique name for the CSS keyframes. */
  animationName: string;

  playMode: PlayMode;
  onEnd: () => void;
}

/** Plays the real animation of a demo at a reduced size. Purely decorative. */
export function DemoStage({ demo, animationName, playMode, onEnd }: Props) {
  const keyframes = useMemo(() => {
    if (!demo) return "";
    // Clone since generating keyframes caches samples on the layers
    const layers = new Layers(structuredClone(demo.layers));
    return getCssKeyframeAnimation(animationName, "css", layers);
  }, [demo, animationName]);

  const time = demo?.previewDurationTime ?? 1;
  const durationMs = demo?.previewDurationUnit === "ms" ? time : time * 1000;
  const count = playMode === "loop" && demo?.repeat ? "infinite" : 1;

  return (
    <div
      className="grid h-44 place-items-center overflow-hidden border-b-2 border-black bg-white"
      aria-hidden="true"
    >
      {demo && (
        // Scale a wrapper so that it doesn't conflict with any scale in the demo itself
        <div className="scale-[0.65]">
          <style>{keyframes}</style>
          <div
            className="whitespace-nowrap"
            style={
              playMode === "stopped"
                ? undefined
                : { animation: `${animationName} ${durationMs}ms linear ${count} forwards` }
            }
            onAnimationEnd={onEnd}
          >
            <PreviewGraphic
              graphic={demo.previewGraphic ?? "astro"}
              text={demo.previewText ?? DefaultPreviewText}
            />
          </div>
        </div>
      )}
    </div>
  );
}
