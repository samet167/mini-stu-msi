"use client";

import { useRouter } from "next/navigation";
import StudentForm from "@/components/StudentForm";
import { addStudent } from "@/data/students";

export default function CreateStudentPage() {
  const router = useRouter();

  const handleCreate = (data: { name: string; email: string; major: string; grade: string }) => {
    addStudent(data);
    router.push("/students"); // ត្រឡប់ទៅទំព័របញ្ជីសិស្សវិញក្រោយរក្សាទុកជោគជ័យ
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">បន្ថែមសិស្សថ្មី</h2>
      <StudentForm onSubmit={handleCreate} />
    </div>
  );
}