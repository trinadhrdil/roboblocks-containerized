import { Button } from "@/components/ui/button";
import { ArrowLeft, TriangleAlert } from "lucide-react";

const AccessDenied = () => {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center">
      <div className="flex flex-col items-center justify-center p-10 bg-accent/80 rounded-xl">
        <TriangleAlert size={60} color="orange" />
        <h1 className="text-2xl font-bold mt-2">Access Denied</h1>
        <p>You do not have access to this application</p>
        <Button
          size="lg"
          className="px-5 py-2 mt-2"
          onClick={() => (window.location.href = "http://localhost:5173")}
        >
          <ArrowLeft /> Return to Home
        </Button>
      </div>
    </div>
  );
};

export default AccessDenied;
