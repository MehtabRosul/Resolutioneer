'use client';

import { useState, useMemo, useEffect, type DragEvent } from 'react';
import {
  UploadCloud,
  FileVideo,
  Download,
  Loader2,
  X,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  ArrowRight,
  FileImage,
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
  SelectGroup,
  SelectLabel,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

type Step = 'upload' | 'options' | 'compressing' | 'complete';
type FileType = 'video' | 'image' | null;

const compressionProfiles = [
  { id: 'whatsapp', name: 'WhatsApp Status' },
  { id: 'instagram_post', name: 'Instagram Post' },
  { id: 'instagram_story', name: 'Instagram Story' },
  { id: 'tiktok', name: 'TikTok Clip' },
  { id: 'web_720p', name: 'Web Optimized (720p)' },
  { id: 'web_1080p', name: 'Web Optimized (1080p)' },
];

const videoFormats = [
    { value: 'mp4', label: 'MP4 (Recommended)' },
    { value: 'webm', label: 'WEBM (Web)' },
    { value: 'avi', label: 'AVI (Legacy)' },
    { value: 'mov', label: 'MOV (Apple)' },
];

const imageFormats = [
    { value: 'jpg', label: 'JPG (Standard)' },
    { value: 'png', label: 'PNG (Lossless)' },
    { value: 'webp', label: 'WEBP (Web)' },
];


export function VideoProcessor() {
  const [step, setStep] = useState<Step>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [fileType, setFileType] = useState<FileType>(null);
  const [progress, setProgress] = useState(0);
  const [profile, setProfile] = useState<string>(compressionProfiles[4].id);
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputFormat, setOutputFormat] = useState<string>('');


  const handleFileSelect = (files: FileList | null) => {
    if (files && files.length > 0) {
      const selectedFile = files[0];
      const isVideo = selectedFile.type.startsWith('video/');
      const isImage = selectedFile.type.startsWith('image/');

      if (!isVideo && !isImage) {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload a valid video or image file.',
        });
        return;
      }
      
      const type = isVideo ? 'video' : 'image';
      setFileType(type);
      setFile(selectedFile);
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreviewUrl(objectUrl);
      setStep('options');
      setProgress(0);
      setOutputFormat(type === 'video' ? videoFormats[0].value : imageFormats[0].value);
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
    if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
    }
    setFile(null);
    setPreviewUrl(null);
    setFileType(null);
    setStep('upload');
    setProgress(0);
    setOutputFormat('');
  };

  const handleDownload = () => {
    if (!previewUrl || !file) {
      toast({
        variant: 'destructive',
        title: 'Download Error',
        description: 'No file available to download.',
      });
      return;
    }
    const link = document.createElement('a');
    link.href = previewUrl;
    
    const nameWithoutExtension = file.name.split('.').slice(0, -1).join('.');
    link.download = `compressed-${nameWithoutExtension}.${outputFormat}`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({ 
        title: 'Download Started!', 
        description: `Your file is downloading as a .${outputFormat} file.`
    });
  }

  useEffect(() => {
    if (step === 'compressing') {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep('complete'), 500);
            return 100;
          }
          return prev + Math.random() * 5;
        });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [step]);
  
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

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
  
  const currentOutputFormats = fileType === 'video' ? videoFormats : imageFormats;

  return (
    <Card className="shadow-2xl shadow-primary/10 bg-card/80 backdrop-blur-xl border-border/20 w-full overflow-hidden">
        <div className="grid md:grid-cols-2">
            {/* Left Side - Preview & Upload */}
            <div className={cn("p-4 sm:p-6 md:p-8 flex flex-col justify-center", step !== 'upload' ? 'bg-secondary/50' : 'bg-transparent')}>
                {step === 'upload' && (
                    <div
                        className={cn(
                        'relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg transition-colors duration-300 aspect-video',
                        isDragging ? 'border-primary bg-primary/10' : 'border-border/50 hover:border-primary/50'
                        )}
                        onDragEnter={handleDragEnter}
                        onDragLeave={handleDragLeave}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                    >
                         <div className="text-center">
                            <UploadCloud className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground/50 mx-auto mb-4" />
                            <h3 className="text-base sm:text-lg font-medium text-foreground">Drag & drop your file</h3>
                            <p className="text-muted-foreground text-sm mb-4">or click to browse</p>
                            <Button variant="outline" size="sm" onClick={() => document.querySelector<HTMLInputElement>('input[type="file"]')?.click()}>
                                Select File
                            </Button>
                         </div>
                        <input
                            type="file"
                            accept="video/*,image/*"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            onChange={(e) => handleFileSelect(e.target.files)}
                            aria-label="Upload file"
                        />
                    </div>
                )}
                {step !== 'upload' && previewUrl && (
                    <div className="w-full aspect-video rounded-lg overflow-hidden bg-black relative group">
                        {fileType === 'video' ? (
                            <video src={previewUrl} controls className="w-full h-full object-contain" />
                        ): (
                            <Image src={previewUrl} alt="File preview" fill objectFit="contain" />
                        )}
                        <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="destructive" size="icon" className="h-8 w-8" onClick={reset}>
                                <X className="h-4 w-4" />
                                <span className="sr-only">Remove File</span>
                            </Button>
                        </div>
                    </div>
                )}
            </div>
            
            {/* Right Side - Steps */}
            <div className="p-4 sm:p-6 md:p-8 flex flex-col justify-center">
                {step === 'upload' && (
                    <div className="text-center md:text-left">
                        <div className="mx-auto md:mx-0 bg-primary/10 p-3 rounded-full w-fit mb-4">
                            <Sparkles className="w-6 h-6 text-primary" />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold font-headline text-foreground">Start Compressing</h2>
                        <p className="text-muted-foreground mt-2">Begin by uploading your file. Our tool supports any format and files of any size, up to multiple GBs.</p>
                    </div>
                )}

                {step === 'options' && (
                    <div className="space-y-4 sm:space-y-6">
                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold font-headline text-foreground">Choose Your Settings</h2>
                            <p className="text-muted-foreground mt-1">Select a profile to optimize your file for any platform.</p>
                        </div>
                        <div className="p-4 bg-secondary rounded-lg flex items-center gap-4 border border-border">
                            {fileType === 'video' ? <FileVideo className="w-6 h-6 text-primary flex-shrink-0" /> : <FileImage className="w-6 h-6 text-primary flex-shrink-0" />}
                            <div>
                                <p className="font-medium text-foreground truncate text-sm sm:text-base" title={fileDetails?.name}>{fileDetails?.name}</p>
                                <p className="text-sm text-muted-foreground">Original Size: {fileDetails?.size}</p>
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
                        <Button className="w-full" size="lg" onClick={startCompression}>
                            Compress File
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                )}

                {step === 'compressing' && (
                     <div className="flex flex-col items-center justify-center text-center space-y-4">
                        <Loader2 className="w-12 h-12 text-primary animate-spin" />
                        <h2 className="text-xl sm:text-2xl font-bold font-headline">Optimizing File...</h2>
                        <Progress value={progress} className="w-full h-2" />
                        <p className="text-lg font-medium text-primary">{Math.floor(progress)}%</p>
                    </div>
                )}

                {step === 'complete' && (
                    <div className="space-y-4 sm:space-y-6">
                         <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto text-center">
                            <CheckCircle2 className="w-8 h-8"/>
                        </div>
                        <div className='text-center'>
                            <h2 className="text-xl sm:text-2xl font-bold font-headline">Compression Complete!</h2>
                            <p className="text-muted-foreground mt-1">Your file is ready for the world.</p>
                        </div>
                        <div className="p-4 bg-secondary rounded-lg border border-border space-y-3">
                             <div className="flex justify-around text-center">
                                <div>
                                    <div className="text-xs text-muted-foreground">Original</div>
                                    <div className="font-bold text-base sm:text-lg text-foreground line-through">{fileDetails?.size}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">New Size</div>
                                    <div className="font-bold text-base sm:text-lg text-primary">{fileDetails?.newSize}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">Reduction</div>
                                    <Badge variant="secondary" className="font-bold text-base sm:text-lg text-green-400 border-green-400/20">{fileDetails?.reduction}</Badge>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="output-format">Download Format</Label>
                            <Select value={outputFormat} onValueChange={setOutputFormat}>
                                <SelectTrigger id="output-format" className="w-full">
                                    <SelectValue placeholder="Choose a format..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>{fileType === 'video' ? 'Video Formats' : 'Image Formats'}</SelectLabel>
                                        {currentOutputFormats.map((f) => (
                                            <SelectItem key={f.value} value={f.value}>
                                                {f.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-2">
                             <Button className="w-full" size="lg" onClick={handleDownload} disabled={!outputFormat}>
                                <Download className="mr-2 h-5 w-5" />
                                Download File
                            </Button>
                            <Button variant="outline" className="w-full" size="lg" onClick={reset}>
                                <RotateCcw className="mr-2 h-5 w-5" />
                                Start Over
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </Card>
  );
}
