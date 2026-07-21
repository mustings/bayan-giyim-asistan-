import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: { componentStack: string }) {
    console.error("Beklenmeyen arayuz hatasi:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-ink text-cream px-4">
          <p className="font-display text-2xl">Bir şeyler ters gitti</p>
          <p className="text-muted text-sm max-w-sm text-center">
            Beklenmeyen bir hata oluştu. Sayfayı yenilemeyi deneyin.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="bg-gold text-ink font-medium rounded-md px-4 py-2 mt-2 hover:bg-gold-soft transition-colors"
          >
            Sayfayı Yenile
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
