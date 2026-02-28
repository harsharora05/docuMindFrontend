import { useState } from "react";
import { ToastContainer } from "react-toastify";
import Chat from "./pages/chat";
import Upload from "./pages/upload";

type AppStep = "upload" | "chat";

function App() {
  const [step, setStep] = useState<AppStep>("upload");

  return (
    <>
      {step === "upload" ? (
        <Upload onIndexingFinished={() => setStep("chat")} />
      ) : (
        <Chat />
      )}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        draggable
        theme="dark"
      />
    </>
  );
}

export default App;