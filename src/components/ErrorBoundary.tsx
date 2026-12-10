import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
  isQuota: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '', isQuota: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const raw = error?.message || 'An unexpected error occurred.';
    let friendly = raw;
    let isQuota = raw.toLowerCase().includes('quota exceeded');

    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.error === 'string') {
        isQuota = parsed.error.toLowerCase().includes('quota exceeded');
        if (isQuota) {
          friendly =
            'Daily database quota has been reached. Quotas reset at midnight Pacific time.';
        } else if (parsed.error.toLowerCase().includes('permission')) {
          friendly =
            'You do not have permission to perform this action. Please sign in with a verified account and try again.';
        } else {
          friendly = parsed.error;
        }
      }
    } catch {
      // Non-JSON error message
    }

    return { hasError: true, message: friendly, isQuota };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg)] text-[var(--ink)]">
          <div className="max-w-lg w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-lg">
            <h2 className="text-xl font-extrabold mb-2">
              {this.state.isQuota ? 'Database Quota Reached' : 'Something went wrong'}
            </h2>
            <p className="text-sm text-[var(--muted)] mb-5 leading-relaxed">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '', isQuota: false });
                window.location.reload();
              }}
              className="btn"
            >
              Reload E-Waste Link
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
