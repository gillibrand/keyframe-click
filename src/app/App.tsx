import { HelpPanel } from "@components/HelpPanel";
import { useRouter } from "@router/useRouter";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { Banner } from "./Banner";
import { isDevMode, isKeyboardHandler, isModalOpen } from "@util";
import { NoteList } from "@components/note";
import { PreviewProvider } from "./PreviewProvider";
import { HelpContext } from "./useHelp";
import { Analytics } from "@vercel/analytics/react";

export function App() {
  const { Page } = useRouter();

  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isHelpRendered, setIsHelpRendered] = useState(false);

  const helpApi = useMemo(
    () => ({
      openHelp() {
        setIsHelpRendered(true);
        setIsHelpOpen(true);
      },
    }),
    []
  );

  const handleWillCloseHelp = useCallback(() => {
    setIsHelpOpen(false);
  }, []);

  const handleDidCloseHelp = useCallback(() => {
    setIsHelpRendered(false);
  }, []);

  useEffect(() => {
    function toggleHelp(e: KeyboardEvent) {
      switch (e.key) {
        case "?":
          if (isKeyboardHandler(e.target) || isModalOpen()) return;

          setIsHelpOpen((prevOpen) => {
            if (prevOpen === true) {
              return false;
            } else {
              setIsHelpRendered(true);
              return true;
            }
          });
          break;

        case "Escape":
          setIsHelpOpen(false);
          break;
      }
    }

    document.body.addEventListener("keydown", toggleHelp);

    return () => {
      document.body.removeEventListener("keydown", toggleHelp);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col space-y-4 pb-4">
      <Banner />
      <NoteList />
      <Suspense fallback={"..."}>
        <PreviewProvider>
          <HelpContext.Provider value={helpApi}>
            <Page />
          </HelpContext.Provider>
        </PreviewProvider>
      </Suspense>
      {!isDevMode && <Analytics />}
      {isHelpRendered && (
        <HelpPanel
          open={isHelpOpen}
          willClose={handleWillCloseHelp}
          didClose={handleDidCloseHelp}
        />
      )}
    </div>
  );
}
