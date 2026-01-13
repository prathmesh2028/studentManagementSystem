import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { courses, grades } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function StudentGradesPage() {
    const studentId = '1'; // Mock student
    const studentCourses = courses.filter(c => c.studentIds.includes(studentId));

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold font-headline">My Grades</h1>
            {studentCourses.map(course => {
                const courseGrades = grades.filter(g => g.studentId === studentId && g.courseId === course.id);
                const courseAverage = courseGrades.reduce((acc, g) => acc + (g.score / g.total) * 100, 0) / courseGrades.length || 0;
                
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
                                    {courseGrades.map(grade => (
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
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
