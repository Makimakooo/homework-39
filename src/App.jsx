import Counter from "./components/counter";
import Greeting from "./components/greeting";
import СlassCounter from "./components/СlassCounter";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>React Vite Project</h1>
      <Greeting name="Владислав" />
      <Counter />
      <СlassCounter />
    </div>
  );
}

export default App;