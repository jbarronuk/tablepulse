import { ErrorBoundary, type FallbackProps } from 'react-error-boundary'
import { useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'

function Fallback({ error, resetErrorBoundary }: FallbackProps) {
    console.error(error)
    return (
        <div>
            <p>Something went wrong on this page.</p>
            <button onClick={resetErrorBoundary}>Try again</button>
        </div>
    )
}

function PageBoundary({ children }: { children: ReactNode }) {
    const location = useLocation()
    return (
        <ErrorBoundary FallbackComponent={Fallback} resetKeys={[location.pathname]}>
            {children}
        </ErrorBoundary>
    )
}

export default PageBoundary