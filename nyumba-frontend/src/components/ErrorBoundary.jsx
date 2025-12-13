import React from 'react';
import { FaExclamationTriangle } from 'react-icons/fa';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Error Boundary caught:', error, errorInfo);
        this.setState({
            error,
            errorInfo
        });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="pt-24 pb-12 min-h-screen">
                    <div className="max-w-2xl mx-auto px-4">
                        <div className="bg-red-500/10 border border-red-500 rounded-lg p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <FaExclamationTriangle className="text-red-500 text-2xl" />
                                <h1 className="text-2xl font-bold text-red-500">Something went wrong</h1>
                            </div>
                            <p className="text-text-color mb-4">
                                This page encountered an unexpected error. Please try refreshing the page.
                            </p>
                            {this.state.error && (
                                <details className="mt-4 p-4 bg-bg-color rounded border border-border-color">
                                    <summary className="cursor-pointer font-mono text-sm text-subtle-text-color">
                                        Error Details (click to expand)
                                    </summary>
                                    <pre className="mt-2 text-xs text-red-400 overflow-auto">
                                        {this.state.error.toString()}
                                        {this.state.errorInfo && this.state.errorInfo.componentStack}
                                    </pre>
                                </details>
                            )}
                            <button
                                onClick={() => window.location.reload()}
                                className="mt-4 bg-accent-color text-white px-6 py-2 rounded hover:bg-accent-hover-color transition-colors"
                            >
                                Refresh Page
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
