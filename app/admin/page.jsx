import { AdminPanel } from "@/components/SarvottamAdmin";

export const metadata = {
  title: "Admin Portal | The Sarvottam Restaurant",
  description: "Owner control panel for The Sarvottam Restaurant, Godadara, Surat.",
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
