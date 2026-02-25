import { Spinner } from "@heroui/react";
export default function Looder() {
  return (
    <div className="flex items-center justify-center h-screen mt-5">
      <Spinner size="lg" color="danger" label="Loading..." />
    </div>
  );
}
