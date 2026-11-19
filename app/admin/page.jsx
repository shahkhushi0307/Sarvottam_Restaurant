import { AdminPanel } from "@/components/BhandaraAdmin";

export const metadata = {
  title: "Admin Portal | Bhandara Restaurant",
  description: "Owner control panel for Bhandara Restaurant Hinjawadi.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false
    }
  }
};

export default function AdminPage() {
  return <AdminPanel />;
}
