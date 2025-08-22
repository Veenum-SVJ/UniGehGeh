
"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MoreHorizontal, Loader2 } from "lucide-react"
import { useAdminSearch } from "@/app/admin/layout";
import { useToast } from "@/hooks/use-toast";

type User = {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  subscription: "Premium" | "Free" | "VIP";
};

const mockUsers = [
  { id: "1", name: "Ada Okoro", email: "ada@example.com", joinDate: "2023-03-15", subscription: "Premium" },
  { id: "2", name: "Bayo Adekunle", email: "bayo@example.com", joinDate: "2023-04-01", subscription: "Free" },
  { id: "3", name: "Chiamaka Nwosu", email: "chi@example.com", joinDate: "2023-02-20", subscription: "VIP" },
  { id: "4", name: "Dele Johnson", email: "dele@example.com", joinDate: "2023-05-10", subscription: "Premium" },
  { id: "5", name: "Efe Ojo", email: "efe@example.com", joinDate: "2023-01-05", subscription: "Free" },
];


export default function AdminUsersPage() {
  const { searchQuery } = useAdminSearch();
  const { toast } = useToast();
  const [users, setUsers] = React.useState<User[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // In a real app, you'd fetch from Firestore. For now, we use mock data.
    // async function getUsers() { ... }
    // getUsers();
    setUsers(mockUsers);
    setLoading(false);
  }, [toast]);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Users</CardTitle>
        <CardDescription>
          View and manage all registered students.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Join Date</TableHead>
              <TableHead>Subscription</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
                 <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                    </TableCell>
                </TableRow>
            ) : filteredUsers.length > 0 ? filteredUsers.map((user) => (
                <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.joinDate}</TableCell>
                    <TableCell>
                         <Badge variant={user.subscription === 'Free' ? "secondary" : "default"}>
                            {user.subscription}
                        </Badge>
                    </TableCell>
                    <TableCell>
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>Message</DropdownMenuItem>
                            <DropdownMenuItem>View Progress</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Suspend</DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
