import "../styles/index.js";

import Topbar from "./components/layout/Topbar.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import AppRouter from "./router/AppRouter.jsx";

function App() {
  return (
    <>
      <div className="webpanel">
        <Topbar />
        <div className="layout-body">
          <Sidebar />
          <main className="main">
            <div className="main-content">
              <AppRouter />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default App;
