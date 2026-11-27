import { useCallback, useEffect, useState } from 'react'

export function useCountdown(initialSeconds = 0) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)

  useEffect(() => {
    if (secondsLeft <= 0) return
    const timer = window.setTimeout(() => setSecondsLeft((seconds) => seconds - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [secondsLeft])

  const restart = useCallback((seconds: number) => setSecondsLeft(seconds), [])

  return { secondsLeft, isRunning: secondsLeft > 0, restart }
}
