import DisplayUsers from "./pages/DisplayUsers";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DisplayUsers />} />
        </Routes>

        <ToastContainer />
      </BrowserRouter>
    </>
  );
}
export default App;
