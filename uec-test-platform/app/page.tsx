import Link from "next/link";
import { BookOpen, Brain, TrendingUp, Target } from "lucide-react";

// UEC Test Platform Homepage
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">UEC 测试平台</h1>
            </div>
            <nav className="flex space-x-8">
              <Link href="/tests" className="text-gray-700 hover:text-blue-600 font-medium">
                历年试题
              </Link>
              <Link href="/virtual" className="text-gray-700 hover:text-blue-600 font-medium">
                虚拟测试
              </Link>
              <Link href="/progress" className="text-gray-700 hover:text-blue-600 font-medium">
                学习进度
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            马来西亚 UEC 考试练习平台
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            基于2011-2020年真实试题，提供智能化练习、个性化反馈，帮助学生有效备考统考
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/tests" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              开始练习
            </Link>
            <Link 
              href="/virtual" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-colors"
            >
              AI 生成测试
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <BookOpen className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">历年真题</h3>
            <p className="text-gray-600">
              2011-2020年完整UEC数学和科学试题，按年份和章节分类
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Brain className="h-12 w-12 text-green-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AI 智能出题</h3>
            <p className="text-gray-600">
              基于历史数据生成新的练习题，提供无限练习机会
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <TrendingUp className="h-12 w-12 text-purple-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">学习分析</h3>
            <p className="text-gray-600">
              详细的成绩分析和薄弱环节识别，制定个性化学习计划
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Target className="h-12 w-12 text-red-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">针对性训练</h3>
            <p className="text-gray-600">
              根据薄弱环节推荐重点练习内容，高效提升成绩
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">2000+</div>
              <div className="text-gray-600">练习题目</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">10年</div>
              <div className="text-gray-600">历年试题覆盖</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">2科</div>
              <div className="text-gray-600">主要科目</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            准备好开始你的UEC备考之旅了吗？
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            选择适合你的练习方式，开始高效备考
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/tests?subject=mathematics" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              数学练习
            </Link>
            <Link 
              href="/tests?subject=science" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              科学练习
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 UEC 测试平台. 专为马来西亚统考学生设计.</p>
        </div>
      </footer>
    </div>
  );
}
