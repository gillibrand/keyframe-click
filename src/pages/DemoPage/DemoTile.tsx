import { prefersReducedMotion } from "@util";
import clsx from "clsx";
import { PropsWithChildren, useEffect, useId, useRef, useState } from "react";
import { DemoName } from "./demoLoader";
import { DemoStage, PlayMode } from "./DemoStage";
import { useDemo } from "./useDemo";

interface Props extends PropsWithChildren {
  /** Name of the demo. Not too long. Sentence case. */
  name: string;

  demoName: DemoName;
}

/**
 * A card in the demo gallery. The entire card is a button to open the demo. Plays a preview on
 * hover and keyboard focus, or when scrolled into view on devices that can't hover.
 */
export function DemoTile({ name, children, demoName }: Props) {
  const { demo, openDemo, confirmDialog } = useDemo(demoName, {
    confirmLabel: "Open demo?",
    okLabel: "Replace timeline with demo",
    action: "Opening a demo",
    doneNote: `Opened "${name}"`,
  });

  const [playMode, setPlayMode] = useState<PlayMode>("stopped");
  const tileRef = useRef<HTMLLIElement>(null);
  const descriptionId = useId();

  function play(mode: PlayMode) {
    if (!prefersReducedMotion()) setPlayMode(mode);
  }

  function stop() {
    setPlayMode("stopped");
  }

  useEffect(
    function playOnScrollWithoutHover() {
      if (!demo || !tileRef.current) return;
      if (!window.matchMedia("(hover: none)").matches) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) play("once");
          else stop();
        },
        { threshold: 0.75 }
      );

      observer.observe(tileRef.current);
      return () => observer.disconnect();
    },
    [demo]
  );

  return (
    <li
      ref={tileRef}
      className="DemoTile group"
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") play("loop");
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") stop();
      }}
    >
      <div
        className={clsx(
          "shadow-hard relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-black bg-white",
          "transition-[translate,box-shadow] duration-100",
          "group-active:shadow-hard-1 motion-safe:group-active:translate-px",
          "has-focus-visible:focus-outline ring-white has-focus-visible:ring-2"
        )}
      >
        <DemoStage
          demo={demo}
          animationName={`demo-${demoName}`}
          playMode={playMode}
          onEnd={stop}
        />

        <div className="bg-neo-blue flex grow flex-col gap-1 px-4 py-3 text-white">
          <h2 className="text-lg font-bold sm:text-xl">
            <button
              // Stretch the click area over the entire card
              className="cursor-pointer text-start outline-none after:absolute after:inset-0 after:content-['']"
              onClick={openDemo}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) play("loop");
              }}
              onBlur={stop}
              aria-label={`Open demo: ${name}`}
              aria-describedby={descriptionId}
            >
              {name}
            </button>
          </h2>

          <p id={descriptionId}>{children}</p>

          <div
            className="mt-auto pt-2 font-bold decoration-2 underline-offset-4 group-hover:underline"
            aria-hidden="true"
          >
            Open in editor
          </div>
        </div>
      </div>

      {confirmDialog}
    </li>
  );
}
