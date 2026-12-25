import { createContext, useContext } from "react";

export interface HelpApi {
  /** Opens the keyboard shortcuts panel. */
  openHelp: () => void;
}

export const HelpContext = createContext<HelpApi | undefined>(undefined);

/** @returns API to open the keyboard shortcuts panel from anywhere in the app. */
export function useHelp() {
  const context = useContext(HelpContext);
  if (!context) throw new Error("wrap in HelpContext");
  return context;
}
