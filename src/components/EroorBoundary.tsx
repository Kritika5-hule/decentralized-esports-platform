import React from "react";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
  errorMessage: string;
};

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: "",
    };
  }

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      errorMessage: error.message,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            background: "#0f172a",
            color: "white",
            padding: "40px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <h1>Frontend Crash Detected</h1>
          <p style={{ marginTop: "12px", color: "#fca5a5" }}>
            {this.state.errorMessage}
          </p>
          <p style={{ marginTop: "20px" }}>
            Iska matlab koi component render hote time break ho raha hai.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;