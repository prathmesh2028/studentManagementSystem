export type User = {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  avatarUrl: string;
};

export type Course = {
  id: string;
  name:string;
  code: string;
  teacherId: string;
  studentIds: string[];
};

export type Grade = {
  id: string;
  studentId: string;
  courseId: string;
  assignment: string;
  score: number;
  total: number;
  date: string;
};

export type Attendance = {
  id: string;
  studentId: string;
  courseId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
};

export type Material = {
  id: string;
  courseId: string;
  title: string;
  type: 'pdf' | 'video' | 'link';
  url: string;
  uploadedAt: string;
}

export type Notification = {
  id: string;
  title: string;
  description: string;
  read: boolean;
};

export type Assignment = {
    id: string;
    courseId: string;
    title: string;
    dueDate: string;
}
