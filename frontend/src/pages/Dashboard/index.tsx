import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DashboardGrid from "../../components/dashboard/DashboardGrid";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <DashboardHeader />
      <DashboardGrid />
    </DashboardLayout>
  );
}