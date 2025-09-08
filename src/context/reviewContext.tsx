import { createContext, useState, type ReactNode } from "react";

interface ReviewContextType {
  appId: string;
  setAppId: (id: string) => void;
  name: string;
  setName: (name: string) => void;
  description: string;
  setDescription: (desc: string) => void;
}

export const ReviewContext = createContext<ReviewContextType>({
  appId: "",
  setAppId: () => {},
  name: "Chat GPT",
  setName: () => {},
  description: "The official app by OpenAI",
  setDescription: () => {},
});

interface ReviewContextProviderProps {
  children: ReactNode;
}

/**
 * Provides ReviewContext to children with state and setters for appId, name, and description.
 *
 * @param props - Provider props
 * @param props.children - Child components consuming the context
 *
 * @returns JSX.Element wrapping children with context
 *
 * @example
 * <ReviewContextProvider>
 *   <App />
 * </ReviewContextProvider>
 */

export const ReviewContextProvider = ({
  children,
}: ReviewContextProviderProps) => {
  // Obtain the appId from the URL, then use it to fetch other values via API and apply them to state
  const [appId, setAppId] = useState("");
  const [name, setName] = useState("Chat GPT");
  const [description, setDescription] = useState("The official app by OpenAI");

  return (
    <ReviewContext.Provider
      value={{ appId, setAppId, name, setName, description, setDescription }}
    >
      {children}
    </ReviewContext.Provider>
  );
};
