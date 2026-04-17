import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import ThankYou from "./pages/ThankYou"

const App = () => {
  return (
    <>
    <main className="bg-[#131518] w-full h-screen flex justify-center items-center">
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="thank-you" element={<ThankYou />}/>
    </Routes>
    </main>
    
    </>
  )
}

export default App
