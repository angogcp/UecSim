'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, FileText, Calendar } from 'lucide-react';
import { historicalTests } from '@/lib/test-data';
import { Test } from '@/types/test';

function TestsContent() {
  const searchParams = useSearchParams();
  const subjectParam = searchParams.get('subject') as 'mathematics' | 'science' | null;
  const [selectedSubject, setSelectedSubject] = useState<'all' | 'mathematics' | 'science'>(
    subjectParam || 'all'
  );
  
  useEffect(() => {
    if (subjectParam && (subjectParam === 'mathematics' || subjectParam === 'science')) {
      setSelectedSubject(subjectParam);
    }
  }, [subjectParam]);
  
  const filteredTests = historicalTests.filter(test => 
    selectedSubject === 'all' || test.subject === selectedSubject
  );

  const mathTests = historicalTests.filter(test => test.subject === 'mathematics');
  const scienceTests = historicalTests.filter(test => test.subject === 'science');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-6">
            <Link href="/" className="flex items-center mr-6 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" />
              返回首页
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">历年试题</h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Subject Filter */}
        <div className="mb-8">
          <div className="flex space-x-4">
            <button
              onClick={() => setSelectedSubject('all')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                selectedSubject === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              全部科目
            </button>
            <button
              onClick={() => setSelectedSubject('mathematics')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                selectedSubject === 'mathematics'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              数学 ({mathTests.length})
            </button>
            <button
              onClick={() => setSelectedSubject('science')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                selectedSubject === 'science'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              科学 ({scienceTests.length})
            </button>
          </div>
        </div>

        {/* Test Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTests.map((test) => (
            <TestCard key={test.id} test={test} />
          ))}
        </div>

        {filteredTests.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">暂无试题</h3>
            <p className="text-gray-600">该科目暂时没有可用的试题</p>
          </div>
        )}
      </div>
    </div>
  );
}

function TestCard({ test }: { test: Test }) {
  const subjectName = test.subject === 'mathematics' ? '数学' : '科学';
  const subjectColor = test.subject === 'mathematics' ? 'blue' : 'green';
  
  return (
    <div className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              subjectColor === 'blue' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
            }`}>
              {subjectName}
            </span>
            {test.year && (
              <div className="flex items-center mt-2 text-sm text-gray-500">
                <Calendar className="h-4 w-4 mr-1" />
                {test.year}年
              </div>
            )}
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {test.title}
        </h3>
        
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <Clock className="h-4 w-4 mr-1" />
          {test.timeLimit} 分钟
          <span className="ml-4">
            {test.questions.length} 题
          </span>
        </div>
        
        <Link
          href={`/test/${test.id}`}
          className={`block w-full text-center py-2 px-4 rounded-lg font-medium transition-colors ${
            subjectColor === 'blue'
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-green-600 text-white hover:bg-green-700'
          }`}
        >
          开始测试
        </Link>
      </div>
    </div>
  );
}

export default function TestsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    }>
      <TestsContent />
    </Suspense>
  );
}