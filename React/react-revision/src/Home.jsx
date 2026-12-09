import React from "react";
function Home() {
  return (
    <div>
      <ErrorBoundary>
        <Card />
      </ErrorBoundary>
    </div>
  );
}

function Card() {
  // throw new Error("Unexpected error.");

  return (
    <div
      style={{
        backgroundColor: "red",
        padding: 10,
        borderRadius: 20,
        margin: 10,
        color: "white",
      }}
    >
      {" "}
      Hi there
    </div>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Error caught:", error, info);
  }

  render() {
    return this.state.hasError ? (
      <div
        style={{
          backgroundColor: "red",
          padding: 10,
          borderRadius: 20,
          margin: 10,
          color: "white",
        }}
      >
        An unexpected error occurred!
      </div>
    ) : (
      this.props.children
    );
  }
}

export default Home;
