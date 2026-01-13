import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { users, courses, grades } from '@/lib/mock-data';
import { Download } from 'lucide-react';

export default function GradebookPage() {
    const teacherId = '4'; // Mock teacher
    const teacherCourses = courses.filter(c => c.teacherId === teacherId);
    // Mock: just use first course
    const selectedCourseId = teacherCourses[0]?.id;
    const courseStudents = users.filter(u => u.role === 'student' && courses.find(c => c.id === selectedCourseId)?.studentIds.includes(u.id));
    // Mock assignments for the table header
    const courseAssignments = ['Midterm Exam', 'Homework 3', 'Final Project'];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-headline">Gradebook</h1>
                 <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                </Button>
            </div>
            
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                         <div>
                            <CardTitle>Grades for {courses.find(c => c.id === selectedCourseId)?.name}</CardTitle>
                            <CardDescription>Enter scores for each student and assignment.</CardDescription>
                        </div>
                         <div className="w-full max-w-xs">
                            <Select defaultValue={selectedCourseId}>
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
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[250px]">Student</TableHead>
                                {courseAssignments.map(assignment => (
                                    <TableHead key={assignment} className="text-center">{assignment}</TableHead>
                                ))}
                                <TableHead className="text-right font-bold">Overall</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {courseStudents.map(student => {
                                const studentGrades = grades.filter(g => g.studentId === student.id && g.courseId === selectedCourseId);
                                const overall = studentGrades.reduce((sum, g) => sum + g.score, 0) / studentGrades.length || 0;
                                return (
                                <TableRow key={student.id}>
                                    <TableCell className="font-medium">{student.name}</TableCell>
                                    {courseAssignments.map(assignment => {
                                        const grade = studentGrades.find(g => g.assignment === assignment);
                                        return (
                                            <TableCell key={assignment} className="text-center">
                                                <Input type="number" defaultValue={grade?.score} className="max-w-[80px] mx-auto text-center" />
                                            </TableCell>
                                        );
                                    })}
                                    <TableCell className="text-right font-medium">{overall.toFixed(1)}%</TableCell>
                                </TableRow>
                            )})}
                        </TableBody>
                    </Table>
                    <div className="flex justify-end mt-6">
                        <Button>Save Grades</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
