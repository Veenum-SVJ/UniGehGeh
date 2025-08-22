
"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, Loader2 } from "lucide-react";
import { useAdminSearch } from "@/app/admin/layout";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

type Post = {
  id: string;
  title: string;
  author: string;
  date: string;
  status: "Approved" | "Pending" | "Flagged";
};

const mockPosts = [
  { id: "1", title: "How to save first 1 million Naira?", author: "Bayo Adekunle", date: "2024-05-20", status: "Approved" },
  { id: "2", title: "This investment advice is pure gold!", author: "Ada Okoro", date: "2024-05-19", status: "Approved" },
  { id: "3", title: "My business is failing, help!", author: "Dele Johnson", date: "2024-05-21", status: "Flagged" },
  { id: "4", title: "GehGeh for president!!!", author: "Efe Ojo", date: "2024-05-22", status: "Pending" },
  { id: "5", title: "Looking for a serious relationship", author: "Chiamaka Nwosu", date: "2024-05-18", status: "Approved" },
];


export default function AdminForumPage() {
  const { searchQuery } = useAdminSearch();
  const { toast } = useToast();
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // In a real app, you'd fetch from Firestore. For now, we use mock data.
    // async function getPosts() { ... }
    // getPosts();
    setPosts(mockPosts);
    setLoading(false);
  }, [toast]);


  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                   <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                </TableCell>
              </TableRow>
            ) : filteredPosts.length > 0 ? filteredPosts.map((post) => (
              <TableRow key={post.id}>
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
            )) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  No posts found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
