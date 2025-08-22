

"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, UploadCloud, File as FileIcon, X, Image as ImageIcon, Video as VideoIcon } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { collection, getDocs, DocumentData } from "firebase/firestore";


type MediaItem = {
    title: string;
    type: string;
    location: string;
    url: string;
};

const initialMediaItems: MediaItem[] = [
    { title: "Homepage Hero Video", type: "Video", location: "Homepage", url: "https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4" },
    { title: "GehGeh Portrait", type: "Image", location: "About Page", url: "https://placehold.co/600x600.png" },
    { title: "Course Preview: Persuasion", type: "Video", location: "Courses Page", url: "https://placehold.co/600x400.png" },
];

const MEDIA_STORAGE_KEY = 'gehgeh_media_items';

export default function AdminMediaPage() {
    const { toast } = useToast();
    const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
    const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
    const [newTitle, setNewTitle] = useState("");

    const [newMediaTitle, setNewMediaTitle] = useState("");
    const [newMediaLocation, setNewMediaLocation] = useState("");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [courseTitles, setCourseTitles] = useState<string[]>([]);
    
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [replacingItem, setReplacingItem] = useState<MediaItem | null>(null);


    useEffect(() => {
        try {
            const savedMedia = localStorage.getItem(MEDIA_STORAGE_KEY);
            if (savedMedia) {
                setMediaItems(JSON.parse(savedMedia));
            } else {
                setMediaItems(initialMediaItems);
            }
        } catch (error) {
            console.error("Failed to parse media from localStorage", error);
            setMediaItems(initialMediaItems);
        }

        async function fetchCourseTitles() {
            const coursesCollection = collection(db, "courses");
            const querySnapshot = await getDocs(coursesCollection);
            const titles = querySnapshot.docs.map(doc => doc.data().title);
            setCourseTitles(titles);
        }
        fetchCourseTitles();

    }, []);

    useEffect(() => {
        try {
            if(mediaItems.length > 0) {
              localStorage.setItem(MEDIA_STORAGE_KEY, JSON.stringify(mediaItems));
            }
        } catch (error) {
            console.error("Failed to save media to localStorage", error);
        }
    }, [mediaItems]);

    const handleReplaceClick = (item: MediaItem) => {
        setReplacingItem(item);
        fileInputRef.current?.click();
    };

    const handleReplaceFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && replacingItem) {
            handleUpload(e, true, replacingItem);
        }
    };


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleUpload = async (e: React.FormEvent<HTMLFormElement> | React.ChangeEvent<HTMLInputElement>, isReplacement = false, itemToReplace?: MediaItem) => {
        e.preventDefault();
        
        const fileToUpload = isReplacement ? (e.target as HTMLInputElement).files?.[0] : selectedFile;

        if (!fileToUpload) {
            toast({ title: "No file selected", variant: "destructive" });
            return;
        }
        
        if (!isReplacement && (!newMediaTitle || !newMediaLocation)) {
             toast({
                title: "Missing Information",
                description: "Please fill out all fields and select a file.",
                variant: "destructive",
            });
            return;
        }

        setIsUploading(true);
        setUploadProgress(0);

        const storageRef = ref(storage, `media/${Date.now()}-${fileToUpload.name}`);
        const uploadTask = uploadBytesResumable(storageRef, fileToUpload);

        uploadTask.on('state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setUploadProgress(progress);
            },
            (error) => {
                console.error("Upload failed:", error);
                toast({
                    title: "Upload Failed",
                    description: "There was an error uploading your file. Please try again.",
                    variant: "destructive",
                });
                setIsUploading(false);
            },
            () => {
                getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
                    if (isReplacement && itemToReplace) {
                        setMediaItems(prev => prev.map(item => 
                            item.title === itemToReplace.title 
                            ? { ...item, url: downloadURL, type: fileToUpload.type.startsWith("image/") ? "Image" : fileToUpload.type.startsWith("video/") ? "Video" : "File" } 
                            : item
                        ));
                         toast({
                            title: "Media Replaced!",
                            description: `"${itemToReplace.title}" has been updated.`,
                        });
                        setReplacingItem(null);

                    } else {
                        const newMedia: MediaItem = {
                            title: newMediaTitle,
                            type: fileToUpload.type.startsWith("image/") ? "Image" : fileToUpload.type.startsWith("video/") ? "Video" : "File",
                            location: newMediaLocation,
                            url: downloadURL
                        };

                        setMediaItems(prevItems => [newMedia, ...prevItems]);

                        toast({
                          title: "Upload Successful!",
                          description: `"${newMediaTitle}" has been added to the library.`,
                        });

                        // Reset form
                        setNewMediaTitle("");
                        setNewMediaLocation("");
                        setSelectedFile(null);
                        const form = (e.target as HTMLFormElement);
                        if (form.reset) form.reset();
                    }
                    
                    setIsUploading(false);
                });
            }
        );
    }

    const handleDelete = (itemToDelete: MediaItem) => {
        // Note: This only deletes from the local state.
        // A full implementation would also delete the file from Firebase Storage.
        setMediaItems(mediaItems.filter(item => item.title !== itemToDelete.title));
        toast({
          title: "Media Deleted",
          description: `"${itemToDelete.title}" has been removed from the list.`,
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
            
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleReplaceFileChange}
            />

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
                                        <TableHead className="w-[100px]">Preview</TableHead>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Location</TableHead>
                                        <TableHead><span className="sr-only">Actions</span></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mediaItems.map((item, index) => (
                                        <TableRow key={index}>
                                            <TableCell>
                                                {item.type === 'Image' ? (
                                                    <Image src={item.url} alt={item.title} width={64} height={64} className="rounded-md object-cover w-16 h-16 bg-muted"/>
                                                ) : item.type === 'Video' ? (
                                                    <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center">
                                                        <VideoIcon className="h-8 w-8 text-muted-foreground" />
                                                    </div>
                                                ) : (
                                                     <div className="w-16 h-16 bg-muted rounded-md flex items-center justify-center">
                                                        <FileIcon className="h-8 w-8 text-muted-foreground" />
                                                    </div>
                                                )}
                                            </TableCell>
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
                                                                <DropdownMenuItem onSelect={() => handleReplaceClick(item)}>Replace</DropdownMenuItem>
                                                                <AlertDialogTrigger asChild>
                                                                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                                                </AlertDialogTrigger>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                        <AlertDialogContent>
                                                            <AlertDialogHeader>
                                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                                <AlertDialogDescription>
                                                                    This action cannot be undone. This will permanently delete the media file from your media list. Deleting from storage is not yet implemented.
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
                                    <Input id="media-title" placeholder="e.g., About Page Image" required value={newMediaTitle} onChange={(e) => setNewMediaTitle(e.target.value)} disabled={isUploading} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="media-location">Location</Label>
                                    <Select required onValueChange={setNewMediaLocation} value={newMediaLocation} disabled={isUploading}>
                                        <SelectTrigger id="media-location">
                                            <SelectValue placeholder="Select where it will be used" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Homepage">Homepage</SelectItem>
                                            <SelectItem value="About Page">About Page</SelectItem>
                                            <SelectItem value="Forum">Forum</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                            {courseTitles.map(title => (
                                                <SelectItem key={title} value={title}>{title}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>File Upload</Label>
                                    <div className="flex items-center justify-center w-full">
                                        <Label htmlFor="dropzone-file" className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg bg-muted ${isUploading ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-background'}`}>
                                            {selectedFile ? (
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <FileIcon className="w-8 h-8 mb-2 text-primary" />
                                                    <p className="mb-1 font-semibold text-primary">{selectedFile.name}</p>
                                                    <p className="text-xs text-muted-foreground">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                                     <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={(e) => { e.preventDefault(); if(!isUploading) setSelectedFile(null)}}>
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
                                            <Input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} disabled={isUploading} />
                                        </Label>
                                    </div> 
                                </div>
                                {isUploading && (
                                    <div className="space-y-2">
                                        <Label>Upload Progress</Label>
                                        <Progress value={uploadProgress} />
                                        <p className="text-xs text-muted-foreground text-center">{Math.round(uploadProgress)}%</p>
                                    </div>
                                )}
                                <Button className="w-full" type="submit" disabled={isUploading || !selectedFile}>
                                    {isUploading ? "Uploading..." : "Upload Media"}
                                </Button>
                           
                        </CardContent>
                         </form>
                    </Card>
                </div>
            </div>
        </div>
    );
}
