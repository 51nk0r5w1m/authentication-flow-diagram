import { SlidePresentation } from "./SlidePresentation";
import { Badge } from "./ui/badge";
import { ArrowRight, Shield, Key, CheckCircle, Lock, Server, UserCheck } from "lucide-react";

export function OAuthSlides() {
  const slides = [
    {
      title: "OAuth Flow Visualization",
      subtitle: "Authentication Architecture",
      content: (
        <div className="space-y-6">
          <p className="text-muted-foreground">
            Interactive demonstration of App → Identity Server → Portal authentication flow
          </p>
          <div className="grid grid-cols-3 gap-6 mt-8">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Server className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl">App</h3>
                <p className="text-sm text-muted-foreground">Client Application</p>
              </div>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl">Identity Server</h3>
                <p className="text-sm text-muted-foreground">OAuth Provider</p>
              </div>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Lock className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl">Portal</h3>
                <p className="text-sm text-muted-foreground">Resource Server</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 1: App generates request token",
      subtitle: "Token Generation",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-lg">
            <Badge className="bg-blue-500 text-white">App</Badge>
            <ArrowRight className="w-6 h-6 text-gray-400" />
            <Badge className="bg-purple-500 text-white">Identity Server</Badge>
          </div>
          <p className="text-muted-foreground">
            App creates a token requesting Portal login access
          </p>
          <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm">
            <div>POST /oauth/request-token</div>
            <div className="mt-2">&#123;</div>
            <div className="ml-4">"client_id": "portal-app",</div>
            <div className="ml-4">"scope": "portal:login"</div>
            <div>&#125;</div>
          </div>
          <div className="flex items-center gap-2 mt-6">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-muted-foreground">Request token generated successfully</span>
          </div>
        </div>
      ),
    },
    {
      title: "Step 2: Identity Server validates request",
      subtitle: "Request Validation",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-lg">
            <Badge className="bg-purple-500 text-white">Identity Server</Badge>
            <div className="text-2xl">🔍</div>
          </div>
          <p className="text-muted-foreground">
            Verifies App token and permissions for Portal access
          </p>
          <div className="space-y-4">
            <div className="border-l-4 border-purple-500 pl-6 py-2">
              <h4>Validation Steps:</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mt-2">
                <li>Verify client credentials</li>
                <li>Check requested scopes</li>
                <li>Validate token signature</li>
                <li>Confirm client authorization</li>
              </ul>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-6">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-muted-foreground">Request validated successfully</span>
          </div>
        </div>
      ),
    },
    {
      title: "Step 3: Redirect to Portal login",
      subtitle: "Request Forwarding",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-lg">
            <Badge className="bg-purple-500 text-white">Identity Server</Badge>
            <ArrowRight className="w-6 h-6 text-gray-400" />
            <Badge className="bg-green-500 text-white">Portal</Badge>
          </div>
          <p className="text-muted-foreground">
            Identity Server forwards validated request to Portal
          </p>
          <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm">
            <div>GET /portal/login?request_token=eyJ0eXAiOiJKV1QiLCJh...</div>
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm">
              The Portal receives the validated request token and prepares to initiate
              the authentication flow with the Identity Server.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Step 4: Portal triggers Identity Server login",
      subtitle: "Authentication Request",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-lg">
            <Badge className="bg-green-500 text-white">Portal</Badge>
            <ArrowRight className="w-6 h-6 text-gray-400" />
            <Badge className="bg-purple-500 text-white">Identity Server</Badge>
          </div>
          <p className="text-muted-foreground">
            Portal redirects user to Identity Server for authentication
          </p>
          <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm">
            <div>GET /auth/login?redirect_uri=portal.company.com/callback</div>
          </div>
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p>User is now on the Identity Server login page</p>
                <p className="text-sm text-muted-foreground">Ready to enter credentials</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 5: User authenticates",
      subtitle: "User Authentication",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-lg">
            <Badge className="bg-orange-500 text-white">User</Badge>
            <ArrowRight className="w-6 h-6 text-gray-400" />
            <Badge className="bg-purple-500 text-white">Identity Server</Badge>
          </div>
          <p className="text-muted-foreground">
            User provides credentials and completes MFA if required
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="border rounded-lg p-6 space-y-4">
              <h4>Login Form</h4>
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-sm text-muted-foreground">Username</label>
                  <div className="h-10 bg-gray-100 rounded border"></div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm text-muted-foreground">Password</label>
                  <div className="h-10 bg-gray-100 rounded border"></div>
                </div>
              </div>
            </div>
            <div className="border rounded-lg p-6 space-y-4">
              <h4>Multi-Factor Authentication</h4>
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-sm text-muted-foreground">6-digit code</label>
                  <div className="h-10 bg-gray-100 rounded border"></div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Enter the code from your authenticator app
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 6: Identity Server issues tokens",
      subtitle: "Token Issuance",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-lg">
            <Badge className="bg-purple-500 text-white">Identity Server</Badge>
            <ArrowRight className="w-6 h-6 text-gray-400" />
            <Badge className="bg-green-500 text-white">Portal</Badge>
          </div>
          <p className="text-muted-foreground">
            Creates access and ID tokens for authenticated user
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="border-l-4 border-blue-500 pl-6 py-4 bg-blue-50">
              <div className="flex items-center gap-2 mb-2">
                <Key className="w-5 h-5 text-blue-600" />
                <h4>Access Token</h4>
              </div>
              <p className="text-sm text-muted-foreground font-mono">
                eyJ0eXAiOiJKV1QiLCJh...
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Grants access to protected resources
              </p>
            </div>
            <div className="border-l-4 border-purple-500 pl-6 py-4 bg-purple-50">
              <div className="flex items-center gap-2 mb-2">
                <UserCheck className="w-5 h-5 text-purple-600" />
                <h4>ID Token</h4>
              </div>
              <p className="text-sm text-muted-foreground font-mono">
                eyJ0eXAiOiJKV1QiLCJh...
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Contains user identity information
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 7: Portal validates and grants access",
      subtitle: "Session Creation",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-lg">
            <Badge className="bg-green-500 text-white">Portal</Badge>
            <div className="text-2xl">✓</div>
            <span className="text-muted-foreground">User Dashboard</span>
          </div>
          <p className="text-muted-foreground">
            Portal verifies tokens and creates user session
          </p>
          <div className="space-y-4">
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <h4 className="text-green-900">Authentication Successful!</h4>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Tokens validated</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>User session created</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Access granted to Portal Dashboard</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="text-center pt-6">
            <p className="text-lg">🎉 User is now logged into the Portal!</p>
          </div>
        </div>
      ),
    },
    {
      title: "Flow Complete",
      subtitle: "Summary",
      content: (
        <div className="space-y-6">
          <p className="text-muted-foreground text-center">
            The OAuth authentication flow has been completed successfully
          </p>
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center space-y-3 p-6 bg-blue-50 rounded-lg">
              <div className="text-4xl">7</div>
              <p className="text-sm text-muted-foreground">Total Steps</p>
            </div>
            <div className="text-center space-y-3 p-6 bg-purple-50 rounded-lg">
              <div className="text-4xl">3</div>
              <p className="text-sm text-muted-foreground">Systems Involved</p>
            </div>
            <div className="text-center space-y-3 p-6 bg-green-50 rounded-lg">
              <div className="text-4xl">4</div>
              <p className="text-sm text-muted-foreground">Tokens Generated</p>
            </div>
          </div>
          <div className="mt-8 space-y-3">
            <h3 className="text-2xl">Key Takeaways</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                <span>OAuth provides secure delegated access without sharing credentials</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                <span>Multiple systems work together to authenticate and authorize users</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                <span>Tokens are used to verify identity and grant access to resources</span>
              </li>
            </ul>
          </div>
        </div>
      ),
    },
  ];

  return <SlidePresentation slides={slides} />;
}
