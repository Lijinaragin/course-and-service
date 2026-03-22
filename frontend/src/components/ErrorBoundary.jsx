import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: "40px", textAlign: "center" }}>
          <h2 style={{ color: "#dc2626", marginBottom: "12px" }}>Something went wrong</h2>
          <pre style={{ background: "#fef2f2", padding: "16px", borderRadius: "8px", textAlign: "left", fontSize: "13px", color: "#991b1b", overflowX: "auto" }}>
            {this.state.error.message}
          </pre>
          <button onClick={() => window.location.reload()}
            style={{ marginTop: "16px", padding: "10px 24px", background: "#7c3aed", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer" }}>
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
