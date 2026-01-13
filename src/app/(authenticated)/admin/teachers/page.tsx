
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { users as initialUsers, courses } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MoreHorizontal, PlusCircle, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AddUserDialog } from '@/components/admin/add-user-dialog';
import type { User } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AdminTeachersPage() {
    const [users, setUsers] = useState<User[]>(initialUsers);
    
    const teachers = users.filter(u => u.role === 'teacher');

    const handleAddUser = (newUser: Omit<User, 'id' | 'avatarUrl'>) => {
        const avatar = PlaceHolderImages.find(p => p.id.includes('avatar'));
        setUsers(prevUsers => [
            ...prevUsers,
            {
                ...newUser,
                id: (prevUsers.length + 1).toString(),
                avatarUrl: avatar?.imageUrl || '',
            }
        ]);
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Teachers</h1>
                    <p className="text-muted-foreground">Manage all teacher accounts and information.</p>
                </div>
                <AddUserDialog role="teacher" onUserAdded={handleAddUser}>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Teacher
                    </Button>
                </AddUserDialog>
            </div>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                         <div className="relative flex-1">
                             <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search teachers by name or email..." className="pl-8"/>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Assigned Courses</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {teachers.map(teacher => {
                                const teacherCourses = courses.filter(c => c.teacherId === teacher.id);
                                return (
                                    <TableRow key={teacher.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Avatar>
                                                    <AvatarImage src={teacher.avatarUrl} />
                                                    <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div className="font-medium">{teacher.name}</div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex gap-1 flex-wrap">
                                                {teacherCourses.map(c => <Badge key={c.id} variant="secondary">{c.name}</Badge>)}
                                            </div>
                                        </TableCell>
                                        <TableCell>{teacher.email}</TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button aria-haspopup="true" size="icon" variant="ghost">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                        <span className="sr-only">Toggle menu</span>
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem>Edit</DropdownMenuItem>
                                                    <DropdownMenuItem>View Schedule</DropdownMenuItem>
                                                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
