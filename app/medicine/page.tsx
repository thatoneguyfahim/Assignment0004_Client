
import MedicineCard from '@/components/layout/MedicineCard'
import { Button } from '@/components/ui/button'
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from '@/components/ui/navigation-menu'
import Link from 'next/link'
import React from 'react'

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

export default async function Medicine() {
    const medicines = await getMedicines()
    return (
        <div className=" min-h-screen lg:w-4/5 items-center justify-center bg-zinc-50 font-sans dark:bg-black mx-auto text-center ">
            <h1 className='text-cyan-700 justify-center items-center mx-auto font-extrabold text-4xl'>Browse Our Medicines</h1>
            <section className="py-20 mx-auto items-center justify-center text-center">
                <div className="container mx-auto ">
                    <h2 className="text-3xl font-semibold text-center mb-10">
                        Available Medicines
                    </h2>

                    {/* 3 Column Grid */}
                    <div className="justify-center items-center text-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                        {medicines.map((medicine) => (
                            <MedicineCard key={medicine.id} medicine={medicine} />
                        ))}
                    </div>
                </div>
            </section>
            
        </div>
    )
}

