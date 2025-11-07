import { useState, useEffect } from "react";
import { SystemCard } from "./SystemCard";
import { TokenDisplay } from "./TokenDisplay";
import { FlowStep } from "./FlowStep";
import { AuthForm } from "./AuthForm";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { RefreshCw, Play, Square, ArrowRight } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface FlowState {
  currentStep: number;
  systemStates: {
    app: "idle" | "processing" | "success" | "error";
    identityServer: "idle" | "processing" | "success" | "error";
    portal: "idle" | "processing" | "success" | "error";
  };
  tokens: {
    requestToken?: string;
    accessToken?: string;
    idToken?: string;
    sessionToken?: string;
  };
  showAuthForm: boolean;
  isRunning: boolean;
}

const flowSteps = [
  {
    title: "App generates request token",
    description: "App creates a token requesting Portal login access",
    from: "App",
    to: "Identity Server",
    details: "POST /oauth/request-token { client_id: 'portal-app', scope: 'portal:login' }"
  },
  {
    title: "Identity Server validates request",
    description: "Verifies App token and permissions for Portal access",
    from: "Identity Server",
    to: "Identity Server",
    details: "Validating client credentials and requested scopes..."
  },
  {
    title: "Redirect to Portal login",
    description: "Identity Server forwards validated request to Portal",
    from: "Identity Server",
    to: "Portal",
    details: "GET /portal/login?request_token=eyJ0eXAiOiJKV1QiLCJh..."
  },
  {
    title: "Portal triggers Identity Server login",
    description: "Portal redirects user to Identity Server for authentication",
    from: "Portal",
    to: "Identity Server",
    details: "GET /auth/login?redirect_uri=portal.company.com/callback"
  },
  {
    title: "User authenticates",
    description: "User provides credentials and completes MFA if required",
    from: "User",
    to: "Identity Server",
    details: "Username/password + MFA verification"
  },
  {
    title: "Identity Server issues tokens",
    description: "Creates access and ID tokens for authenticated user",
    from: "Identity Server",
    to: "Portal",
    details: "Issuing JWT tokens with user claims and permissions"
  },
  {
    title: "Portal validates and grants access",
    description: "Portal verifies tokens and creates user session",
    from: "Portal",
    to: "Portal Dashboard",
    details: "Token validation successful, creating user session"
  }
];

