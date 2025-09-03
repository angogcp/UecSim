'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Brain, Settings, Play } from 'lucide-react';
import { generateVirtualTest } from '@/lib/test-data';
import { Test } from '@/types/test';

export default function VirtualTestPage() {
  const [selectedSubject, setSelectedSubject] = useState<'mathematics' | 'science'>('mathematics');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'medium' | 'hard' | 'mixed'>('mixed');
  const [questionCount, setQuestionCount] = useState(20);
  const [generatedTest, setGeneratedTest] = useState<Test | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateTest = () => {
    setIsGenerating(true);
    
    // Simulate generation delay
    setTimeout(() => {
      const test = generateVirtualTest(selectedSubject, selectedDifficulty, questionCount);
      setGeneratedTest(test);
      
      // Store the virtual test in sessionStorage so it can be retrieved by the test page
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(`virtual_test_${test.id}`, JSON.stringify(test));
      }
      
      setIsGenerating(false);
    }, 1500);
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
            <Brain className="h-6 w-6 text-green-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">AI 虚拟测试</h1>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!generatedTest ? (
          <div className="bg-white rounded-lg shadow-sm border p-8">
            <div className="text-center mb-8">
              <Brain className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">创建虚拟测试</h2>
              <p className="text-gray-600">
                基于历年真题数据，AI 将为你生成个性化的练习测试
              </p>
            </div>

            <div className="space-y-6">
              {/* Subject Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  选择科目
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setSelectedSubject('mathematics')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedSubject === 'mathematics'
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-lg font-semibold">数学</div>
                    <div className="text-sm text-gray-600">Mathematics</div>
                  </button>
                  <button
                    onClick={() => setSelectedSubject('science')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedSubject === 'science'
                        ? 'border-green-600 bg-green-50 text-green-900'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-lg font-semibold">科学</div>
                    <div className="text-sm text-gray-600">Science</div>
                  </button>
                </div>
              </div>

              {/* Difficulty Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  难度等级
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { value: 'easy', label: '简单', color: 'green' },
                    { value: 'medium', label: '中等', color: 'yellow' },
                    { value: 'hard', label: '困难', color: 'red' },
                    { value: 'mixed', label: '混合', color: 'purple' }
                  ].map((difficulty) => (
                    <button
                      key={difficulty.value}
                      onClick={() => setSelectedDifficulty(difficulty.value as 'easy' | 'medium' | 'hard' | 'mixed')}
                      className={`p-3 rounded-lg border-2 transition-colors ${
                        selectedDifficulty === difficulty.value
                          ? `border-${difficulty.color}-600 bg-${difficulty.color}-50 text-${difficulty.color}-900`
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium">{difficulty.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Question Count */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  题目数量: {questionCount}
                </label>
                <input
                  type="range"
                  min="5"
                  max="50"
                  step="5"
                  value={questionCount}
                  onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>5 题</span>
                  <span>50 题</span>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerateTest}
                disabled={isGenerating}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    正在生成测试...
                  </>
                ) : (
                  <>
                    <Settings className="h-5 w-5 mr-2" />
                    生成虚拟测试
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border p-8">
            <div className="text-center mb-8">
              <div className="bg-green-100 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Brain className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">测试已生成！</h2>
              <p className="text-gray-600">你的个性化虚拟测试已经准备就绪</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{generatedTest.title}</h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">科目:</span>
                  <span className="ml-2 font-medium">
                    {generatedTest.subject === 'mathematics' ? '数学' : '科学'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">题目数量:</span>
                  <span className="ml-2 font-medium">{generatedTest.questions.length} 题</span>
                </div>
                <div>
                  <span className="text-gray-600">预计时间:</span>
                  <span className="ml-2 font-medium">{generatedTest.timeLimit} 分钟</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <Link
                href={`/test/${generatedTest.id}`}
                className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <Play className="h-5 w-5 mr-2" />
                开始测试
              </Link>
              <button
                onClick={() => setGeneratedTest(null)}
                className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                重新生成
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}