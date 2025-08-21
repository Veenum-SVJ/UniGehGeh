import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminUsersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline mb-4">Manage Users</h1>
      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>
            View student details, manage enrollments, and handle user accounts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>User management interface will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
