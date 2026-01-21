import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="d-flex">
        <div style={{ width: "220px" }}>
          <Sidebar />
        </div>
        <div className="flex-grow-1 p-3 bg-light min-vh-100">
          <AppRoutes />
        </div>
      </div>
    </>
  );
};

export default App;
