import { Question, TestAttempt, TestFeedback, UserProgress } from '@/types/test';

export class TestAnalytics {
  static calculateScore(questions: Question[], answers: Record<string, string | string[]>): number {
    let correctAnswers = 0;
    let totalPoints = 0;

    questions.forEach(question => {
      totalPoints += question.points;
      const userAnswer = answers[question.id];
      
      if (userAnswer && question.correctAnswer) {
        if (Array.isArray(question.correctAnswer)) {
          // For multiple correct answers
          if (Array.isArray(userAnswer) && 
              userAnswer.length === question.correctAnswer.length &&
              userAnswer.every(ans => question.correctAnswer!.includes(ans))) {
            correctAnswers += question.points;
          }
        } else {
          // Single correct answer
          if (userAnswer === question.correctAnswer) {
            correctAnswers += question.points;
          }
        }
      }
    });

    return totalPoints > 0 ? (correctAnswers / totalPoints) * 100 : 0;
  }

  static generateFeedback(
    questions: Question[], 
    answers: Record<string, string | string[]>,
    score: number
  ): TestFeedback {
    const chapterPerformance: Record<string, {
      score: number;
      totalQuestions: number;
      correctAnswers: number;
      strength: 'weak' | 'average' | 'strong';
    }> = {};

    // Group questions by chapter
    questions.forEach(question => {
      if (!chapterPerformance[question.chapter]) {
        chapterPerformance[question.chapter] = {
          score: 0,
          totalQuestions: 0,
          correctAnswers: 0,
          strength: 'weak'
        };
      }
      
      chapterPerformance[question.chapter].totalQuestions++;
      
      const userAnswer = answers[question.id];
      const isCorrect = userAnswer === question.correctAnswer;
      
      if (isCorrect) {
        chapterPerformance[question.chapter].correctAnswers++;
        chapterPerformance[question.chapter].score += question.points;
      }
    });

    // Calculate chapter strengths
    Object.keys(chapterPerformance).forEach(chapter => {
      const perf = chapterPerformance[chapter];
      const chapterScore = (perf.correctAnswers / perf.totalQuestions) * 100;
      
      if (chapterScore >= 80) {
        perf.strength = 'strong';
      } else if (chapterScore >= 60) {
        perf.strength = 'average';
      } else {
        perf.strength = 'weak';
      }
    });

    const weakAreas = Object.keys(chapterPerformance).filter(
      chapter => chapterPerformance[chapter].strength === 'weak'
    );

    const strongAreas = Object.keys(chapterPerformance).filter(
      chapter => chapterPerformance[chapter].strength === 'strong'
    );

    const recommendations = this.generateRecommendations(score, weakAreas);

    return {
      overallScore: score,
      subjectPerformance: chapterPerformance,
      recommendations,
      weakAreas,
      strongAreas
    };
  }

  private static generateRecommendations(
    score: number, 
    weakAreas: string[]
  ): string[] {
    const recommendations: string[] = [];

    if (score < 50) {
      recommendations.push("建议从基础概念开始复习，重点掌握基本知识点。");
      recommendations.push("每天安排1-2小时进行练习，循序渐进提高水平。");
    } else if (score < 70) {
      recommendations.push("基础知识掌握较好，建议加强中等难度题目的练习。");
      recommendations.push("注意解题方法和技巧的总结。");
    } else if (score < 85) {
      recommendations.push("整体水平良好，建议挑战更多高难度题目。");
      recommendations.push("重点关注细节和准确性的提升。");
    } else {
      recommendations.push("成绩优秀！保持当前学习状态。");
      recommendations.push("可以尝试帮助其他同学，通过教学进一步巩固知识。");
    }

    if (weakAreas.length > 0) {
      recommendations.push(`特别需要加强：${weakAreas.join(', ')}`);
      weakAreas.forEach(area => {
        recommendations.push(`针对${area}：建议回顾教材相关章节，多做练习题。`);
      });
    }

    return recommendations;
  }

  static updateUserProgress(
    currentProgress: UserProgress,
    testAttempt: TestAttempt,
    questions: Question[]
  ): UserProgress {
    const subject = questions[0]?.subject;
    if (!subject) return currentProgress;

    // Update basic stats
    currentProgress.totalTests++;
    currentProgress.averageScore = 
      (currentProgress.averageScore * (currentProgress.totalTests - 1) + testAttempt.score) / 
      currentProgress.totalTests;

    // Update subject stats
    const subjectStats = currentProgress.subjectStats[subject];
    subjectStats.testsCompleted++;
    subjectStats.averageScore = 
      (subjectStats.averageScore * (subjectStats.testsCompleted - 1) + testAttempt.score) / 
      subjectStats.testsCompleted;
    
    subjectStats.bestScore = Math.max(subjectStats.bestScore, testAttempt.score);
    subjectStats.worstScore = Math.min(subjectStats.worstScore, testAttempt.score);
    subjectStats.timeSpent += testAttempt.timeSpent;

    // Update chapter performance
    Object.keys(testAttempt.feedback.subjectPerformance).forEach(chapter => {
      const chapterScore = (testAttempt.feedback.subjectPerformance[chapter].correctAnswers / 
                           testAttempt.feedback.subjectPerformance[chapter].totalQuestions) * 100;
      
      if (subjectStats.chapterPerformance[chapter]) {
        subjectStats.chapterPerformance[chapter] = 
          (subjectStats.chapterPerformance[chapter] + chapterScore) / 2;
      } else {
        subjectStats.chapterPerformance[chapter] = chapterScore;
      }
    });

    // Update progress over time
    currentProgress.progressOverTime.push({
      date: testAttempt.completedAt,
      score: testAttempt.score,
      subject: subject,
      testType: questions[0]?.year ? 'historical' : 'virtual'
    });

    // Update weak and strong topics
    currentProgress.weakTopics = testAttempt.feedback.weakAreas;
    currentProgress.strongTopics = testAttempt.feedback.strongAreas;

    return currentProgress;
  }
}