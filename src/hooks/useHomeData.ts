import { useEffect, useState } from 'react';
import { fetchHomeData, type HomeData } from '@/services/homeService';

export function useHomeData() {
  const [data, setData] = useState<HomeData | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;
    fetchHomeData()
      .then((d) => active && setData(d))
      .catch((e: Error) => active && setError(e));
    return () => {
      active = false;
    };
  }, []);

  return { data, error, loading: !data && !error };
}
