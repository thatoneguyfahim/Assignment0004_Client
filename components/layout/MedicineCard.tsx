import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
//import { Medicine } from "@/types/medicine"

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
export default function MedicineCard({ medicine }: { medicine: Medicine }) {
  return (
    <Card className="hover:shadow-xl transition duration-300">
      <CardContent className="p-4">
        <div className="flex flex-col items-center text-center">
          <Image
            src={medicine.imageUrl}
            alt={medicine.name}
            width={140}
            height={140}
            className="h-32 object-contain"
          />

          <h3 className="mt-4 text-lg font-semibold">{medicine.name}</h3>

          <p className="text-sm text-muted-foreground line-clamp-2">
             {medicine.description}
          </p>

          <p className="mt-3 text-xl font-bold text-primary">
            ৳ {medicine.price}
          </p>

          <span
            className={`mt-1 text-xs font-medium ${
              medicine.stock > 0 ? "text-green-600" : "text-red-500"
            }`}
          >
            {medicine.stock > 0
              ? `In Stock (${medicine.stock})`
              : "Out of Stock"}
          </span>
        </div>
      </CardContent>

      <CardFooter>
        <Button className="w-full" disabled={medicine.stock === 0}>
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}