import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminForumPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline mb-4">Manage Forum</h1>
      <Card>
        <CardHeader>
          <CardTitle>Forum Moderation</CardTitle>
          <CardDescription>
            Moderate discussions, manage posts, and ensure a positive community environment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Forum moderation tools will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
