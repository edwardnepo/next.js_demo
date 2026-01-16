// app/page.tsx
import ClientSideDemo from './ClientSideDemo';

interface User {
  id: number;
  name: string;
}

export default async function Home() {
  // שליפה מהירה בשרת (Next.js)
  const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=3', {
    cache: 'no-store'
  });
  const users: User[] = await res.json();

  return (
    <main className="min-h-screen p-10 bg-gray-100">
      <h1 className="text-4xl font-bold text-center mb-10 text-slate-800">
        הקרב: <span className="text-blue-600">Next.js</span> vs <span className="text-red-600">React</span>
      </h1>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">

        {/* צד ימין: Next.js (SSR) */}
        <div className="p-6 bg-blue-50 border-2 border-blue-200 rounded-xl">
          <h2 className="text-xl font-bold text-blue-600 mb-4">
            ✅ Next.js (SSR)
          </h2>
          {/* המידע כבר כאן! אין שום טעינה */}
          <div className="space-y-3">
            {users.map((user) => (
              <div key={user.id} className="p-3 bg-white rounded shadow-sm border border-blue-100">
                <span className="font-bold text-blue-800">{user.name}</span>
                <span className="text-xs text-gray-500 block">נשלף בשרת - מוכן מיד</span>
              </div>
            ))}
          </div>
        </div>

        {/* צד שמאל: React (CSR) */}
        <ClientSideDemo />

      </div>

      <p className="text-center mt-10 text-gray-500">
        תרעננו את הדף (Refresh) כדי לראות את ההבדל במהירות
      </p>
    </main>
  );
}