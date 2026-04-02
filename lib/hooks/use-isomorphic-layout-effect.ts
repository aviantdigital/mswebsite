import { useEffect, useLayoutEffect } from 'react'

// Use useLayoutEffect in the browser, and useEffect on the server
// This prevents hydration warnings when using layout effects with SSR
export const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect 