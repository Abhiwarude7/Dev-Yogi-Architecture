import Home from "./pages/Home.jsx";
import { BrowserRouter } from "react-router-dom";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <BrowserRouter>
      <Home />
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;
