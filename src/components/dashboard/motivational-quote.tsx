'use client';

import { getMotivationalPrompt } from '@/ai/flows/motivational-prompt';
import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export function MotivationalQuote() {
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMotivationalPrompt()
      .then((res) => {
        setQuote(res.prompt);
      })
      .catch((err) => {
        console.error('Failed to fetch motivational quote:', err);
        setQuote('Keep up the great work!');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground animate-pulse">
        <Sparkles className="h-4 w-4" />
        <p>Fetching a dose of motivation...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
      <Sparkles className="h-4 w-4 text-yellow-500" />
      <p className="italic">{quote}</p>
    </div>
  );
}
