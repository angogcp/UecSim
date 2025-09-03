import { Question, Test } from '@/types/test';

// Sample data extracted from the UEC documents
export const mathematicsQuestions: Question[] = [
  // 2011 Questions (10 unique questions)
  {
    id: "math_2011_1",
    subject: "mathematics",
    chapter: "第1章",
    section: "[1.2]完整数的四则运算",
    type: "multiple-choice",
    question: "计算 [81 ÷ 9 + (210 - 49 ÷ 7)] + 20",
    options: ["52", "112", "183", "212", "232"],
    correctAnswer: "232",
    year: 2011,
    difficulty: "medium",
    points: 1,
    topic: "完整数的四则运算",
    explanation: "按照运算顺序：先算括号内，再算乘除，最后算加减。"
  },
  {
    id: "math_2011_2",
    subject: "mathematics",
    chapter: "第1章",
    section: "[1.3]分数的运算",
    type: "multiple-choice",
    question: "计算 3/4 + 2/3 - 1/6 的值",
    options: ["5/6", "4/3", "7/6", "3/2", "5/4"],
    correctAnswer: "5/4",
    year: 2011,
    difficulty: "medium",
    points: 1,
    topic: "分数的运算",
    explanation: "通分后计算：9/12 + 8/12 - 2/12 = 15/12 = 5/4"
  },
  {
    id: "math_2011_3",
    subject: "mathematics",
    chapter: "第1章",
    section: "[1.4]应用问题",
    type: "multiple-choice",
    question: "一个长方形的长是8米，宽是6米。如果长增加25%，宽减少20%，新长方形的面积是多少？",
    options: ["44平方米", "48平方米", "50平方米", "52平方米", "56平方米"],
    correctAnswer: "48平方米",
    year: 2011,
    difficulty: "medium",
    points: 2,
    topic: "应用问题",
    explanation: "新长 = 8 × 1.25 = 10米，新宽 = 6 × 0.8 = 4.8米，面积 = 10 × 4.8 = 48平方米"
  },
  {
    id: "math_2011_4",
    subject: "mathematics",
    chapter: "第2章",
    section: "[2.1]因数与倍数",
    type: "multiple-choice",
    question: "48和72的最大公约数是多少？",
    options: ["8", "12", "16", "24", "36"],
    correctAnswer: "24",
    year: 2011,
    difficulty: "easy",
    points: 1,
    topic: "因数与倍数",
    explanation: "48 = 2^4 × 3，72 = 2^3 × 3^2，最大公约数 = 2^3 × 3 = 24"
  },
  {
    id: "math_2011_5",
    subject: "mathematics",
    chapter: "第2章",
    section: "[2.2]百分比",
    type: "multiple-choice",
    question: "某商品原价200元，先涨价20%，后降价15%。最终价格是多少？",
    options: ["200元", "204元", "208元", "210元", "220元"],
    correctAnswer: "204元",
    year: 2011,
    difficulty: "medium",
    points: 2,
    topic: "百分比",
    explanation: "涨价后：200 × 1.2 = 240元，降价后：240 × 0.85 = 204元"
  },
  {
    id: "math_2011_6",
    subject: "mathematics",
    chapter: "第3章",
    section: "[3.1]代数表达式",
    type: "multiple-choice",
    question: "化简 3x + 2y - x + 4y 的结果是？",
    options: ["2x + 6y", "4x + 6y", "2x + 2y", "x + 6y", "3x + 6y"],
    correctAnswer: "2x + 6y",
    year: 2011,
    difficulty: "easy",
    points: 1,
    topic: "代数表达式",
    explanation: "合并同类项：(3x - x) + (2y + 4y) = 2x + 6y"
  },
  {
    id: "math_2011_7",
    subject: "mathematics",
    chapter: "第3章",
    section: "[3.2]一元一次方程",
    type: "multiple-choice",
    question: "解方程 2x + 5 = 3x - 7，x的值是？",
    options: ["10", "12", "14", "15", "16"],
    correctAnswer: "12",
    year: 2011,
    difficulty: "medium",
    points: 2,
    topic: "一元一次方程",
    explanation: "移项得：2x - 3x = -7 - 5，-x = -12，所以 x = 12"
  },
  {
    id: "math_2011_8",
    subject: "mathematics",
    chapter: "第4章",
    section: "[4.1]几何基础",
    type: "multiple-choice",
    question: "一个等腰三角形的底角是40°，那么顶角是多少度？",
    options: ["80°", "100°", "120°", "140°", "160°"],
    correctAnswer: "100°",
    year: 2011,
    difficulty: "easy",
    points: 1,
    topic: "几何基础",
    explanation: "等腰三角形两底角相等，顶角 = 180° - 40° - 40° = 100°"
  },
  {
    id: "math_2011_9",
    subject: "mathematics",
    chapter: "第4章",
    section: "[4.2]面积与周长",
    type: "multiple-choice",
    question: "一个圆的半径是7厘米，其面积约是多少平方厘米？(π ≈ 3.14)",
    options: ["154", "144", "164", "174", "184"],
    correctAnswer: "154",
    year: 2011,
    difficulty: "medium",
    points: 2,
    topic: "面积与周长",
    explanation: "圆的面积 = πr² = 3.14 × 7² = 3.14 × 49 = 153.86 ≈ 154平方厘米"
  },
  {
    id: "math_2011_10",
    subject: "mathematics",
    chapter: "第5章",
    section: "[5.1]统计与概率",
    type: "multiple-choice",
    question: "一个袋子里有3个红球，5个蓝球，2个绿球。随机抽取一个球是红球的概率是多少？",
    options: ["1/10", "3/10", "1/3", "1/2", "2/5"],
    correctAnswer: "3/10",
    year: 2011,
    difficulty: "easy",
    points: 1,
    topic: "统计与概率",
    explanation: "总球数 = 3 + 5 + 2 = 10，红球概率 = 3/10"
  },
  // 2013 Questions (10 unique questions)
  {
    id: "math_2013_1",
    subject: "mathematics",
    chapter: "第1章",
    section: "[1.2]完整数的四则运算",
    type: "multiple-choice",
    question: "154 - 56 ÷ 7 + 7 × 2 = ?",
    options: ["14", "24", "28", "132", "160"],
    correctAnswer: "160",
    year: 2013,
    difficulty: "easy",
    points: 1,
    topic: "完整数的四则运算"
  },
  {
    id: "math_2013_2",
    subject: "mathematics",
    chapter: "第1章",
    section: "[1.3]分数的运算",
    type: "multiple-choice",
    question: "计算 2 1/3 × 3 3/4 ÷ 1 1/2 的值",
    options: ["5 5/9", "5 8/9", "6 1/9", "6 2/9", "6 5/9"],
    correctAnswer: "5 8/9",
    year: 2013,
    difficulty: "hard",
    points: 2,
    topic: "分数的运算",
    explanation: "先化为假分数：7/3 × 15/4 ÷ 3/2 = 7/3 × 15/4 × 2/3 = 70/12 = 35/6 = 5 5/6"
  },
  {
    id: "math_2013_3",
    subject: "mathematics",
    chapter: "第1章",
    section: "[1.4]应用问题",
    type: "multiple-choice",
    question: "一辆火车以每小时85公里的时速行驶，可在4个小时后抵达目的地。若火车要提前40分钟抵达同样的目的地，则行驶速度须是多少？",
    options: ["95 km/h", "100 km/h", "102 km/h", "105 km/h", "110 km/h"],
    correctAnswer: "102 km/h",
    year: 2013,
    difficulty: "hard",
    points: 2,
    topic: "应用问题"
  },
  {
    id: "math_2013_4",
    subject: "mathematics",
    chapter: "第2章",
    section: "[2.1]因数与倍数",
    type: "multiple-choice",
    question: "60、84、96的最小公倍数是多少？",
    options: ["840", "1260", "1680", "2520", "5040"],
    correctAnswer: "840",
    year: 2013,
    difficulty: "medium",
    points: 2,
    topic: "因数与倍数",
    explanation: "分解质因数后取最高次幂：2^5 × 3 × 5 × 7 = 840"
  },
  {
    id: "math_2013_5",
    subject: "mathematics",
    chapter: "第2章",
    section: "[2.2]百分比",
    type: "multiple-choice",
    question: "某班有40名学生，其中60%是男生。如果转来2名女生，那么男生占全班的百分比是多少？",
    options: ["55%", "57.1%", "58%", "60%", "62.5%"],
    correctAnswer: "57.1%",
    year: 2013,
    difficulty: "medium",
    points: 2,
    topic: "百分比",
    explanation: "男生24人，转来2名女生后总人数42人，男生比例 = 24/42 = 4/7 ≈ 57.1%"
  },
  {
    id: "math_2013_6",
    subject: "mathematics",
    chapter: "第3章",
    section: "[3.1]代数表达式",
    type: "multiple-choice",
    question: "如果 a = -2，b = 3，那么 a²b - ab² 的值是？",
    options: ["-30", "-18", "-6", "6", "30"],
    correctAnswer: "30",
    year: 2013,
    difficulty: "medium",
    points: 2,
    topic: "代数表达式",
    explanation: "a²b - ab² = (-2)² × 3 - (-2) × 3² = 4 × 3 - (-2) × 9 = 12 + 18 = 30"
  },
  {
    id: "math_2013_7",
    subject: "mathematics",
    chapter: "第3章",
    section: "[3.2]一元一次方程",
    type: "multiple-choice",
    question: "解方程 3(x-2) = 2(x+1) + 5，x的值是？",
    options: ["11", "13", "15", "17", "19"],
    correctAnswer: "13",
    year: 2013,
    difficulty: "medium",
    points: 2,
    topic: "一元一次方程",
    explanation: "展开：3x - 6 = 2x + 2 + 5，3x - 2x = 7 + 6，x = 13"
  },
  {
    id: "math_2013_8",
    subject: "mathematics",
    chapter: "第4章",
    section: "[4.1]几何基础",
    type: "multiple-choice",
    question: "在一个直角三角形中，一个锐角是30°，另一个锐角是多少度？",
    options: ["30°", "45°", "60°", "90°", "120°"],
    correctAnswer: "60°",
    year: 2013,
    difficulty: "easy",
    points: 1,
    topic: "几何基础",
    explanation: "直角三角形三角之和180°，已知直角90°和锐角30°，另一锐角 = 180° - 90° - 30° = 60°"
  },
  {
    id: "math_2013_9",
    subject: "mathematics",
    chapter: "第4章",
    section: "[4.2]面积与周长",
    type: "multiple-choice",
    question: "一个正方形的对角线长度是10√2厘米，它的面积是多少平方厘米？",
    options: ["50", "100", "150", "200", "400"],
    correctAnswer: "100",
    year: 2013,
    difficulty: "hard",
    points: 3,
    topic: "面积与周长",
    explanation: "正方形边长 = 对角线÷√2 = 10√2÷√2 = 10厘米，面积 = 10² = 100平方厘米"
  },
  {
    id: "math_2013_10",
    subject: "mathematics",
    chapter: "第5章",
    section: "[5.1]统计与概率",
    type: "multiple-choice",
    question: "掷两个骰子，点数之和为7的概率是多少？",
    options: ["1/12", "1/9", "1/6", "1/4", "1/3"],
    correctAnswer: "1/6",
    year: 2013,
    difficulty: "medium",
    points: 2,
    topic: "统计与概率",
    explanation: "点数和为7的组合有6种：(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)，总共36种可能，概率 = 6/36 = 1/6"
  },
  // 2014 Questions
  {
    id: "math_2014_2",
    subject: "mathematics",
    chapter: "第2章",
    section: "[2.3]质数与合数",
    type: "multiple-choice",
    question: "在41, 43, 49, 51, 53, 57, 77, 87这8个数中，有哪些是质数？",
    options: ["41, 49, 57", "43, 51, 87", "41, 51, 53", "41, 43, 53", "57, 77, 87"],
    correctAnswer: "41, 43, 53",
    year: 2014,
    difficulty: "medium",
    points: 1,
    topic: "质数与合数"
  },
  // 2020 Questions
  {
    id: "math_2020_2",
    subject: "mathematics",
    chapter: "第2章",
    section: "[2.3]质数与合数",
    type: "multiple-choice",
    question: "下列为由小到大排列的六个质数：13, 17, m, 23, n, 31。试求 (m - n)² 的值。",
    options: ["25", "36", "49", "100"],
    correctAnswer: "36",
    year: 2020,
    difficulty: "hard",
    points: 2,
    topic: "质数与合数"
  }
];

