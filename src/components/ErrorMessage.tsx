type Props = {
    message: string
}

function ErrorMessage({ message }: Props) {
    return <p className="error-message" role="alert">{message}</p>
}
export default ErrorMessage