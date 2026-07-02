"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface StudentFormProps {
  onSubmit: (data: { name: string; email: string; major: string; grade: string }) => void;
}

export default function StudentForm({ onSubmit }: StudentFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    major: "",
    grade: "ឆ្នាំទី ១",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.major) {
      alert("សូមបំពេញព័ត៌មានឱ្យបានគ្រប់គ្រាន់!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow max-w-lg">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">ឈ្មោះសិស្ស</label>
        <input
          type="text"
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="ឧ. សុខ ចាន់ដារ៉ា"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">អ៊ីមែល</label>
        <input
          type="email"
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="ឧ. dara@example.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">ជំនាញឯកទេស</label>
        <input
          type="text"
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          value={formData.major}
          onChange={(e) => setFormData({ ...formData, major: e.target.value })}
          placeholder="ឧ. វិទ្យាសាស្ត្រកុំព្យូទ័រ"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">ឆ្នាំសិក្សា</label>
        <select
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          value={formData.grade}
          onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
        >
          <option value="ឆ្នាំទី ១">ឆ្នាំទី ១</option>
          <option value="ឆ្នាំទី ២">ឆ្នាំទី ២</option>
          <option value="ឆ្នាំទី ៣">ឆ្នាំទី ៣</option>
          <option value="ឆ្នាំទី ៤">ឆ្នាំទី ៤</option>
        </select>
      </div>

      <div className="flex gap-2 pt-2">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          រក្សាទុក
        </button>
        <button
          type="button"
          onClick={() => router.push("/students")}
          className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200 transition"
        >
          បោះបង់
        </button>
      </div>
    </form>
  );
}