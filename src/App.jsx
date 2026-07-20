// import { BrowserRouter } from "react-router-dom";

// import Footer from "./components/layout/footer";
// import Header from "./components/layout/header";
// import AppRoutes from "./routes/AppRoutes";

// function App() {

//   return (
//     <BrowserRouter>

//       <Header />

//       <AppRoutes />

//       <Footer />

//     </BrowserRouter>
//   );
// }

// export default App;

import Footer from "./components/layout/footer";
import Header from "./components/layout/header";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
      <Header />
      <AppRoutes />
      <Footer />
    </>
  );
}

export default App;