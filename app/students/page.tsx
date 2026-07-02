"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StudentTable from "@/components/StudentTable";
import { getStudents, Student } from "@/data/students";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);

  // ប្រើប្រាស់ useEffect ដើម្បីទាញយកទិន្នន័យនៅ Client-side
  useEffect(() => {
    setStudents(getStudents());
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">បញ្ជីឈ្មោះសិស្ស</h2>
        <Link href="/students/create" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
          + បន្ថែមសិស្សថ្មី
        </Link>
      </div>

      <StudentTable students={students} />
    </div>
  );
}