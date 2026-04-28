import { useEffect, useState } from 'react'

export function useLoader(delay = 1200) {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), delay)
    return () => clearTimeout(t)
  }, [delay])
  return loaded
}
