
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const courses = [
    { title: "Financial Prudence 101", status: "Published", price: "₦5,000", category: "Finance" },
    { title: "Relationship Wisdom", status: "Draft", price: "₦10,000", category: "Relationships" },
    { title: "Startup Gist", status: "Published", price: "Free", category: "Entrepreneurship" },
];

export default function AdminCoursesPage() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                <CardTitle>Courses</CardTitle>
                <CardDescription>
                    Manage your courses here. Add, edit, or check their status.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>
                        <span className="sr-only">Actions</span>
                        </TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {courses.map(course => (
                        <TableRow key={course.title}>
                            <TableCell className="font-medium">{course.title}</TableCell>
                            <TableCell>
                                <Badge variant={course.status === 'Published' ? 'default' : 'outline'}>
                                {course.status}
                                </Badge>
                            </TableCell>
                            <TableCell>{course.price}</TableCell>
                            <TableCell>{course.category}</TableCell>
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
                                    <DropdownMenuItem>Edit</DropdownMenuItem>
                                    <DropdownMenuItem>Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </div>
        <div>
            <Card>
                 <CardHeader>
                    <CardTitle>Add New Course</CardTitle>
                    <CardDescription>
                        'No Dey Waste Time, Add Course Sharp!'
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input id="title" placeholder="e.g., Financial Prudence 101" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Course details..." />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="videoUrl">Video URL</Label>
                        <Input id="videoUrl" placeholder="https://youtube.com/embed/..." />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                             <Label htmlFor="price">Price</Label>
                             <Select>
                                <SelectTrigger id="price">
                                    <SelectValue placeholder="Select price" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="free">Free</SelectItem>
                                    <SelectItem value="5000">₦5,000</SelectItem>
                                    <SelectItem value="10000">₦10,000</SelectItem>
                                </SelectContent>
                             </Select>
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="category">Category</Label>
                             <Select>
                                <SelectTrigger id="category">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="finance">Finance</SelectItem>
                                    <SelectItem value="relationships">Relationships</SelectItem>
                                    <SelectItem value="entrepreneurship">Entrepreneurship</SelectItem>
                                </SelectContent>
                             </Select>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="quiz">Quiz Questions</Label>
                        <Textarea id="quiz" placeholder="Question 1...\nQuestion 2..." />
                    </div>
                    <div className="flex justify-between gap-2">
                        <Button variant="outline">Preview</Button>
                         <Button>Publish Course</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
