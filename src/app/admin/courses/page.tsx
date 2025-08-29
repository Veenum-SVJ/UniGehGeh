
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useAdminSearch } from "@/app/admin/layout";
import { collection, getDocs, writeBatch, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";
import { initialCourses } from "@/lib/courses";


type Course = {
  id: string;
  title: string;
  status: "Published" | "Draft";
  price: string;
  category: string;
  description: string;
  videoUrl: string;
  exam: any[];
}

export default function AdminCoursesPage() {
  const { searchQuery } = useAdminSearch();
  const { toast } = useToast();
  const [courses, setCourses] = React.useState<Course[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [newCourse, setNewCourse] = React.useState({
      title: "",
      description: "",
      videoUrl: "",
      price: "",
      category: "",
  });

  React.useEffect(() => {
    async function getCourses() {
      setLoading(true);
      try {
        const coursesCollection = collection(db, "courses");
        const querySnapshot = await getDocs(coursesCollection);
        let fetchedCourses: Course[] = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
        
        if (fetchedCourses.length === 0) {
            console.log("No courses found in admin, seeding initial data...");
            const batch = writeBatch(db);
            initialCourses.forEach(course => {
                const courseRef = doc(db, "courses", course.id);
                batch.set(courseRef, course);
            });
            await batch.commit();
            console.log("Initial data seeded from admin.");
            // Re-fetch after seeding
            const newSnapshot = await getDocs(coursesCollection);
            fetchedCourses = newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
             toast({ title: "Welcome!", description: "Initial courses have been loaded into your database." });
        }

        setCourses(fetchedCourses);

      } catch (error) {
        console.error("Error fetching courses: ", error);
        toast({ title: "Error", description: "Could not fetch courses from database.", variant: "destructive" });
      } finally {
        setLoading(false);
      }
    }
    getCourses();
  }, [toast]);

  const filteredCourses = courses.filter(course => 
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
                    {loading ? (
                       <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                        </TableCell>
                      </TableRow>
                    ) : filteredCourses.length > 0 ? filteredCourses.map(course => (
                        <TableRow key={course.id}>
                            <TableCell className="font-medium">{course.title}</TableCell>
                            <TableCell>
                                <Badge variant={course.status === 'Published' ? 'default' : 'outline'}>
                                {course.status || 'Draft'}
                                </Badge>
                            </TableCell>
                            <TableCell>{course.price ? `₦${Number(course.price).toLocaleString()}` : "Free"}</TableCell>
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
                    )) : (
                      <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                          No courses found.
                        </TableCell>
                      </TableRow>
                    )}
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
                             <Label htmlFor="price">Price (₦)</Label>
                             <Input id="price" placeholder="e.g., 50000" type="number" />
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
                                     <SelectItem value="wisdom">Wisdom</SelectItem>
                                    <SelectItem value="self-improvement">Self-Improvement</SelectItem>
                                </SelectContent>
                             </Select>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="exam">Exam Questions (JSON)</Label>
                        <Textarea id="exam" placeholder='[{"question":"...", "options":[]...}]' rows={4}/>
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
