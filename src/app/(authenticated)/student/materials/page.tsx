'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { courses, materials } from '@/lib/mock-data';
import { FileText, Video, Link as LinkIcon, Download, Upload, Search } from 'lucide-react';
import { format } from 'date-fns';

const materialIcons = {
    pdf: <FileText className="h-6 w-6 text-destructive" />,
    video: <Video className="h-6 w-6 text-blue-500" />,
    link: <LinkIcon className="h-6 w-6 text-green-500" />,
};

export default function StudentMaterialsPage() {
    const [selectedCourse, setSelectedCourse] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const studentId = '1';
    const studentCourses = courses.filter(c => c.studentIds.includes(studentId));
    
    const allStudentMaterials = materials.filter(m => studentCourses.some(c => c.id === m.courseId));

    const filteredMaterials = allStudentMaterials
        .filter(material => selectedCourse === 'all' || material.courseId === selectedCourse)
        .filter(material => material.title.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Course Materials</h1>
                    <p className="text-muted-foreground">Find all your lecture notes, videos, and resources here.</p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between gap-4">
                        <div className="relative flex-1">
                             <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input 
                                placeholder="Search materials..." 
                                className="pl-8"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="w-full max-w-xs">
                            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a course" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Courses</SelectItem>
                                    {studentCourses.map(course => (
                                        <SelectItem key={course.id} value={course.id}>{course.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredMaterials.map(material => {
                            const course = courses.find(c => c.id === material.courseId);
                            return (
                                <Card key={material.id} className="flex flex-col">
                                    <CardHeader className="flex-row items-start gap-4 space-y-0">
                                        <div className="flex-shrink-0 pt-1">{materialIcons[material.type]}</div>
                                        <div className="flex-1">
                                            <CardTitle className="text-base">{material.title}</CardTitle>
                                            <CardDescription>{course?.name}</CardDescription>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="flex-1 flex flex-col justify-end">
                                        <div className="text-xs text-muted-foreground mb-4">
                                            Uploaded on {format(new Date(material.uploadedAt), 'PPP')}
                                        </div>
                                        <Button variant="outline" className="w-full" asChild>
                                            <a href={material.url} target="_blank" rel="noopener noreferrer">
                                                <Download className="mr-2 h-4 w-4" />
                                                Download
                                            </a>
                                        </Button>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                     {filteredMaterials.length === 0 && (
                        <div className="text-center py-12 text-muted-foreground">
                            <p>No materials found.</p>
                            {searchTerm && <p className="text-sm">Try adjusting your search or filter.</p>}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
