import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal } from "lucide-react";

const posts = [
  { title: "How to save first 1 million Naira?", author: "Bayo Adekunle", date: "2024-05-20", status: "Approved" },
  { title: "This investment advice is pure gold!", author: "Ada Okoro", date: "2024-05-19", status: "Approved" },
  { title: "My business is failing, help!", author: "Dele Johnson", date: "2024-05-21", status: "Flagged" },
  { title: "GehGeh for president!!!", author: "Efe Ojo", date: "2024-05-22", status: "Pending" },
  { title: "Looking for a serious relationship", author: "Chiamaka Nwosu", date: "2024-05-18", status: "Approved" },
];

export default function AdminForumPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Forum Moderation</CardTitle>
        <CardDescription>
          Approve, delete, and manage community discussions to keep things positive.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Post Title</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.map((post) => (
              <TableRow key={post.title}>
                <TableCell className="font-medium">{post.title}</TableCell>
                <TableCell>{post.author}</TableCell>
                <TableCell>{post.date}</TableCell>
                <TableCell>
                  <Badge variant={
                      post.status === 'Approved' ? 'default' : post.status === 'Flagged' ? 'destructive' : 'secondary'
                  }>
                    {post.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem>Approve</DropdownMenuItem>
                      <DropdownMenuItem>Preview</DropdownMenuItem>
                      <DropdownMenuItem>Pin Post</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
