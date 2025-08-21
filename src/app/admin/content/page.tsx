import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminContentPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline mb-4">Manage Content</h1>
      <Card>
        <CardHeader>
          <CardTitle>Content Management System</CardTitle>
          <CardDescription>
            Update homepage content, testimonials, and other site pages.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content editing interface will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
