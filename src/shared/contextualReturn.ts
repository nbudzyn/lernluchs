import { createContext, useContext } from "react";

// A surrounding area can own the way back. Nested areas show that return
// instead of their own, so only one return is ever visible.
export type ContextualReturn = {
  readonly label: string;
  readonly returnTo: () => void;
};

const contextualReturn = createContext<ContextualReturn | undefined>(undefined);

export const ContextualReturnProvider = contextualReturn.Provider;

export function useContextualReturn() {
  return useContext(contextualReturn);
}
