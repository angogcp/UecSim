'use client';

import Link from 'next/link';
import { ArrowLeft, TrendingUp, BookOpen, Award, Clock, Target, BarChart3 } from 'lucide-react';

// Mock user progress data
const userProgress = {
  totalTests: 15,
  averageScore: 87.3,
  studyTime: 24.5, // hours
  completionRate: 93,
  recentTests: [
    { id: '1', title: '数学基础测试', score: 95, maxScore: 100, date: '2024-01-15', subject: 'mathematics' },
    { id: '2', title: '科学实验原理', score: 78, maxScore: 100, date: '2024-01-14', subject: 'science' },
    { id: '3', title: '数学应用题', score: 92, maxScore: 100, date: '2024-01-13', subject: 'mathematics' },
    { id: '4', title: '生物基础知识', score: 85, maxScore: 100, date: '2024-01-12', subject: 'science' },
    { id: '5', title: '代数运算', score: 88, maxScore: 100, date: '2024-01-11', subject: 'mathematics' },
  ],
  subjectProgress: {
    mathematics: { completed: 8, total: 12, avgScore: 89.2 },
    science: { completed: 7, total: 10, avgScore: 85.1 }
  },
  weeklyData: [
    { week: '第1周', tests: 3, avgScore: 85 },
    { week: '第2周', tests: 4, avgScore: 88 },
    { week: '第3周', tests: 5, avgScore: 89 },
    { week: '第4周', tests: 3, avgScore: 92 }
  ]
};

export default function ProgressPage() {
  const getScoreColor = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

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
            <TrendingUp className="h-6 w-6 text-purple-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">学习进度</h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900">{userProgress.totalTests}</div>
                <div className="text-sm text-gray-600">完成测试</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <Award className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900">{Math.round(userProgress.averageScore)}</div>
                <div className="text-sm text-gray-600">平均分数</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-purple-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {userProgress.studyTime}
                </div>
                <div className="text-sm text-gray-600">学习时长(小时)</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <Target className="h-8 w-8 text-orange-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900">{userProgress.completionRate}%</div>
                <div className="text-sm text-gray-600">完成率</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Test Results */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b">
                <h2 className="text-lg font-semibold text-gray-900">最近测试结果</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {userProgress.recentTests.map((test) => (
                    <div key={test.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{test.title}</h3>
                        <div className="flex items-center mt-1 text-sm text-gray-500">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mr-2 ${
                            test.subject === 'mathematics' 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {test.subject === 'mathematics' ? '数学' : '科学'}
                          </span>
                          <span>{test.date}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${getScoreColor(test.score, test.maxScore)}`}>
                          {test.score}/{test.maxScore}
                        </div>
                        <div className="text-sm text-gray-500">
                          {Math.round((test.score / test.maxScore) * 100)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Subject Progress */}
          <div>
            <div className="bg-white rounded-lg shadow-sm border mb-6">
              <div className="p-6 border-b">
                <h2 className="text-lg font-semibold text-gray-900">科目进度</h2>
              </div>
              <div className="p-6">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">数学</span>
                      <span className="text-sm text-gray-500">
                        {userProgress.subjectProgress.mathematics.completed}/{userProgress.subjectProgress.mathematics.total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ 
                          width: `${(userProgress.subjectProgress.mathematics.completed / userProgress.subjectProgress.mathematics.total) * 100}%` 
                        }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      平均分: {userProgress.subjectProgress.mathematics.avgScore}
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">科学</span>
                      <span className="text-sm text-gray-500">
                        {userProgress.subjectProgress.science.completed}/{userProgress.subjectProgress.science.total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ 
                          width: `${(userProgress.subjectProgress.science.completed / userProgress.subjectProgress.science.total) * 100}%` 
                        }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      平均分: {userProgress.subjectProgress.science.avgScore}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Performance */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b">
                <h2 className="text-lg font-semibold text-gray-900">周表现趋势</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {userProgress.weeklyData.map((week, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{week.week}</span>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-3">{week.tests}次测试</span>
                        <span className={`font-medium ${getScoreColor(week.avgScore, 100)}`}>
                          {week.avgScore}分
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/tests"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <BookOpen className="h-5 w-5 mr-2" />
            继续练习
          </Link>
          <Link
            href="/virtual"
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
          >
            <BarChart3 className="h-5 w-5 mr-2" />
            生成练习
          </Link>
        </div>
      </div>
    </div>
  );
}