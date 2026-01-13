import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { users, courses } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function AttendancePage() {
    const teacherId = '4'; // Mock teacher
    const teacherCourses = courses.filter(c => c.teacherId === teacherId);
    // For simplicity, we'll just show students from the first course
    const courseStudents = users.filter(u => teacherCourses[0]?.studentIds.includes(u.id));

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold font-headline">Attendance</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Mark Attendance</CardTitle>
                    <div className="flex items-center gap-4 pt-4">
                        <div className="w-full max-w-xs">
                            <Label>Course</Label>
                            <Select defaultValue={teacherCourses[0]?.id}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a course" />
                                </SelectTrigger>
                                <SelectContent>
                                    {teacherCourses.map(course => (
                                        <SelectItem key={course.id} value={course.id}>{course.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="w-full max-w-xs">
                            <Label>Date</Label>
                            <input type="date" defaultValue={new Date().toISOString().substring(0, 10)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <form>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student</TableHead>
                                    <TableHead className="text-center">Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {courseStudents.map(student => (
                                    <TableRow key={student.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Avatar>
                                                    <AvatarImage src={student.avatarUrl} />
                                                    <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <div className="font-medium">{student.name}</div>
                                                    <div className="text-sm text-muted-foreground">{student.email}</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <RadioGroup defaultValue="present" className="flex justify-center gap-4">
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="present" id={`present-${student.id}`} />
                                                    <Label htmlFor={`present-${student.id}`}>Present</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="absent" id={`absent-${student.id}`} />
                                                    <Label htmlFor={`absent-${student.id}`}>Absent</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="late" id={`late-${student.id}`} />
                                                    <Label htmlFor={`late-${student.id}`}>Late</Label>
                                                </div>
                                            </RadioGroup>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        <div className="flex justify-end mt-6">
                            <Button>Submit Attendance</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
