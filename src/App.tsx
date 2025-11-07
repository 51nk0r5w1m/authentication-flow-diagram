import { OAuthFlowDashboard } from "./components/OAuthFlowDashboard";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <div className="size-full">
      <OAuthFlowDashboard />
      <Toaster />
    </div>
  );
}