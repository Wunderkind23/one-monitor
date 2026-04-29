import NIP from "./components/monitoring-module/NIP.jsx";
import BulkPayments from "./components/monitoring-module/BulkPayments.jsx";
import BillsPaymentConv from "./components/monitoring-module/BillsPaymentConv.jsx";
import BillsPaymentTAB from "./components/monitoring-module/BillsPaymentTAB.jsx";
import ProductsConv3 from "./components/monitoring-module/ProductsConv3.jsx";
import ProductsConv2 from "./components/monitoring-module/ProductsConv2.jsx";
import ProductsConv1 from "./components/monitoring-module/ProductsConv1.jsx";
import ProductsTAB1 from "./components/monitoring-module/ProductsTAB1.jsx";
import ProductsTAB2 from "./components/monitoring-module/ProductsTAB2.jsx";
import NotificationsConv from "./components/monitoring-module/NotificationsConv.jsx";
import NotificationsTAB from "./components/monitoring-module/NotificationsTAB.jsx";
import Outward from "./components/monitoring-module/Outward.jsx";
import Inward from "./components/monitoring-module/Inward.jsx";
import FintechNotf from "./components/monitoring-module/FintechNotf.jsx";
import IntrabankConv from "./components/monitoring-module/IntrabankConv.jsx";
import IntrabankTAB from "./components/monitoring-module/IntrabankTAB.jsx";
import ProductsTP from "./components/monitoring-module/ProductsTP.jsx";
import OneTokenPage from "./components/OneToken.jsx";
import LoginPage from "./components/Login.jsx";
import NotFound from "./components/NotFound.jsx";
import Construction from "./components/Construction.jsx";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth.jsx";
import "./App.css";
import { ServiceStatus } from "./components/service-status-module/ServiceStatus.jsx";
import { SideBarComponent } from "./components/middleware.jsx";
import IncidentManagement from "./components/incident-module/incident-module/IncidentMgt.jsx";

function App() {
  return (
    <>
      <div>
        <BrowserRouter basename={"/one-monitor-v2"}>
          <AuthProvider>
            <SideBarComponent />
            <Routes>
              <Route path="*" Component={NotFound} />
              <Route path="/communication" Component={Construction} />
              <Route path="/" Component={LoginPage} />
              <Route
                path="/validate-token/:loginSessionParam"
                Component={OneTokenPage}
              />
              <Route path="/monitoring/home-page" Component={NIP} />
              <Route path="/monitoring/nip-inward" Component={Inward} />
              <Route path="/monitoring/nip-outward" Component={Outward} />
              <Route
                path="/monitoring/bulk-payments"
                Component={BulkPayments}
              />
              <Route
                path="/monitoring/intrabank-conv"
                Component={IntrabankConv}
              />
              <Route
                path="/monitoring/intrabank-tab"
                Component={IntrabankTAB}
              />
              <Route
                path="/monitoring/products-conv-1"
                Component={ProductsConv1}
              />
              <Route
                path="/monitoring/products-conv-2"
                Component={ProductsConv2}
              />
              <Route
                path="/monitoring/products-conv-3"
                Component={ProductsConv3}
              />
              <Route
                path="/monitoring/products-tab-1"
                Component={ProductsTAB1}
              />
              <Route
                path="/monitoring/products-tab-2"
                Component={ProductsTAB2}
              />
              <Route
                path="/monitoring/bills-payment-conv"
                Component={BillsPaymentConv}
              />
              <Route
                path="/monitoring/bills-payment-tab"
                Component={BillsPaymentTAB}
              />
              <Route
                path="/monitoring/notifications-conv"
                Component={NotificationsConv}
              />
              <Route
                path="/monitoring/notifications-tab"
                Component={NotificationsTAB}
              />
              <Route
                path="/monitoring/fintech-notifications"
                Component={FintechNotf}
              />
              <Route path="/monitoring/third-party" Component={ProductsTP} />
              {/* Service Status Module */}
              <Route path="/service-status" Component={ServiceStatus} />
              {/* Incident Management Module */}
              <Route path="/incidents" Component={IncidentManagement} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
