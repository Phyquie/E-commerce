import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Eye, Edit } from "lucide-react"

// Mock data - will be replaced with real database query
const orders = [
  {
    id: "ORD-001",
    orderNumber: "ORD-2024-001",
    customer: "John Doe",
    email: "john@example.com",
    total: 299.99,
    status: "CONFIRMED",
    createdAt: "2024-01-15",
    itemCount: 2,
  },
  {
    id: "ORD-002",
    orderNumber: "ORD-2024-002",
    customer: "Jane Smith",
    email: "jane@example.com",
    total: 149.99,
    status: "PROCESSING",
    createdAt: "2024-01-14",
    itemCount: 1,
  },
  {
    id: "ORD-003",
    orderNumber: "ORD-2024-003",
    customer: "Bob Johnson",
    email: "bob@example.com",
    total: 79.99,
    status: "SHIPPED",
    createdAt: "2024-01-13",
    itemCount: 3,
  },
]

export default function AdminOrdersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Orders</h1>
        <p className="text-muted-foreground">Manage and track customer orders</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order List</CardTitle>
          <CardDescription>All orders from your customers</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order Number</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.orderNumber}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">{order.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{order.itemCount} items</TableCell>
                  <TableCell>${order.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        order.status === "DELIVERED"
                          ? "default"
                          : order.status === "SHIPPED"
                            ? "secondary"
                            : order.status === "PROCESSING"
                              ? "outline"
                              : order.status === "CONFIRMED"
                                ? "default"
                                : "destructive"
                      }
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{order.createdAt}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
