export const toMessage = (err: unknown) => {
    if (err instanceof Error) return err.message
    if (typeof err === 'object' && err !== null && 'message' in err) return String(err.message)
    return String(err)
}