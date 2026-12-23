// import ShutdownPage from "./components/shutdown/ShutdownPage";
import { OfflineProvider } from "./context/OfflineContext";
import { TripProvider } from "./context/TripContext";
import AlarmListener from "./components/alarm-listener/AlarmListener";
import FcmBootstrap from "./components/fcm-bootstrap/FcmBootstrap";
import OfflineBanner from "./components/offline/OfflineBanner";
import AppRouter from "./router";

export default function App() {
  // return <ShutdownPage />;
  return (
    <OfflineProvider>
      <TripProvider>
        <AlarmListener>
          <FcmBootstrap />
          <OfflineBanner />
          <AppRouter />
        </AlarmListener>
      </TripProvider>
    </OfflineProvider>
  );
}
