import { restaurants } from "@/lib/mockData";
import { notFound } from "next/navigation";
import { RestaurantDetailClient } from "@/components/restaurant/RestaurantDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function RestaurantPage({ params }: Props) {
  const { id } = await params;
  const restaurant = restaurants.find((r) => r.id === id);
  if (!restaurant) notFound();
  return <RestaurantDetailClient restaurant={restaurant} />;
}

export async function generateStaticParams() {
  return restaurants.map((r) => ({ id: r.id }));
}
