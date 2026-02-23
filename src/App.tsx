import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardPage from "./pages/dashboard-page";
import LoginPage from "./pages/login-page";
import { PrivateRoute } from "./components/auth/private-route";
import { Layout } from "./pages/layout";
import { ROUTES } from "./lib/constan";
import { CreateProductPage, ProductPage } from "./pages/product-page";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<Navigate to="/login" replace />} />
        <Route path={ROUTES.PUBLIC.INDEX} element={<Navigate to="/login" />} />
        <Route path={ROUTES.PUBLIC.LOGIN} element={<LoginPage />} />

        {/* Proteksi semua route dalam PrivateRoute */}
        <Route element={<PrivateRoute />}>
          <Route
            path={ROUTES.AUTH.DASHBOARD}
            element={
              <Layout>
                <DashboardPage />
              </Layout>
            }
          />
          <Route
            path={ROUTES.AUTH.PRODUCT.HOME}
            element={
              <Layout>
                <ProductPage />
              </Layout>
            }
          />
          <Route
            path={ROUTES.AUTH.PRODUCT.CREATE}
            element={
              <Layout>
                <CreateProductPage />
              </Layout>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
