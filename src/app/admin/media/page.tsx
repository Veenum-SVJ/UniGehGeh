
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, UploadCloud } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mediaItems = [
    { title: "Homepage Hero Video", type: "Video", location: "Homepage", url: "https://.../video1.mp4" },
    { title: "GehGeh Portrait", type: "Image", location: "About Page", url: "https://.../gehgeh.png" },
    { title: "Course Preview: Persuasion", type: "Video", location: "Courses Page", url: "https://.../video2.mp4" },
];

export default function AdminMediaPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold font-headline">Media Library</h1>
                <p className="text-muted-foreground">'Arrange your files, make sense!' - Manage all your site's media assets here.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>All Media</CardTitle>
                            <CardDescription>View, edit, or delete your uploaded media.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Location</TableHead>
                                        <TableHead><span className="sr-only">Actions</span></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mediaItems.map((item, index) => (
                                        <TableRow key={index}>
                                            <TableCell className="font-medium">{item.title}</TableCell>
                                            <TableCell>{item.type}</TableCell>
                                            <TableCell>{item.location}</TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                            <span className="sr-only">Toggle menu</span>
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem>Edit</DropdownMenuItem>
                                                        <DropdownMenuItem>Replace</DropdownMenuItem>
                                                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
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
                            <CardTitle>Upload New Media</CardTitle>
                            <CardDescription>Add a new image or video to your library.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="media-title">Media Title</Label>
                                <Input id="media-title" placeholder="e.g., About Page Image" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="media-location">Location</Label>
                                <Select>
                                    <SelectTrigger id="media-location">
                                        <SelectValue placeholder="Select where it will be used" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="homepage">Homepage</SelectItem>
                                        <SelectItem value="about">About Page</SelectItem>
                                        <SelectItem value="courses">Courses Page</SelectItem>
                                        <SelectItem value="forum">Forum</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>File Upload</Label>
                                <div className="flex items-center justify-center w-full">
                                    <Label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-background">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                                            <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                            <p className="text-xs text-muted-foreground">SVG, PNG, JPG or MP4</p>
                                        </div>
                                        <Input id="dropzone-file" type="file" className="hidden" />
                                    </Label>
                                </div> 
                            </div>
                            <Button className="w-full">Upload Media</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
