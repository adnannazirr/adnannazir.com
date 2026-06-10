'use client'

import { Component, type ReactNode, type ErrorInfo } from 'react'

interface Props {
  children: ReactNode
  /** Rendered instead of the experience tree if a client error is caught.
      Should include the raw page content so users always see something.    */
  fallback: ReactNode
}

interface State {
  hasError: boolean
}

/* Catches errors thrown by client components in the experience layer.
   Falls back to rendering page content without the animation runtime.    */
export class ExperienceBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (process.env.NODE_ENV === 'development') {
      console.error('[ExperienceBoundary] Experience layer failed — rendering content without animation:', error, info.componentStack)
    }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}
