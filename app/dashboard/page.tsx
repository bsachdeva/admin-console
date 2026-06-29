import dynamic from "next/dynamic";

const DashboardPage = dynamic(() => import("@/components/DashboardPage"), { ssr: false });

export default function DashboardRoute() {
  return <DashboardPage />;
}
