import { usePreviewApi } from "@app/usePreviewApi";
import { useSetting } from "@app/useSettings";
import { Confirm } from "@components/Confirm/Confirm";
import { useNoteApi } from "@components/note";
import { DefaultPreviewText } from "@preview/previewTypes";
import { useRouter } from "@router/useRouter";
import { GlobalLayers } from "@timeline/Layers";
import { useEffect, useState } from "react";
import { DemoName, isJsonDemo, loadJsonDemo } from "./demoLoader";
import { SavedDemo } from "./demoTypes";

interface Options {
  /** Title of the dialog that confirms replacing the current timeline. */
  confirmLabel: string;

  /** Label of the button that replaces the current timeline. */
  okLabel: string;

  /** What will replace the current timeline. Used to start a sentence, like "Opening a demo". */
  action: string;

  /** Notification to show once the demo is open. */
  doneNote: string;
}

/**
 * Loads a demo and handles opening it in the timeline.
 *
 * @param demoName Demo to load.
 * @param options Text to use when opening.
 * @returns The demo, which is null until loaded. A function to open it, which asks first if that
 *   would lose changes. And the confirmation dialog, which the caller must render. Don't render it
 *   inside a button, since React events bubble through portals.
 */
export function useDemo(demoName: DemoName, { confirmLabel, okLabel, action, doneNote }: Options) {
  const { sendNote } = useNoteApi();
  const { gotoTimeline } = useRouter();
  const { setIsRepeat } = usePreviewApi();

  const [demo, setDemo] = useState<SavedDemo | null>(null);
  const [isConfirm, setIsConfirm] = useState(false);

  const [, setPreviewGraphic] = useSetting("previewGraphic", "astro");
  const [, setPreviewText] = useSetting("previewText", DefaultPreviewText);
  const [, setPreviewDurationTime] = useSetting("previewDurationTime", 1);
  const [, setPreviewDurationUnit] = useSetting("previewDurationUnit", "s");
  const [, setMaxY] = useSetting("maxY", 110);

  useEffect(
    function loadOnMount() {
      let isCurrent = true;

      loadJsonDemo(demoName)
        .then((loaded) => {
          if (isCurrent) setDemo(loaded);
        })
        // Not fatal. We'll try again and show an error if they open it
        .catch((e) => console.error("Failed to preload demo file", e));

      return () => {
        isCurrent = false;
      };
    },
    [demoName]
  );

  async function replaceTimeline() {
    const demo = await loadJsonDemo(demoName);

    if (demo.previewGraphic) {
      setPreviewGraphic(demo.previewGraphic);
    }

    if (demo.previewText) {
      setPreviewText(demo.previewText);
    }

    if (demo.previewDurationTime && demo.previewDurationUnit) {
      setPreviewDurationTime(demo.previewDurationTime);
      setPreviewDurationUnit(demo.previewDurationUnit);
    }

    if (demo.maxY) {
      setMaxY(demo.maxY);
    }

    setIsRepeat(demo.repeat === true);

    sendNote(doneNote, 4000);

    GlobalLayers.replaceLayers(structuredClone(demo.layers));
    gotoTimeline({ playDemo: true });
  }

  async function openDemo() {
    try {
      // Must be loaded before checking if the current timeline is an unchanged demo
      await loadJsonDemo(demoName);

      // Convert to JSON for easy compare. Not that efficient though.
      if (!isJsonDemo(GlobalLayers.asJson())) {
        setIsConfirm(true);
        return;
      }

      await replaceTimeline();
    } catch (e) {
      console.error("Failed to load demo file", e);
      window.alert(
        `This demo is missing. This web page might be out-of-date.\n\nReload this page and try again.`
      );
    }
  }

  const confirmDialog = isConfirm && (
    <Confirm
      label={confirmLabel}
      okLabel={okLabel}
      open={isConfirm}
      onOk={replaceTimeline}
      onClose={() => setIsConfirm(false)}
    >
      <p>
        {action} will replace your current timeline. <br /> You cannot undo this.
      </p>
    </Confirm>
  );

  return { demo, openDemo, confirmDialog } as const;
}
