// Let's create a simple test to verify the questions
const fs = require('fs');

// Read the test data file
const data = fs.readFileSync('./src/lib/test-data.ts', 'utf8');

// Extract the mathematicsQuestions array content
const mathQuestionsMatch = data.match(/export const mathematicsQuestions: Question\[] = \[(.*?)\];/s);
if (mathQuestionsMatch) {
  const mathQuestionsContent = mathQuestionsMatch[1];
  
  // Split by question objects
  const questions = mathQuestionsContent.split(/},\s*{/g);
  
  // Count questions by year
  const yearCounts = {};
  
  // Process each question to extract year
  questions.forEach((question, index) => {
    // Add back the braces we split on (except for first and last)
    let fullQuestion = question;
    if (index > 0) fullQuestion = '{' + fullQuestion;
    if (index < questions.length - 1) fullQuestion = fullQuestion + '}';
    
    // Extract year
    const yearMatch = fullQuestion.match(/year: (\d{4})/);
    if (yearMatch) {
      const year = parseInt(yearMatch[1]);
      yearCounts[year] = (yearCounts[year] || 0) + 1;
    }
  });
  
  console.log('Questions by year:', yearCounts);
  
  // Verify 2011 test will only contain 2011 questions
  const year2011Count = yearCounts[2011] || 0;
  console.log(`2011 test will contain ${year2011Count} questions with year 2011`);
}