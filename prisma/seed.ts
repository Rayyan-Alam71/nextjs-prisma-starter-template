import "dotenv/config";

import { prisma } from "../lib/prisma";

const imageUrl =
	"https://images.pexels.com/photos/10825665/pexels-photo-10825665.jpeg?_gl=1*vielsa*_ga*MTUxNzQ3NTA5Ny4xNzc4MzExOTQ2*_ga_8JE65Q40S6*czE3NzgzMTE5NDYkbzEkZzEkdDE3NzgzMTE5NDgkajU4JGwwJGgw";

const products = [
	{
		name: "Minimal Desk Lamp",
		description: "A clean, modern lamp designed for focused workspaces and study desks.",
		price: 39.99,
		imageUrl,
	},
	{
		name: "Wireless Headphones",
		description: "Comfortable over-ear headphones with balanced sound for music and calls.",
		price: 89.0,
		imageUrl,
	},
	{
		name: "Organic Cotton T-Shirt",
		description: "A soft everyday essential made for casual wear and easy layering.",
		price: 24.5,
		imageUrl,
	},
	{
		name: "Stainless Steel Water Bottle",
		description: "A reusable bottle built to keep drinks cold or hot throughout the day.",
		price: 18.75,
		imageUrl,
	},
	{
		name: "Leather Backpack",
		description: "A durable carry-all for commuting, travel, and daily essentials.",
		price: 119.0,
		imageUrl,
	},
	{
		name: "Ceramic Coffee Mug",
		description: "A smooth ceramic mug for coffee, tea, and cozy morning routines.",
		price: 12.99,
		imageUrl,
	},
	{
		name: "Running Shoes",
		description: "Lightweight athletic shoes made for training, walking, and active days.",
		price: 74.95,
		imageUrl,
	},
	{
		name: "Smart Watch",
		description: "A sleek wearable for tracking activity, notifications, and daily metrics.",
		price: 149.99,
		imageUrl,
	},
	{
		name: "Desk Organizer Set",
		description: "A compact set of organizers for a tidier office or home workspace.",
		price: 29.25,
		imageUrl,
	},
	{
		name: "Skincare Starter Kit",
		description: "A simple daily routine bundle for cleansing, hydration, and care.",
		price: 46.0,
		imageUrl,
	},
	{
		name: "Bluetooth Speaker",
		description: "A portable speaker with clear audio for home, travel, or small gatherings.",
		price: 58.4,
		imageUrl,
	},
	{
		name: "Cotton Bedsheet Set",
		description: "A breathable bedding set designed for everyday comfort and rest.",
		price: 64.9,
		imageUrl,
	},
	{
		name: "Cooking Pan",
		description: "A versatile pan suitable for frying, sautéing, and quick meal prep.",
		price: 33.33,
		imageUrl,
	},
	{
		name: "Travel Toiletry Bag",
		description: "A compact bag for storing grooming items and travel accessories.",
		price: 21.0,
		imageUrl,
	},
	{
		name: "Tabletop Plant Pot",
		description: "A decorative plant pot that adds a natural touch to shelves and desks.",
		price: 15.8,
		imageUrl,
	},
];

async function main() {
	await prisma.product.deleteMany();

	await prisma.product.createMany({
		data: products,
	});

	console.log(`Seeded ${products.length} products.`);
}

main()
	.catch((error) => {
		console.error("Seed failed:", error);
		process.exitCode = 1;
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
