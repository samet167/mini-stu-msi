"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getStudentById, Student } from "@/data/students";

export default function StudentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [student, setStudent] = useState<Student | undefined>(undefined);

  useEffect(() => {
    if (params?.id) {
      const data = getStudentById(params.id as string);
      setStudent(data);
    }
  }, [params]);

  if (!student) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">រកមិនឃើញទិន្នន័យសិស្សឡើយ!</p>
        <Link href="/students" className="text-blue-600 hover:underline">ត្រឡប់ទៅក្រោយ</Link>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">ប្រវត្តិរូបសិស្ស</h2>
      
      <div className="space-y-4 text-base">
        <div className="flex border-b border-gray-100 pb-2">
          <span className="w-32 font-medium text-gray-500">អត្តសញ្ញាណ៖</span>
          <span className="text-gray-900">{student.id}</span>
        </div>
        <div className="flex border-b border-gray-100 pb-2">
          <span className="w-32 font-medium text-gray-500">ឈ្មោះ៖</span>
          <span className="text-gray-900 font-semibold">{student.name}</span>
        </div>
        <div className="flex border-b border-gray-100 pb-2">
          <span className="w-32 font-medium text-gray-500">អ៊ីមែល៖</span>
          <span className="text-gray-900">{student.email}</span>
        </div>
        <div className="flex border-b border-gray-100 pb-2">
          <span className="w-32 font-medium text-gray-500">ជំនាញ៖</span>
          <span className="text-gray-900">{student.major}</span>
        </div>
        <div className="flex pb-2">
          <span className="w-32 font-medium text-gray-500">ឆ្នាំសិក្សា៖</span>
          <span className="text-gray-900">{student.grade}</span>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-gray-200">
        <button
          onClick={() => router.push("/students")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          ត្រឡប់ទៅបញ្ជីឈ្មោះ
        </button>
      </div>
    </div>
  );
}