import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminAnalyticsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline mb-4">Analytics</h1>
      <Card>
        <CardHeader>
          <CardTitle>University Analytics</CardTitle>
          <CardDescription>
            In-depth analytics on enrollment, course popularity, and user engagement.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Detailed analytics dashboards will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
