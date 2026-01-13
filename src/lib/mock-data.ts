import type { User, Course, Grade, Attendance, Notification, Material, Assignment } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const users: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'student@example.com', role: 'student', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-student')?.imageUrl || '' },
  { id: '2', name: 'Bob Williams', email: 'bob@example.com', role: 'student', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-2')?.imageUrl || '' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'student', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-3')?.imageUrl || '' },
  { id: '4', name: 'Diana Miller', email: 'teacher@example.com', role: 'teacher', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-teacher')?.imageUrl || '' },
  { id: '5', name: 'Admin User', email: 'admin@example.com', role: 'admin', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-admin')?.imageUrl || '' },
  { id: '6', name: 'Eve Davis', email: 'eve@example.com', role: 'teacher', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar-4')?.imageUrl || '' },
];

export const courses: Course[] = [
  { id: '101', name: 'Intro to Computer Science', code: 'CS101', teacherId: '4', studentIds: ['1', '2'] },
  { id: '102', name: 'World History', code: 'HIST203', teacherId: '6', studentIds: ['1', '3'] },
  { id: '103', name: 'Calculus I', code: 'MATH101', teacherId: '4', studentIds: ['2', '3'] },
];

export const grades: Grade[] = [
  { id: 'g1', studentId: '1', courseId: '101', assignment: 'Midterm Exam', score: 88, total: 100, date: '2023-10-15' },
  { id: 'g2', studentId: '1', courseId: '102', assignment: 'Essay on Roman Empire', score: 92, total: 100, date: '2023-10-20' },
  { id: 'g3', studentId: '2', courseId: '101', assignment: 'Midterm Exam', score: 95, total: 100, date: '2023-10-15' },
  { id: 'g4', studentId: '2', courseId: '103', assignment: 'Quiz 1', score: 78, total: 100, date: '2023-09-30' },
  { id: 'g5', studentId: '3', courseId: '102', assignment: 'Essay on Roman Empire', score: 85, total: 100, date: '2023-10-20' },
  { id: 'g6', studentId: '3', courseId: '103', assignment: 'Quiz 1', score: 90, total: 100, date: '2023-09-30' },
];

export const attendance: Attendance[] = [
    { id: 'a1', studentId: '1', courseId: '101', date: '2023-11-01', status: 'present' },
    { id: 'a2', studentId: '2', courseId: '101', date: '2023-11-01', status: 'present' },
    { id: 'a3', studentId: '1', courseId: '101', date: '2023-11-03', status: 'absent' },
    { id: 'a4', studentId: '2', courseId: '101', date: '2023-11-03', status: 'present' },
];

export const notifications: Notification[] = [
    { id: 'n1', title: 'New Grade Added', description: 'Your grade for the Midterm Exam is available.', read: false },
    { id: 'n2', title: 'Assignment Due Soon', description: 'Final project for CS101 is due in 3 days.', read: false },
    { id: 'n3', title: 'Class Canceled', description: 'HIST203 on Friday is canceled.', read: true },
];

export const materials: Material[] = [
    { id: 'm1', courseId: '101', title: 'Lecture 1: Intro to Algorithms', type: 'pdf', url: '#', uploadedAt: '2023-09-05' },
    { id: 'm2', courseId: '101', title: 'Video: Big O Notation Explained', type: 'video', url: '#', uploadedAt: '2023-09-10' },
    { id: 'm3', courseId: '102', title: 'Reading: The Fall of Rome', type: 'pdf', url: '#', uploadedAt: '2023-09-08' },
    { id: 'm4', courseId: '103', title: 'Practice: Derivative Problems', type: 'link', url: '#', uploadedAt: '2023-09-12' },
    { id: 'm5', courseId: '101', title: 'Data Structures Overview', type: 'pdf', url: '#', uploadedAt: '2023-09-15' },
    { id: 'm6', courseId: '102', title: 'Timeline of Ancient Greece', type: 'link', url: '#', uploadedAt: '2023-09-18' },
    { id: 'm7', courseId: '103', title: 'Video: Integration by Parts', type: 'video', url: '#', uploadedAt: '2023-09-20' },
    { id: 'm8', courseId: '101', title: 'Sample Final Exam Questions', type: 'pdf', url: '#', uploadedAt: '2023-11-05' },
    { id: 'm9', courseId: '103', title: 'Calculus Cheat Sheet', type: 'pdf', url: '#', uploadedAt: '2023-11-02' },
]

export const assignments: Assignment[] = [
    { id: 'as1', courseId: '101', title: 'Homework 3', dueDate: '2023-11-15' },
    { id: 'as2', courseId: '102', title: 'Research Paper Outline', dueDate: '2023-11-18' },
    { id: 'as3', courseId: '103', title: 'Final Exam', dueDate: '2023-12-10' },
    { id: 'as4', courseId: '101', title: 'Final Project', dueDate: '2023-12-12' },
]
