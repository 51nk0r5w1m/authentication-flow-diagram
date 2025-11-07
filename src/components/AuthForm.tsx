import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Lock, User, Shield } from "lucide-react";

interface AuthFormProps {
  onSubmit: (credentials: { username: string; password: string; mfa?: string }) => void;
  isLoading: boolean;
  requireMFA?: boolean;
}

export function AuthForm({ onSubmit, isLoading, requireMFA = false }: AuthFormProps) {
  const [credentials, setCredentials] = useState({
    username: "john.doe@company.com",
    password: "password123",
    mfa: "123456"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(credentials);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-2">
          <div className="p-2 bg-blue-100 rounded-full">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <CardTitle className="flex items-center justify-center gap-2">
          Identity Server Login
          <Badge variant="outline">Demo</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Username
            </Label>
            <Input
              id="username"
              type="email"
              value={credentials.username}
              onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
              placeholder="Enter your email"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
              placeholder="Enter your password"
              disabled={isLoading}
            />
          </div>

          {requireMFA && (
            <div className="space-y-2">
              <Label htmlFor="mfa" className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                MFA Code
              </Label>
              <Input
                id="mfa"
                type="text"
                value={credentials.mfa}
                onChange={(e) => setCredentials(prev => ({ ...prev, mfa: e.target.value }))}
                placeholder="Enter 6-digit code"
                maxLength={6}
                disabled={isLoading}
              />
            </div>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Authenticating..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-4 p-3 bg-gray-50 rounded-md">
          <h4 className="text-sm font-medium mb-2">Demo Credentials:</h4>
          <div className="text-xs text-muted-foreground space-y-1">
            <div>Email: john.doe@company.com</div>
            <div>Password: password123</div>
            {requireMFA && <div>MFA: 123456</div>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}