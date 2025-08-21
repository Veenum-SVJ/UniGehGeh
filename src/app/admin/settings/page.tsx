import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">'Manage Wisely, No Wahala' - Adjust your university settings here.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Admin Roles</CardTitle>
            <CardDescription>Manage who can do what on the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button>Add Moderator</Button>
            {/* Placeholder for roles list */}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Integrations</CardTitle>
            <CardDescription>Connect with payment gateways.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
                <Label>Paystack API Key (Placeholder)</Label>
                <Input placeholder="pk_test_..." />
            </div>
             <div>
                <Label>Stripe API Key (Placeholder)</Label>
                <Input placeholder="sk_test_..." />
            </div>
            <Button>Save Keys</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Site SEO</CardTitle>
            <CardDescription>Improve your search engine ranking.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div>
                <Label>Meta Title</Label>
                <Input defaultValue="GehGeh University | Online Courses Nigeria" />
            </div>
             <div>
                <Label>Meta Description</Label>
                <Input defaultValue="Join GehGeh for courses on finance, business, and life." />
            </div>
          </CardContent>
        </Card>
        
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose which email alerts you want to receive.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                    <Checkbox id="enrollments" defaultChecked />
                    <Label htmlFor="enrollments">New Enrollments</Label>
                </div>
                 <div className="flex items-center space-x-2">
                    <Checkbox id="posts" defaultChecked />
                    <Label htmlFor="posts">New Forum Posts</Label>
                </div>
                 <div className="flex items-center space-x-2">
                    <Checkbox id="payments" />
                    <Label htmlFor="payments">Successful Payments</Label>
                </div>
            </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Social Links</CardTitle>
            <CardDescription>Manage the social media links in your site's footer.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                  <Label htmlFor="twitter-url">Twitter URL</Label>
                  <Input id="twitter-url" placeholder="https://twitter.com/gehgeh" />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="facebook-url">Facebook URL</Label>
                  <Input id="facebook-url" placeholder="https://facebook.com/gehgeh" />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="instagram-url">Instagram URL</Label>
                  <Input id="instagram-url" placeholder="https://instagram.com/gehgeh" />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="linktree-url">Linktree URL</Label>
                  <Input id="linktree-url" placeholder="https://linktr.ee/gehgeh" />
              </div>
               <div className="space-y-2">
                  <Label htmlFor="tiktok-url">TikTok URL</Label>
                  <Input id="tiktok-url" placeholder="https://tiktok.com/@gehgeh" />
              </div>
            </div>
             <Button>Save Social Links</Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
