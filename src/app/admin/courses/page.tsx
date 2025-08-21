import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminCoursesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline mb-4">Manage Courses</h1>
      <Card>
        <CardHeader>
          <CardTitle>Course Management</CardTitle>
          <CardDescription>
            Add, edit, or remove courses from the university catalog.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Course management interface will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
