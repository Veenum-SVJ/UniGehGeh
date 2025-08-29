
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, Loader2, FileJson, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useAdminSearch } from "@/app/admin/layout";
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
  const [selectedCourse, setSelectedCourse] = React.useState<Course | null>(null);

  React.useEffect(() => {
    async function getCourses() {
      setLoading(true);
      try {
        // Load courses directly from the local file for an instant experience
        const localCourses = initialCourses.map(c => ({
          ...c,
          status: "Published",
          price: "50000",
          category: c.id.includes('financial') ? 'Finance' : 'Wisdom'
        })) as Course[];
        
        setCourses(localCourses);
        if (localCourses.length > 0) {
            setSelectedCourse(localCourses[0]);
        }
      } catch (error) {
        console.error("Error loading local courses: ", error);
        toast({ title: "Error", description: "Could not load courses from local file.", variant: "destructive" });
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
                    Manage your courses here. Course data is loaded from `src/lib/courses.ts`.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Questions</TableHead>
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
                        <TableRow key={course.id}
                            className={`cursor-pointer ${selectedCourse?.id === course.id ? 'bg-muted' : ''}`}
                            onClick={() => setSelectedCourse(course)}
                        >
                            <TableCell className="font-medium">{course.title}</TableCell>
                            <TableCell>
                                <Badge variant={course.status === 'Published' ? 'default' : 'outline'}>
                                {course.status || 'Draft'}
                                </Badge>
                            </TableCell>
                            <TableCell>{course.exam.length}</TableCell>
                            <TableCell>{course.category}</TableCell>
                            <TableCell>
                                <Button
                                    aria-haspopup="true"
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => setSelectedCourse(course)}
                                >
                                    View
                                </Button>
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
                    <CardTitle className="flex items-center gap-2">
                        <FileJson />
                        View/Edit in Code
                    </CardTitle>
                    <CardDescription>
                        To edit courses, modify the `courses.ts` file in your project source code.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {selectedCourse ? (
                        <>
                        <div className="space-y-2">
                            <Label htmlFor="course-title">Course Title</Label>
                            <h3 id="course-title" className="font-semibold text-lg">{selectedCourse.title}</h3>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="exam">Exam Questions (JSON)</Label>
                            <Textarea 
                                id="exam" 
                                readOnly 
                                value={JSON.stringify(selectedCourse.exam, null, 2)} 
                                rows={15}
                                className="font-mono text-xs bg-background"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>To Edit</Label>
                            <div className="flex items-start gap-2 p-3 rounded-md bg-muted text-muted-foreground text-sm">
                                <Pencil className="h-4 w-4 mt-1 flex-shrink-0" />
                                <span>
                                    Open the file <code className="bg-primary/10 text-primary px-1 py-0.5 rounded">src/lib/courses.ts</code> and edit the <code className="bg-primary/10 text-primary px-1 py-0.5 rounded">{selectedCourse.title}</code> entry.
                                </span>
                            </div>
                        </div>
                        </>
                    ) : (
                        <div className="flex items-center justify-center h-48 text-muted-foreground">
                            <p>Select a course to view its details</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
