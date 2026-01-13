
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { courses, users } from '@/lib/mock-data';
import { MoreHorizontal, PlusCircle, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AdminCoursesPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Courses</h1>
                    <p className="text-muted-foreground">Manage all courses in the system.</p>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Course
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                         <div className="relative flex-1">
                             <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search courses by name or code..." className="pl-8"/>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {courses.map(course => {
                            const teacher = users.find(u => u.id === course.teacherId);
                            const courseImage = PlaceHolderImages.find(p => p.id === `course-${course.id.slice(-1)}`);
                            
                            return (
                                <Card key={course.id} className="overflow-hidden">
                                    <div className="relative">
                                        {courseImage && (
                                            <Image
                                                src={courseImage.imageUrl}
                                                alt={course.name}
                                                width={600}
                                                height={400}
                                                data-ai-hint={courseImage.imageHint}
                                                className="h-40 w-full object-cover"
                                            />
                                        )}
                                        <div className="absolute top-2 right-2">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button size="icon" variant="secondary" className="h-8 w-8">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                        <span className="sr-only">Toggle menu</span>
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem>Edit Course</DropdownMenuItem>
                                                    <DropdownMenuItem>Manage Roster</DropdownMenuItem>
                                                    <DropdownMenuItem className="text-destructive">Archive Course</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </div>
                                    <CardHeader>
                                        <CardTitle>{course.name}</CardTitle>
                                        <CardDescription>{course.code}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex justify-between text-sm text-muted-foreground">
                                            <span>Teacher</span>
                                            <span>{teacher?.name || 'N/A'}</span>
                                        </div>
                                        <div className="flex justify-between text-sm text-muted-foreground mt-1">
                                            <span>Students</span>
                                            <Badge variant="outline">{course.studentIds.length}</Badge>
                                        </div>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
