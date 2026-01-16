// app/ClientSideDemo.tsx
'use client'; // חובה כדי שזה ירוץ בצד הלקוח כמו React רגיל

import { useState, useEffect } from 'react';

export default function ClientSideDemo() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // דימוי של טעינה איטית (3 שניות)
        setTimeout(() => {
            setLoading(false);
        }, 3000);
    }, []);

    return (
        <div className="p-6 bg-red-50 border-2 border-red-200 rounded-xl h-full">
            <h2 className="text-xl font-bold text-red-600 mb-4">
                ❌ React (CSR)
            </h2>

            {loading ? (
                <div className="flex flex-col items-center justify-center space-y-4">
                    {/* ספינר טעינה */}
                    <div className="w-10 h-10 border-4 border-red-300 border-t-red-600 rounded-full animate-spin"></div>
                    <p className="text-red-500 font-mono text-sm">Loading JavaScript...</p>
                </div>
            ) : (
                <div className="space-y-2 animate-pulse">
                    <p className="text-gray-700">✅ המידע הגיע סוף סוף!</p>
                    <div className="h-4 bg-red-200 rounded w-3/4"></div>
                    <div className="h-4 bg-red-200 rounded w-1/2"></div>
                </div>
            )}
        </div>
    );
}