"use client";

import { useState, useMemo, useEffect, type DragEvent } from 'react';
import {
  UploadCloud,
  FileVideo,
  Settings2,
  Download,
  Loader2,
  X,
  CheckCircle2,
  FileCheck,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

type Step = 'upload' | 'options' | 'compressing' | 'complete';

const compressionProfiles = [
  { id: 'whatsapp', name: 'WhatsApp Status' },
  { id: 'instagram_post', name: 'Instagram Post' },
  { id: 'instagram_story', name: 'Instagram Story' },
  { id: 'tiktok', name: 'TikTok Clip' },
  { id: 'web_720p', name: 'Web Optimized (720p)' },
  { id: 'web_1080p', name: 'Web Optimized (1080p)' },
];

export function VideoProcessor() {
  const [step, setStep] = useState<Step>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [profile, setProfile] = useState<string>(compressionProfiles[4].id);
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();

  const handleFileSelect = (files: FileList | null) => {
    if (files && files.length > 0) {
      const selectedFile = files[0];
      if (!selectedFile.type.startsWith('video/')) {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload a valid video file.',
        });
        return;
      }
      setFile(selectedFile);
      setStep('options');
      setProgress(0);
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    handleFileSelect(files);
  };

  const startCompression = () => {
    setStep('compressing');
  };

  const reset = () => {
    setFile(null);
    setStep('upload');
    setProgress(0);
  };

  useEffect(() => {
    if (step === 'compressing') {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setStep('complete');
            return 100;
          }
          return prev + Math.random() * 5;
        });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [step]);

  const fileDetails = useMemo(() => {
    if (!file) return null;
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
    const newSize = (parseFloat(sizeInMB) * (0.2 + Math.random() * 0.2)).toFixed(2);
    const reduction = 100 - (Number(newSize) / Number(sizeInMB)) * 100;

    return {
        name: file.name,
        size: `${sizeInMB} MB`,
        newSize: `${newSize} MB`,
        reduction: `${reduction.toFixed(0)}%`
    };
  }, [file]);

  const renderContent = () => {
    switch (step) {
      case 'upload':
        return (
          <>
            <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 p-4 rounded-full">
                    <UploadCloud className="w-10 h-10 text-primary" />
                </div>
              <CardTitle className="text-2xl font-headline mt-4">Upload Your Video</CardTitle>
              <CardDescription>Drag & drop a file or click to select</CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className={cn(
                  'relative flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-lg transition-colors duration-300',
                  isDragging ? 'border-primary bg-primary/10' : 'border-border/50 hover:border-primary/50'
                )}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <FileVideo className="w-16 h-16 text-muted-foreground/50 mb-4" />
                <Button variant="outline" onClick={() => document.querySelector<HTMLInputElement>('input[type="file"]')?.click()}>
                  Select File
                </Button>
                <input
                  type="file"
                  accept="video/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={(e) => handleFileSelect(e.target.files)}
                />
              </div>
            </CardContent>
          </>
        );
      case 'options':
        return (
          <>
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl font-headline">Compression Settings</CardTitle>
                    <CardDescription>Choose an optimized profile for your video</CardDescription>
                  </div>
                  <Button variant="ghost" size="icon" className="w-8 h-8 flex-shrink-0" onClick={reset}>
                    <X className="h-4 w-4" />
                    <span className="sr-only">Cancel</span>
                  </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-secondary rounded-lg flex items-center gap-4 border border-border">
                <FileCheck className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-medium text-foreground truncate" title={fileDetails?.name}>{fileDetails?.name}</p>
                  <p className="text-sm text-muted-foreground">Size: {fileDetails?.size}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="compression-profile">Compression Profile</Label>
                <Select value={profile} onValueChange={setProfile}>
                  <SelectTrigger id="compression-profile" className="w-full">
                    <SelectValue placeholder="Select a profile" />
                  </SelectTrigger>
                  <SelectContent>
                    {compressionProfiles.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" onClick={startCompression}>
                <Sparkles className="mr-2 h-5 w-5" />
                Compress Video
              </Button>
            </CardFooter>
          </>
        );
      case 'compressing':
        return (
          <>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-headline">Compressing Video</CardTitle>
              <CardDescription>Please wait while we work our magic...</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center p-8 space-y-4">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <Progress value={progress} className="w-full h-3" />
              <p className="text-lg font-medium text-primary">{Math.floor(progress)}%</p>
            </CardContent>
          </>
        );
      case 'complete':
        return (
          <>
            <CardHeader className="text-center">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4"/>
              <CardTitle className="text-2xl font-headline">Compression Complete!</CardTitle>
              <CardDescription>Your video is ready for download.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="p-4 bg-secondary rounded-lg border border-border space-y-3">
                    <p className="font-medium text-foreground truncate text-center" title={fileDetails?.name}>{fileDetails?.name}</p>
                    <div className="flex justify-around text-center">
                        <div>
                            <div className="text-xs text-muted-foreground">Original</div>
                            <div className="font-bold text-foreground">{fileDetails?.size}</div>
                        </div>
                         <div>
                            <div className="text-xs text-muted-foreground">New Size</div>
                            <div className="font-bold text-foreground">{fileDetails?.newSize}</div>
                        </div>
                        <div>
                            <div className="text-xs text-muted-foreground">Reduction</div>
                            <Badge variant="secondary" className="text-green-400 border-green-400/20">{fileDetails?.reduction} Saved</Badge>
                        </div>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-2 pt-6">
              <Button className="w-full" size="lg" onClick={() => toast({ title: 'Download Started!', description: 'Your video is on its way.'})}>
                <Download className="mr-2 h-5 w-5" />
                Download
              </Button>
              <Button variant="outline" className="w-full" size="lg" onClick={reset}>
                <RotateCcw className="mr-2 h-5 w-5" />
                Compress Another
              </Button>
            </CardFooter>
          </>
        );
    }
  };

  return <Card className="shadow-2xl shadow-primary/5 bg-card/80 backdrop-blur-sm border-border/30">{renderContent()}</Card>;
}
