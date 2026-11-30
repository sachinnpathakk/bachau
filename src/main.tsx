import React, { Component, ErrorInfo, ReactNode } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in bachau app:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#101b16] text-white flex flex-col items-center justify-center p-6 font-mono">
          <div className="max-w-md w-full bg-[#182821] border border-[#243c31] rounded-2xl p-6 shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-[#ff6b35] flex items-center justify-center mx-auto text-2xl font-bold">
              ₹
            </div>
            <h2 className="text-lg font-bold text-[#ff6b35]">bachau • Recovery Mode</h2>
            <p className="text-xs text-neutral-300">
              An unexpected cache state occurred. Click below to reset to clean defaults.
            </p>
            {this.state.error && (
              <pre className="text-[10px] bg-black/50 p-3 rounded-lg text-rose-400 overflow-x-auto text-left max-h-32">
                {this.state.error.message}
              </pre>
            )}
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="w-full py-2.5 rounded-xl bg-[#ff6b35] text-white font-bold text-xs hover:bg-[#e75b25] transition-colors cursor-pointer"
            >
              Reset Data & Refresh
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function mount() {
  const container = document.getElementById('root');
  if (!container) {
    console.error('Could not find #root element to mount bachau app');
    return;
  }
  ReactDOM.createRoot(container).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>,
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mount);
} else {
  mount();
}
