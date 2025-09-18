import { ProductSelection } from "./components/ProductSelection";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./App.css";

function App() {
  return (
    <ErrorBoundary>
      <div className="app">
        <ProductSelection />
      </div>
    </ErrorBoundary>
  );
}

export default App;