export function OAuthFlowDashboard() {
  const [flowState, setFlowState] = useState<FlowState>({
    currentStep: 0,
    systemStates: {
      app: "idle",
      identityServer: "idle",
      portal: "idle"
    },
    tokens: {},
    showAuthForm: false,
    isRunning: false
  });

  const generateMockToken = (type: string) => {
    const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = btoa(JSON.stringify({
      sub: "user123",
      iss: "identity-server",
      aud: type === "request" ? "portal-app" : "portal",
      exp: Math.floor(Date.now() / 1000) + 3600,
      iat: Math.floor(Date.now() / 1000),
      scope: type === "request" ? "portal:login" : "portal:access"
    }));
    const signature = btoa("mock-signature-" + Math.random().toString(36).substring(7));
    return `${header}.${payload}.${signature}`;
  };

  const runFlowStep = async (step: number) => {
    switch (step) {
      case 0: // App generates request token
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, app: "processing" }
        }));
        await new Promise(resolve => setTimeout(resolve, 1500));
        const requestToken = generateMockToken("request");
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, app: "success" },
          tokens: { ...prev.tokens, requestToken }
        }));
        toast.success("Request token generated");
        break;

      case 1: // Identity Server validates
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, identityServer: "processing" }
        }));
        await new Promise(resolve => setTimeout(resolve, 2000));
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, identityServer: "success" }
        }));
        toast.success("Request validated successfully");
        break;

      case 2: // Redirect to Portal
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, portal: "processing" }
        }));
        await new Promise(resolve => setTimeout(resolve, 1000));
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, portal: "success" }
        }));
        toast.info("Redirected to Portal");
        break;

      case 3: // Portal triggers login
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, identityServer: "processing" }
        }));
        await new Promise(resolve => setTimeout(resolve, 1000));
        setFlowState(prev => ({
          ...prev,
          showAuthForm: true,
          systemStates: { ...prev.systemStates, identityServer: "success" }
        }));
        toast.info("Login form presented");
        break;

      case 4: // User authenticates (handled by form)
        break;

      case 5: // Issue tokens
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, identityServer: "processing" }
        }));
        await new Promise(resolve => setTimeout(resolve, 2000));
        const accessToken = generateMockToken("access");
        const idToken = generateMockToken("id");
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, identityServer: "success" },
          tokens: { ...prev.tokens, accessToken, idToken }
        }));
        toast.success("Tokens issued successfully");
        break;

      case 6: // Portal grants access
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, portal: "processing" }
        }));
        await new Promise(resolve => setTimeout(resolve, 1500));
        const sessionToken = generateMockToken("session");
        setFlowState(prev => ({
          ...prev,
          systemStates: { ...prev.systemStates, portal: "success" },
          tokens: { ...prev.tokens, sessionToken }
        }));
        toast.success("Access granted! User logged into Portal");
        break;
    }
  };

  const handleAuthSubmit = async (credentials: any) => {
    toast.info("Authenticating user...");
    await new Promise(resolve => setTimeout(resolve, 2000));
    setFlowState(prev => ({ ...prev, showAuthForm: false }));
    toast.success("Authentication successful");
    
    // Continue with token issuance
    setTimeout(() => {
      setFlowState(prev => ({ ...prev, currentStep: 5 }));
    }, 500);
  };

  const startFlow = async () => {
    setFlowState(prev => ({ ...prev, isRunning: true, currentStep: 0 }));
    
    for (let i = 0; i < flowSteps.length; i++) {
      if (i === 4) { // Auth step
        setFlowState(prev => ({ ...prev, currentStep: i }));
        await runFlowStep(3); // Show auth form
        return; // Wait for user to authenticate
      }
      
      setFlowState(prev => ({ ...prev, currentStep: i }));
      await runFlowStep(i);
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    setFlowState(prev => ({ ...prev, isRunning: false }));
  };

  const resetFlow = () => {
    setFlowState({
      currentStep: 0,
      systemStates: {
        app: "idle",
        identityServer: "idle",
        portal: "idle"
      },
      tokens: {},
      showAuthForm: false,
      isRunning: false
    });
    toast.info("Flow reset");
  };

  useEffect(() => {
    if (flowState.currentStep === 5 && !flowState.showAuthForm) {
      const continueFlow = async () => {
        await runFlowStep(5); // Issue tokens
        await new Promise(resolve => setTimeout(resolve, 500));
        setFlowState(prev => ({ ...prev, currentStep: 6 }));
        await runFlowStep(6); // Grant access
        setFlowState(prev => ({ ...prev, isRunning: false }));
      };
      continueFlow();
    }
  }, [flowState.currentStep, flowState.showAuthForm]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl">OAuth Flow Visualization</h1>
          <p className="text-muted-foreground">
            Interactive demonstration of App → Identity Server → Portal authentication flow
          </p>
          <div className="flex justify-center gap-2">
            <Button onClick={startFlow} disabled={flowState.isRunning} className="flex items-center gap-2">
              <Play className="w-4 h-4" />
              Start Flow
            </Button>
            <Button variant="outline" onClick={resetFlow} className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Reset
            </Button>
          </div>
        </div>

        {/* Systems Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SystemCard title="App" status={flowState.systemStates.app}>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Initiates the authentication flow by requesting Portal access
              </p>
              <Badge variant="outline">Client Application</Badge>
            </div>
          </SystemCard>

          <SystemCard title="Identity Server" status={flowState.systemStates.identityServer}>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Validates requests, handles authentication, and issues tokens
              </p>
              <Badge variant="outline">OAuth Provider</Badge>
            </div>
          </SystemCard>

          <SystemCard title="Portal" status={flowState.systemStates.portal}>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Protected resource that requires authentication to access
              </p>
              <Badge variant="outline">Resource Server</Badge>
            </div>
          </SystemCard>
        </div>

        {/* Authentication Form Modal */}
        {flowState.showAuthForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <AuthForm
                onSubmit={handleAuthSubmit}
                isLoading={false}
                requireMFA={true}
              />
            </div>
          </div>
        )}

        {/* Main Content Tabs */}
        <Tabs defaultValue="flow" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="flow">Flow Steps</TabsTrigger>
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
            <TabsTrigger value="sequence">Sequence</TabsTrigger>
          </TabsList>

          <TabsContent value="flow" className="space-y-4">
            <div className="grid gap-4">
              {flowSteps.map((step, index) => (
                <FlowStep
                  key={index}
                  step={index + 1}
                  title={step.title}
                  description={step.description}
                  from={step.from}
                  to={step.to}
                  details={step.details}
                  status={
                    index < flowState.currentStep
                      ? "completed"
                      : index === flowState.currentStep
                      ? "active"
                      : "pending"
                  }
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tokens" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {flowState.tokens.requestToken && (
                <TokenDisplay
                  title="Request Token"
                  token={flowState.tokens.requestToken}
                  type="request"
                />
              )}
              {flowState.tokens.accessToken && (
                <TokenDisplay
                  title="Access Token"
                  token={flowState.tokens.accessToken}
                  type="access"
                />
              )}
              {flowState.tokens.idToken && (
                <TokenDisplay
                  title="ID Token"
                  token={flowState.tokens.idToken}
                  type="id"
                />
              )}
              {flowState.tokens.sessionToken && (
                <TokenDisplay
                  title="Session Token"
                  token={flowState.tokens.sessionToken}
                  type="session"
                />
              )}
            </div>
          </TabsContent>

          <TabsContent value="sequence" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Sequence Diagram</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-20 text-center font-semibold">App</div>
                    <ArrowRight className="w-4 h-4" />
                    <div className="w-32 text-center font-semibold">Identity Server</div>
                    <div className="flex-1 text-xs text-muted-foreground">
                      POST /oauth/request &#123; client_id, scope &#125;
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-20"></div>
                    <div className="w-4"></div>
                    <div className="w-32 text-center">validate request</div>
                    <div className="flex-1 text-xs text-muted-foreground">
                      Check client credentials &amp; scope
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-20"></div>
                    <div className="w-4"></div>
                    <div className="w-32 text-center font-semibold">Portal</div>
                    <ArrowRight className="w-4 h-4" />
                    <div className="flex-1 text-xs text-muted-foreground">
                      Redirect to /portal/login?token=...
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-20"></div>
                    <div className="w-4"></div>
                    <div className="w-32"></div>
                    <ArrowRight className="w-4 h-4" />
                    <div className="w-32 text-center font-semibold">Identity Server</div>
                    <div className="flex-1 text-xs text-muted-foreground">
                      GET /auth/login?redirect_uri=...
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-20 text-center font-semibold">User</div>
                    <ArrowRight className="w-4 h-4" />
                    <div className="w-32"></div>
                    <div className="w-4"></div>
                    <div className="w-32 text-center">authenticate</div>
                    <div className="flex-1 text-xs text-muted-foreground">
                      username/password + MFA
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-20"></div>
                    <div className="w-4"></div>
                    <div className="w-32"></div>
                    <div className="w-4"></div>
                    <div className="w-32 text-center">issue tokens</div>
                    <div className="flex-1 text-xs text-muted-foreground">
                      Generate JWT access &amp; ID tokens
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-20"></div>
                    <div className="w-4"></div>
                    <div className="w-32 text-center font-semibold">Portal</div>
                    <div className="w-4"></div>
                    <div className="w-32 text-center">validate & session</div>
                    <div className="flex-1 text-xs text-muted-foreground">
                      Verify tokens &amp; create user session
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}