import { useCallback, useState } from "react";

export default function useTranslate(): {
  isTranslating: boolean;
  translate: (text: string, targetLang?: string) => Promise<string>;
} {
  const [isTranslating, setIsTranslating] = useState<boolean>(false);

  const translate = useCallback(
    async (text: string, _targetLang = "en"): Promise<string> => {
      if (isTranslating) {
        return text;
      }
      setIsTranslating(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return text;
      } catch (error) {
        return text;
      } finally {
        setIsTranslating(false);
      }
    },
    [isTranslating]
  );

  return {
    isTranslating,
    translate,
  };
}
