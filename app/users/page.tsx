import dynamic from "next/dynamic";

const UsersPage = dynamic(() => import("@/components/UsersPage"), { ssr: false });

export default function UsersRoute() {
  return <UsersPage />;
}
