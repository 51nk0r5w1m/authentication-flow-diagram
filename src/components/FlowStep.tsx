import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowRight, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { cn } from "./ui/utils";

interface FlowStepProps {
  step: number;
  title: string;
  description: string;
  from: string;
  to: string;
  status: "pending" | "active" | "completed" | "error";
  details?: string;
}

export function FlowStep({ step, title, description, from, to, status, details }: FlowStepProps) {
  const statusConfig = {
    pending: {
      icon: Clock,
      color: "text-gray-400",
      badge: "secondary",
      cardClass: "border-gray-200"
    },
    active: {
      icon: Clock,
      color: "text-blue-500",
      badge: "default",
      cardClass: "border-blue-200 bg-blue-50"
    },
    completed: {
      icon: CheckCircle,
      color: "text-green-500",
      badge: "default",
      cardClass: "border-green-200 bg-green-50"
    },
    error: {
      icon: AlertCircle,
      color: "text-red-500",
      badge: "destructive",
      cardClass: "border-red-200 bg-red-50"
    }
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card className={cn("transition-all duration-300", config.cardClass)}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white border-2 border-current shrink-0">
            <span className="text-sm font-medium">{step}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium">{title}</h3>
              <Badge variant={config.badge} className="text-xs">
                {status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{description}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-medium">{from}</span>
              <ArrowRight className="w-3 h-3" />
              <span className="font-medium">{to}</span>
            </div>
            {details && (
              <div className="mt-2 p-2 bg-white rounded text-xs">
                <code>{details}</code>
              </div>
            )}
          </div>
          <Icon className={cn("w-5 h-5 shrink-0", config.color)} />
        </div>
      </CardContent>
    </Card>
  );
}