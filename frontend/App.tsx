import { useWallet } from "@aptos-labs/wallet-adapter-react";
// Internal Components
import {  CardHeader, CardTitle } from "./components/ui/card";
import { Header } from "./components/Header";
function App() {
  const { connected } = useWallet();

  return (
    <>
      <Header />
      <div className="flex items-center justify-center flex-col">
        {connected ? (
          <>
           
          </>
        ) : (
          <CardHeader>
            <CardTitle>To get started Connect a wallet</CardTitle>
          </CardHeader>
        )}
      </div>
    </>
  );
}

export default App;
