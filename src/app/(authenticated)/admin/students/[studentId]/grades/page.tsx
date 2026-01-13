
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { courses, grades, users } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function AdminStudentGradesPage({ params }: { params: { studentId: string } }) {
    const { studentId } = params;
    const student = users.find(u => u.id === studentId);
    const studentCourses = courses.filter(c => c.studentIds.includes(studentId));

    if (!student) {
        return <div className="text-center">Student not found.</div>;
    }

    return (
        <div className="space-y-8">
            <div className='flex items-center gap-4'>
                <Button asChild variant="outline" size="icon">
                    <Link href="/admin/students"><ArrowLeft /></Link>
                </Button>
                <div>
                    <h1 className="text-3xl font-bold font-headline">Grades for {student.name}</h1>
                    <p className="text-muted-foreground">{student.email}</p>
                </div>
            </div>

            {studentCourses.map(course => {
                const courseGrades = grades.filter(g => g.studentId === studentId && g.courseId === course.id);
                const courseAverage = courseGrades.length > 0
                    ? courseGrades.reduce((acc, g) => acc + (g.score / g.total) * 100, 0) / courseGrades.length
                    : 0;
                
                return (
                    <Card key={course.id}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle>{course.name}</CardTitle>
                                    <CardDescription>{course.code}</CardDescription>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-muted-foreground">Overall Grade</p>
                                    <p className="text-2xl font-bold">{courseAverage.toFixed(1)}%</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Assignment</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead className="text-right">Score</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {courseGrades.length > 0 ? courseGrades.map(grade => (
                                        <TableRow key={grade.id}>
                                            <TableCell className="font-medium">{grade.assignment}</TableCell>
                                            <TableCell>{format(new Date(grade.date), 'PPP')}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <span>{grade.score} / {grade.total}</span>
                                                    <Badge variant={grade.score/grade.total > 0.8 ? 'default' : 'destructive'} className="w-16 justify-center bg-opacity-70">{((grade.score/grade.total)*100).toFixed(0)}%</Badge>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    )) : (
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-center text-muted-foreground">No grades recorded for this course yet.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                );
            })}
             {studentCourses.length === 0 && (
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-center text-muted-foreground">This student is not enrolled in any courses.</p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}