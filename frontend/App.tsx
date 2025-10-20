import { useWallet } from "@aptos-labs/wallet-adapter-react";
import Login from "./pages/login";
import Navbar from "./pages/Navbar";

function App() {
  const { connected } = useWallet();

  return (
    <>
      {connected ? (
        <>
          <Navbar />
        </>
      ) : (
        <Login />
      )}
    </>
  );
}

export default App;
