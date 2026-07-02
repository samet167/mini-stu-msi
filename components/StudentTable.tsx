import Link from "next/link";
import { Student } from "@/data/students";

interface StudentTableProps {
  students: Student[];
}

export default function StudentTable({ students }: StudentTableProps) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-505 uppercase tracking-wider">ឈ្មោះ</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-505 uppercase tracking-wider">អ៊ីមែល</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-505 uppercase tracking-wider">ជំនាញ</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-505 uppercase tracking-wider">ឆ្នាំសិក្សា</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-505 uppercase tracking-wider">សកម្មភាព</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {students.map((student) => (
            <tr key={student.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.email}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.major}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.grade}</td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <Link href={`/students/${student.id}`} className="text-blue-600 hover:text-blue-900">
                  មើលលម្អិត
                </Link>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-10 text-center text-sm text-gray-500">
                មិនមានទិន្នន័យសិស្សឡើយ។
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}