export const scienceQuestions: Question[] = [
  {
    id: "sci_2017_1",
    subject: "science",
    chapter: "第1章",
    section: "[1.5]科学探究的过程",
    type: "multiple-choice",
    question: "科学探究是我们进行科学研究时常用的方法。以下哪项是科学探究过程的第一个步骤？",
    options: ["设计探究方法", "设定探究问题", "进行探究活动", "选择适当仪器"],
    correctAnswer: "设定探究问题",
    year: 2017,
    difficulty: "easy",
    points: 1,
    topic: "科学探究的过程"
  },
  {
    id: "sci_2020_1",
    subject: "science",
    chapter: "第1章",
    section: "[1.5]科学探究的过程",
    type: "multiple-choice",
    question: "小威为了探究某个问题提出了一个假说并设计了一个实验，但其实验结果与假说不符合。小威该如何处理最为合适？",
    options: [
      "修改假说，重复实验",
      "修改实验过程，使与假说相符",
      "修改实验数据，使与假说相符",
      "重复实验，依实验结果再下结论"
    ],
    correctAnswer: "重复实验，依实验结果再下结论",
    year: 2020,
    difficulty: "medium",
    points: 1,
    topic: "科学探究的过程"
  },
  {
    id: "sci_2018_1",
    subject: "science",
    chapter: "第2章",
    section: "[2.5]实验室的规范操作与意外事故处置",
    type: "multiple-choice",
    question: "若实验室发生了意外事故，如皮肤烫伤，该如何立即处理？",
    options: ["用冷水冲洗受伤处", "用温水冲洗受伤处", "用湿布按着受伤处", "用消毒液清洗受伤处"],
    correctAnswer: "用冷水冲洗受伤处",
    year: 2018,
    difficulty: "easy",
    points: 1,
    topic: "实验室安全"
  }
];

