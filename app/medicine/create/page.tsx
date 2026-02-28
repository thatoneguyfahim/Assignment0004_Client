"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateMedicinePage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    price: "", // MUST stay string
    stock: "",
    categoryId: "",
    imageUrl: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);

  const formData = new FormData(e.currentTarget);

  // ✅ Convert values properly
  const payload = {
    name: String(formData.get("name") || ""),
    price: String(formData.get("price") || ""), // MUST be string
    stock: Number(formData.get("stock") || 0),
    categoryId: String(formData.get("categoryId") || ""),
    imageUrl: String(formData.get("imageUrl") || ""),
  };

  console.log("Sending payload:", payload); // debug



    try {
      // 🔴 Get token (change this if you store it elsewhere)
      const getTokenFromCookie = (): string | null => {
  if (typeof document === "undefined") return null;

  const match = document.cookie.match(/(^| )token=([^;]+)/);
  return match ? decodeURIComponent(match[2]) : null;
};

      if (!getTokenFromCookie) {
        setError("No token found. Please login again.");
        setLoading(false);
        return;
      }

      const res = await fetch(
        "https://assignment0004-server.vercel.app/api/medicines",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getTokenFromCookie}`, // ✅ REQUIRED
          },
          body: JSON.stringify({
            name: form.name,
            price: form.price, // string
            stock: Number(form.stock),
            categoryId: form.categoryId,
            imageUrl: form.imageUrl,
          }),
        }
      );

      if (!res.ok) {
        const text = await res.text();
        console.error("Server Error:", text);
        throw new Error("Failed to create medicine");
      }

      // ✅ SUCCESS → Redirect
      router.push("/medicine");
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Create Medicine</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required />
            </div>

            <div>
              <Label htmlFor="price">Price (string)</Label>
              {/* must be text so backend receives string */}
              <Input id="price" name="price" type="text" required />
            </div>

            <div>
              <Label htmlFor="stock">Stock</Label>
              <Input id="stock" name="stock" type="number" required />
            </div>

            <div>
              <Label htmlFor="categoryId">Category ID</Label>
              <Input id="categoryId" name="categoryId" required />
            </div>

            <div>
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input id="imageUrl" name="imageUrl" required />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating..." : "Create Medicine"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}