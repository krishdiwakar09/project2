import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function Success() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="p-8 max-w-md w-full text-center">
        <div className="mb-6">
          <CheckCircle className="h-16 w-16 text-primary mx-auto" />
        </div>
        <h1 className="mb-4">Order Successful!</h1>
        <p className="text-muted-foreground mb-8">
          Thank you for your purchase. Your order has been confirmed and will be
          shipped soon. You'll receive an email with tracking information.
        </p>
        <div className="space-y-3">
          <Button asChild size="lg" className="w-full btn-primary">
            <Link to="/products">Continue Shopping</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full">
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
