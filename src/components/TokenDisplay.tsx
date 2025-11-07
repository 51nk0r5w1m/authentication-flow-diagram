import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Copy, Eye, EyeOff } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

interface TokenDisplayProps {
  title: string;
  token: string;
  type: "request" | "access" | "id" | "session";
  isVisible?: boolean;
}

export function TokenDisplay({ title, token, type, isVisible = false }: TokenDisplayProps) {
  const [showToken, setShowToken] = useState(isVisible);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(token);
    toast.success("Token copied to clipboard");
  };

  const typeColors = {
    request: "bg-blue-500",
    access: "bg-green-500",
    id: "bg-purple-500",
    session: "bg-orange-500"
  };

  const displayToken = showToken ? token : "•".repeat(32) + "...";

  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${typeColors[type]}`} />
            {title}
          </CardTitle>
          <Badge variant="outline" className="text-xs">
            {type.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="bg-gray-50 rounded-md p-3 mb-2">
          <code className="text-xs break-all font-mono">
            {displayToken}
          </code>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowToken(!showToken)}
            className="flex items-center gap-1"
          >
            {showToken ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
            {showToken ? "Hide" : "Show"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={copyToClipboard}
            className="flex items-center gap-1"
          >
            <Copy className="w-3 h-3" />
            Copy
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}