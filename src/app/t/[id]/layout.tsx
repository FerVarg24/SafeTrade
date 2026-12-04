import { Suspense } from "react";
import { TradeFrame } from "@/components/ui";

export default function TradeRouteLayout({ children }: LayoutProps<"/t/[id]">) {
  return (
    <Suspense fallback={children}>
      <TradeFrame>{children}</TradeFrame>
    </Suspense>
  );
}
