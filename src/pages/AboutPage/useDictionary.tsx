import { useEffect, useState } from "react";

interface DictionaryEntry {
  word: string;
  phonetics: { text: string; audio: string }[];
  meanings: { partOfSpeech: string; definitions: { definition: string }[] }[];
}

export function useDictionary(word: string) {
  const [data, setData] = useState<DictionaryEntry[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!word) return;

    setLoading(true);
    setError(null);

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
      .then((response) => {
        if (!response.ok) throw new Error("Network respons failed");
        return response.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })

      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [word]);

  return { data, loading, error };
}

export default useDictionary;
