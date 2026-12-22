import { promises as fs } from "node:fs";
import path from "node:path";

export interface OrderRecord {
  id: string;
  customerName: string;
  studentId: string;
  pickupTime: string;
  items: { id: number; name: string; price: number }[];
  total: number;
}

const orderPath = path.join(process.cwd(), "data", "orders.json");

export async function getOrders(): Promise<OrderRecord[]> {
  const raw = await fs.readFile(orderPath, "utf8");
  return JSON.parse(raw) as OrderRecord[];
}

export async function saveOrder(order: OrderRecord) {
  const orders = await getOrders();
  await fs.writeFile(orderPath, JSON.stringify([...orders, order], null, 2), "utf8");
}

export async function getOrderById(id: string): Promise<OrderRecord | undefined> {
  const orders = await getOrders();
  return orders.find((order) => order.id === id);
}
