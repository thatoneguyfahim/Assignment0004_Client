import { Faq1 } from "@/components/layout/faq1";
import { Help1 } from "@/components/layout/help1";
import { Hero115 } from "@/components/layout/hero115";
import MedicineCard from "@/components/layout/MedicineCard";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import Image from "next/image";
import Link from "next/link";

export interface Medicine {
  id: string
  name: string
  description?: string | null
  price: string
  stock: number
  imageUrl: string
  isActive?: boolean
  sellerId?: string
  categoryId?: string
}
async function getMedicines(): Promise<Medicine[]> {
  const res = await fetch(
    "https://assignment0004-server.vercel.app/api/medicines",
    {
      cache: "no-store",
    }
  )

  if (!res.ok) throw new Error("Failed to fetch medicines")

  return res.json()
}

export default async function Home() {
  const medicines = await getMedicines()
  return (
    <div className=" min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero115></Hero115>

      <section className="py-10">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-10">
            Available Medicines
          </h2>

          {/* 3 Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {medicines.slice(0, 6).map((medicine) => (
              <MedicineCard key={medicine.id} medicine={medicine} />
            ))}
          </div>
        </div>
      </section>
      <section className="w-3/4 mx-auto justify-center items-center">
        <div className="mx-auto justify-center items-center">
          <Help1></Help1>
        </div>
      </section>
      <section className="w-3/4 mx-auto justify-center items-center">
        <div className="mx-auto justify-center items-center text-center">
          <Faq1></Faq1>
        </div>
      </section>
    </div>
  );
}
