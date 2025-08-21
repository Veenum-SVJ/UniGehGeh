
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, UploadCloud, File as FileIcon, X } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

type MediaItem = {
    title: string;
    type: string;
    location: string;
    url: string;
};

const initialMediaItems: MediaItem[] = [
    { title: "Homepage Hero Video", type: "Video", location: "Homepage", url: "https://.../video1.mp4" },
    { title: "GehGeh Portrait", type: "Image", location: "About Page", url: "https://.../gehgeh.png" },
    { title: "Course Preview: Persuasion", type: "Video", location: "Courses Page", url: "https://.../video2.mp4" },
];

export default function AdminMediaPage() {
    const { toast } = useToast();
    const [mediaItems, setMediaItems] = useState<MediaItem[]>(initialMediaItems);
    const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
    const [newTitle, setNewTitle] = useState("");

    const [newMediaTitle, setNewMediaTitle] = useState("");
    const [newMediaLocation, setNewMediaLocation] = useState("");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleUpload = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!selectedFile || !newMediaTitle || !newMediaLocation) {
             toast({
                title: "Missing Information",
                description: "Please fill out all fields and select a file.",
                variant: "destructive",
            });
            return;
        }

        const newMedia: MediaItem = {
            title: newMediaTitle,
            type: selectedFile.type.startsWith("image/") ? "Image" : selectedFile.type.startsWith("video/") ? "Video" : "File",
            location: newMediaLocation,
            url: URL.createObjectURL(selectedFile) // Placeholder URL
        };

        setMediaItems([newMedia, ...mediaItems]);

        toast({
          title: "Upload Successful!",
          description: `"${newMediaTitle}" has been added to the library.`,
        });

        // Reset form
        setNewMediaTitle("");
        setNewMediaLocation("");
        setSelectedFile(null);
        const form = e.target as HTMLFormElement;
        form.reset();
    }

    const handleDelete = (itemToDelete: MediaItem) => {
        setMediaItems(mediaItems.filter(item => item.title !== itemToDelete.title));
        toast({
          title: "Media Deleted",
          description: `"${itemToDelete.title}" has been removed.`,
          variant: "destructive",
        });
    }

    const handleEdit = (itemToEdit: MediaItem) => {
        setEditingItem(itemToEdit);
        setNewTitle(itemToEdit.title);
    }
    
    const handleSaveEdit = () => {
        if (editingItem) {
            setMediaItems(mediaItems.map(item => item.title === editingItem.title ? { ...item, title: newTitle } : item));
            toast({
                title: "Media Updated",
                description: `The title has been updated to "${newTitle}".`,
            });
            setEditingItem(null);
            setNewTitle("");
        }
    }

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
                                                <Dialog>
                                                    <AlertDialog>
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                                    <MoreHorizontal className="h-4 w-4" />
                                                                    <span className="sr-only">Toggle menu</span>
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end">
                                                                <DialogTrigger asChild>
                                                                    <DropdownMenuItem onSelect={() => handleEdit(item)}>Edit</DropdownMenuItem>
                                                                </DialogTrigger>
                                                                <DropdownMenuItem onClick={() => toast({ title: "Replace Media", description: "This would open the file browser."})}>Replace</DropdownMenuItem>
                                                                <AlertDialogTrigger asChild>
                                                                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                                                </AlertDialogTrigger>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                        <AlertDialogContent>
                                                            <AlertDialogHeader>
                                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                                <AlertDialogDescription>
                                                                    This action cannot be undone. This will permanently delete the media file.
                                                                </AlertDialogDescription>
                                                            </AlertDialogHeader>
                                                            <AlertDialogFooter>
                                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                                <AlertDialogAction onClick={() => handleDelete(item)}>Delete</AlertDialogAction>
                                                            </AlertDialogFooter>
                                                        </AlertDialogContent>
                                                    </AlertDialog>
                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>Edit Media Title</DialogTitle>
                                                            <DialogDescription>
                                                                Update the title for your media item.
                                                            </DialogDescription>
                                                        </DialogHeader>
                                                        <div className="space-y-4 py-4">
                                                            <div className="space-y-2">
                                                                <Label htmlFor="edit-title">Title</Label>
                                                                <Input id="edit-title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
                                                            </div>
                                                        </div>
                                                        <DialogFooter>
                                                            <DialogClose asChild>
                                                                <Button variant="outline">Cancel</Button>
                                                            </DialogClose>
                                                            <DialogClose asChild>
                                                                <Button onClick={handleSaveEdit}>Save Changes</Button>
                                                            </DialogClose>
                                                        </DialogFooter>
                                                    </DialogContent>
                                                </Dialog>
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
                         <form onSubmit={handleUpload}>
                        <CardContent className="space-y-4">
                           
                                <div className="space-y-2">
                                    <Label htmlFor="media-title">Media Title</Label>
                                    <Input id="media-title" placeholder="e.g., About Page Image" required value={newMediaTitle} onChange={(e) => setNewMediaTitle(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="media-location">Location</Label>
                                    <Select required onValueChange={setNewMediaLocation} value={newMediaLocation}>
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
                                            {selectedFile ? (
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <FileIcon className="w-8 h-8 mb-2 text-primary" />
                                                    <p className="mb-1 font-semibold text-primary">{selectedFile.name}</p>
                                                    <p className="text-xs text-muted-foreground">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                                     <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={(e) => { e.preventDefault(); setSelectedFile(null)}}>
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                                    <p className="text-xs text-muted-foreground">SVG, PNG, JPG or MP4</p>
                                                </div>
                                            )}
                                            <Input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} />
                                        </Label>
                                    </div> 
                                </div>
                                <Button className="w-full" type="submit">Upload Media</Button>
                           
                        </CardContent>
                         </form>
                    </Card>
                </div>
            </div>
        </div>
    );
}
