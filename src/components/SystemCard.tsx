import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { cn } from "./ui/utils";

interface SystemCardProps {
  title: string;
  status: "idle" | "processing" | "success" | "error";
  children: React.ReactNode;
  className?: string;
}

export function SystemCard({ title, status, children, className }: SystemCardProps) {
  const statusColors = {
    idle: "bg-gray-100 border-gray-200",
    processing: "bg-blue-50 border-blue-200 animate-pulse",
    success: "bg-green-50 border-green-200",
    error: "bg-red-50 border-red-200"
  };

  const badgeColors = {
    idle: "secondary",
    processing: "default",
    success: "default",
    error: "destructive"
  } as const;

  return (
    <Card className={cn(statusColors[status], className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{title}</CardTitle>
          <Badge variant={badgeColors[status]} className="capitalize">
            {status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}