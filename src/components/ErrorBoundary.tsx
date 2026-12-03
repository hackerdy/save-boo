import { Component, ReactNode } from 'react';

// Last resort: if rendering throws, show a readable message with a reload button instead of a blank page.
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(err: unknown) { console.error('Save Boo crashed', err); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div style={{ font: '16px/1.5 system-ui, sans-serif', color: '#eee', background: '#0a0820', minHeight: '100vh', padding: 24, boxSizing: 'border-box' }}>
        <h1 style={{ margin: '0 0 8px' }}>Save Boo hit a snag</h1>
        <p>Something went wrong. Reloading usually fixes it.</p>
        <button onClick={() => location.reload()}>Reload</button>
      </div>
    );
  }
}
