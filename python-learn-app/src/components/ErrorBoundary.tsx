import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "./ui";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("PyQuest crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="error-boundary" role="alert">
        <div className="error-boundary-card">
          <span className="error-code">Traceback (most recent call last)</span>
          <h1>Something raised an unexpected exception</h1>
          <p>
            Your progress is saved locally. Reload the screen to continue where
            you left off.
          </p>
          <pre>{this.state.error.message}</pre>
          <div className="error-actions">
            <Button
              icon="refresh"
              onClick={() => {
                this.setState({ error: null });
                window.location.reload();
              }}
            >
              Reload PyQuest
            </Button>
            <Button
              variant="secondary"
              icon="home"
              onClick={() => {
                window.location.hash = "";
                window.location.href = import.meta.env.BASE_URL || "/";
              }}
            >
              Go home
            </Button>
          </div>
        </div>
      </div>
    );
  }
}
