import AdminProvider from "./contexts/AdminContext";
import AntContext from "./contexts/AntContext";
import Rotas from "./routes/Rotas";

const App = () => {
  return (
    <>
      <AntContext>
        <AdminProvider>
          <Rotas />
        </AdminProvider>
      </AntContext>

    </>
  );
}

export default App;