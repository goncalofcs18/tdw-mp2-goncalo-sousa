import { Component, type ErrorInfo, type ReactNode } from 'react'
import ErrorState from './ErrorState'

interface Props {
  children: ReactNode
}

interface State {
  error: Error | null
}

// Apanha erros de renderização; erros de pedidos à API são tratados pelo TanStack Query.
// Quem o usa passa uma `key` (ex.: o URL) para limpar o erro ao navegar.
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <ErrorState
          message={`Ocorreu um erro inesperado: ${this.state.error.message}`}
          onRetry={() => this.setState({ error: null })}
        />
      )
    }
    return this.props.children
  }
}
