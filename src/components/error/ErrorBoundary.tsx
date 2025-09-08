import { Component, type ErrorInfo, type ReactNode } from "react";
import { Typography, Button, Paper } from "@mui/material";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Catches JavaScript errors in child components and shows a fallback UI.
 *
 * @param {Object} props
 * @param {ReactNode} props.children - Components to monitor.
 * @param {ReactNode} [props.fallback] - Custom UI when an error occurs.
 *
 * @example
 * <ErrorBoundary>
 *   <ChildComponent />
 * </ErrorBoundary>
 */

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <Paper
            elevation={3}
            sx={{
              p: 3,
              mt: 2,
              textAlign: "center",
              bgcolor: "error.light",
              color: "error.contrastText",
            }}
          >
            <Typography variant="h6" gutterBottom>
              Something went wrong.
            </Typography>
            <Typography variant="body2" gutterBottom>
              {this.state.error?.message}
            </Typography>
            <Button
              variant="contained"
              color="error"
              onClick={this.handleReload}
            >
              Try Again
            </Button>
          </Paper>
        )
      );
    }

    return this.props.children;
  }
}