export const historicalTests: Test[] = [
  {
    id: "math_2011",
    title: "2011年 UEC 数学试题",
    subject: "mathematics",
    year: 2011,
    questions: mathematicsQuestions.filter(q => q.year === 2011),
    timeLimit: 120,
    isVirtual: false,
    createdAt: new Date('2011-01-01')
  },
  {
    id: "math_2013",
    title: "2013年 UEC 数学试题",
    subject: "mathematics",
    year: 2013,
    questions: mathematicsQuestions.filter(q => q.year === 2013),
    timeLimit: 120,
    isVirtual: false,
    createdAt: new Date('2013-01-01')
  },
  {
    id: "math_2014",
    title: "2014年 UEC 数学试题",
    subject: "mathematics",
    year: 2014,
    questions: mathematicsQuestions.filter(q => q.year === 2014),
    timeLimit: 120,
    isVirtual: false,
    createdAt: new Date('2014-01-01')
  },
  {
    id: "math_2020",
    title: "2020年 UEC 数学试题",
    subject: "mathematics",
    year: 2020,
    questions: mathematicsQuestions.filter(q => q.year === 2020),
    timeLimit: 120,
    isVirtual: false,
    createdAt: new Date('2020-01-01')
  },
  {
    id: "sci_2017",
    title: "2017年 UEC 科学试题",
    subject: "science",
    year: 2017,
    questions: scienceQuestions.filter(q => q.year === 2017),
    timeLimit: 150,
    isVirtual: false,
    createdAt: new Date('2017-01-01')
  },
  {
    id: "sci_2018",
    title: "2018年 UEC 科学试题",
    subject: "science",
    year: 2018,
    questions: scienceQuestions.filter(q => q.year === 2018),
    timeLimit: 150,
    isVirtual: false,
    createdAt: new Date('2018-01-01')
  },
  {
    id: "sci_2020",
    title: "2020年 UEC 科学试题",
    subject: "science",
    year: 2020,
    questions: scienceQuestions.filter(q => q.year === 2020),
    timeLimit: 150,
    isVirtual: false,
    createdAt: new Date('2020-01-01')
  }
];

// Function to generate virtual tests based on historical data
export function generateVirtualTest(
  subject: 'mathematics' | 'science',
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed',
  questionCount: number = 20
): Test {
  const sourceQuestions = subject === 'mathematics' ? mathematicsQuestions : scienceQuestions;
  
  let filteredQuestions = sourceQuestions;
  if (difficulty !== 'mixed') {
    filteredQuestions = sourceQuestions.filter(q => q.difficulty === difficulty);
  }
  
  // Randomly select questions
  const selectedQuestions = filteredQuestions
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(questionCount, filteredQuestions.length))
    .map((q, index) => ({
      ...q,
      id: `virtual_${subject}_${Date.now()}_${index}`
    }));

  return {
    id: `virtual_${subject}_${Date.now()}`,
    title: `虚拟 UEC ${subject === 'mathematics' ? '数学' : '科学'} 测试 - ${difficulty === 'mixed' ? '混合难度' : difficulty}`,
    subject,
    questions: selectedQuestions,
    timeLimit: subject === 'mathematics' ? 120 : 150,
    isVirtual: true,
    createdAt: new Date()
  };
}