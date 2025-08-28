
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Trash2, PlusCircle } from "lucide-react";

type SocialLink = {
    name: string;
    url: string;
    svg: string;
};

const defaultSocials: SocialLink[] = [
    {
        name: 'Twitter',
        url: '#',
        svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4 1.4-2.8 2.1c.1 1.2.1 2.5.1 3.8 0 8.3-6 11.3-13 11.3s-10-3.3-12-6.3c.9.1 1.8.1 2.7 0C3.4 18.8.8 14.9.8 11.5c.7.4 1.5.7 2.3.8C2.3 11.3.1 5.9 3.1 3.1c2.1 2.6 5.2 4.4 8.8 4.6-.1-2.1.9-4.2 3-5.2s4.7-.2 6.1 1.2z"/></svg>'
    },
    {
        name: 'Facebook',
        url: '#',
        svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>'
    },
    {
        name: 'Instagram',
        url: '#',
        svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>'
    },
    {
        name: 'Linktree',
        url: '#',
        svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.433 21.049a10.05 10.05 0 0 1-5.59-5.59 10.05 10.05 0 0 1 5.59-12.518c.49-.162.833.374.566.79l-1.928 3.013a.5.5 0 0 0 .894.57l3.856-2.226a.5.5 0 0 1 .894.57l-1.928 3.013a.5.5 0 0 0 .894.57l3.856-2.226a.5.5 0 0 1 .894.57l-1.928 3.013a.5.5 0 0 0 .894.57l3.856-2.226a10.05 10.05 0 0 1-5.59 12.518c-5.466 2.226-11.45-2.02-9.224-7.486l.662-1.633a.5.5 0 0 1 .894.57l-.662 1.633c-1.666 4.125 3.32 7.49 7.445 5.825z"/></svg>'
    },
    {
        name: 'TikTok',
        url: '#',
        svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.52.02c1.31-.02 2.61.01 3.91.02.08 1.5.04 2.99.02 4.49-.56-.02-1.12-.02-1.68-.02-1.26 0-2.52.01-3.78.01-1.04.01-2.08.01-3.12 0-1.2-.01-2.4-.01-3.6 0-1.39.01-2.79 0-4.18.01-.05 1.48-.01 2.96-.01 4.44-.01.56.02 1.12.02 1.68.02 1.27 0 2.53-.01 3.79-.01 1.04-.01 2.08-.01 3.12 0 1.2.01 2.4.01 3.6 0 .39.01.78.01 1.17 0 .33.01.66.01.99.01.32.01.65.01.97 0 .52.01 1.05.01 1.57 0 .39.01.78.01 1.17 0 .5-.02.99-.04 1.49-.07 1.45-.16 2.89-.35 4.33-.21 1.53-.53 3.05-.98 4.54-.42 1.4-.95 2.76-1.62 4.07-.21.4-.42.8-.64 1.19-.22.4-.45.79-.69 1.18-.32.51-.66 1-1.03 1.46-.24.3-.5.58-.77.85-.35.34-.73.66-1.13.94-.5.35-1.02.66-1.58.91-.49.22-1 .4-1.52.55-.57.17-1.15.29-1.74.38-1.12.16-2.25.2-3.39.11-.9-.07-1.79-.23-2.67-.48-1.33-.39-2.6-.95-3.78-1.67-.23-.14-.46-.29-.68-.44-.22-.15-.43-.3-.64-.46-.38-.28-.75-.59-1.1- .92-.26-.25-.51-.51-.76-.78-.29-.31-.57-.63-.84-.96-.3-.36-.58-.74-.85-1.13-.24-.35-.48-.71-.7-1.08-.24-.4-.47-.81-.68-1.23-.28-.56-.53-1.14-.77-1.73-.2-.5-.38-1-.55-1.5-.15-.46-.28-.93-.4-1.4-.13-.53-.23-1.06-.33-1.6-.08-.44-.14-.88-.2-1.32-.05-.36-.09-.72-.12-1.08-.03-.37-.05-.74-.06-1.11-.01-.3-.01-.6-.01-.9 0-3.51.01-7.02.01-10.53 0-.1.01-.2.01-.3.01-.2.01-.4.01-.6.01-1.19-.01-2.38.01-3.57.01-1.39.01-2.79.01-4.18 0-.02 0 .02 0 0z" fill-rule="evenodd" clip-rule="evenodd"></path></svg>'
    },
];


