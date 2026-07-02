import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center py-12 bg-white rounded-lg shadow-sm p-8">
      <h2 className="text-3xl font-bold mb-4 text-blue-600">សូមស្វាគមន៍មកកាន់ប្រព័ន្ធគ្រប់គ្រងសិស្ស</h2>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        នេះជាកម្មវិធីគំរូសម្រាប់គ្រប់គ្រង និងមើលព័ត៌មានលម្អិតរបស់សិស្សានុសិស្សនៅក្នុងសាលា។
      </p>
      <Link href="/students" className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition">
        ចូលទៅកាន់បញ្ជីសិស្ស
      </Link>
    </div>
  );
}