export default function AdminSettingsPage() {
    const { toast } = useToast();
    const [socialLinks, setSocialLinks] = useState<SocialLink[]>(defaultSocials);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        const savedLinks = localStorage.getItem("socialLinks");
        if (savedLinks) {
            try {
                const parsedLinks = JSON.parse(savedLinks);
                if (Array.isArray(parsedLinks) && parsedLinks.length > 0) {
                    setSocialLinks(parsedLinks);
                }
            } catch (e) {
                console.error("Failed to parse social links from localStorage", e);
            }
        }
        
        const savedEmail = localStorage.getItem("adminEmail");
        if (savedEmail) {
            setEmail(savedEmail);
        } else {
            setEmail("admin@unigehgeh.ng");
        }
    }, []);

    const handleSocialChange = (index: number, field: keyof SocialLink, value: string) => {
        const newLinks = [...socialLinks];
        newLinks[index] = { ...newLinks[index], [field]: value };
        setSocialLinks(newLinks);
    };
    
    const handleAddNewSocial = () => {
        setSocialLinks([...socialLinks, {name: "New Social", url: "", svg: ""}]);
    }

    const handleRemoveSocial = (index: number) => {
        setSocialLinks(socialLinks.filter((_, i) => i !== index));
    }

    const saveSocialLinks = () => {
        localStorage.setItem("socialLinks", JSON.stringify(socialLinks));
        toast({
            title: "Social Links Saved!",
            description: "Your social media links have been updated.",
        });
    };

    const handleCredentialsSave = () => {
        if (email) {
            localStorage.setItem("adminEmail", email);
        }
        if (password) {
            localStorage.setItem("adminPassword", password);
        }
        toast({
            title: "Credentials Saved!",
            description: "Your login details have been updated.",
        });
        if(password) setPassword(""); // Clear password field for security
    };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">'Manage Wisely, No Wahala' - Adjust your university settings here.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Admin Profile</CardTitle>
            <CardDescription>Update your login credentials.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="admin-email">Admin Email</Label>
                <Input id="admin-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
             <div className="space-y-2">
                <Label htmlFor="admin-password">New Password</Label>
                <Input id="admin-password" type="password" placeholder="Leave blank to keep current" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button onClick={handleCredentialsSave}>Save Credentials</Button>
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
            <CardDescription>Manage the social media links and icons in your site's footer.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {socialLinks.map((link, index) => (
              <div key={index} className="space-y-4 rounded-md border p-4 relative">
                  <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => handleRemoveSocial(index)}>
                    <Trash2 className="h-4 w-4 text-destructive"/>
                  </Button>
                  <div className="space-y-2">
                      <Label htmlFor={`social-name-${index}`}>Name</Label>
                      <Input id={`social-name-${index}`} value={link.name} onChange={(e) => handleSocialChange(index, 'name', e.target.value)} />
                  </div>
                <div className="space-y-2">
                  <Label htmlFor={`social-url-${index}`}>URL</Label>
                  <Input id={`social-url-${index}`} value={link.url} onChange={(e) => handleSocialChange(index, 'url', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`social-svg-${index}`}>SVG Icon Code</Label>
                  <Textarea id={`social-svg-${index}`} value={link.svg} onChange={(e) => handleSocialChange(index, 'svg', e.target.value)} rows={4} placeholder='<svg>...</svg>' />
                </div>
              </div>
            ))}
             <div className="flex justify-between">
                <Button variant="outline" onClick={handleAddNewSocial}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Link
                </Button>
                <Button onClick={saveSocialLinks}>Save Social Links</Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
