import type { LearningContent, MCQ } from '@/lib/types';

export const mockLearningContent: LearningContent[] = [
  {
    id: 'vid-1',
    title: 'Understanding Blood Pressure',
    type: 'video',
    thumbnail: 'https://picsum.photos/seed/video1/400/225',
    duration: '12:34',
    progress: 75,
  },
  {
    id: 'pdf-1',
    title: 'Guide to a Healthy Diet',
    type: 'pdf',
    thumbnail: 'https://picsum.photos/seed/pdf1/400/225',
    pages: 15,
    progress: 100,
  },
  {
    id: 'quiz-1',
    title: 'Diabetes Basics Quiz',
    type: 'quiz',
    thumbnail: 'https://picsum.photos/seed/quiz1/400/225',
    questions: 10,
    progress: 0,
  },
  {
    id: 'vid-2',
    title: 'Exercises for a Healthy Heart',
    type: 'video',
    thumbnail: 'https://picsum.photos/seed/video2/400/225',
    duration: '08:52',
    progress: 20,
  },
  {
    id: 'pdf-2',
    title: 'Managing Stress Effectively',
    type: 'pdf',
    thumbnail: 'https://picsum.photos/seed/pdf2/400/225',
    pages: 22,
    progress: 0,
  },
];


export const mockMCQs: MCQ[] = [
    {
        question: "What is the normal range for blood pressure in adults?",
        options: [
            "120/80 mmHg",
            "140/90 mmHg",
            "100/60 mmHg",
            "160/100 mmHg"
        ],
        correctAnswer: 0
    },
    {
        question: "Which of these is a common symptom of Type 2 Diabetes?",
        options: [
            "Frequent urination",
            "Sudden weight gain",
            "Hair growth",
            "Clear vision"
        ],
        correctAnswer: 0
    },
    {
        question: "What does 'cardio' in 'cardiovascular' refer to?",
        options: [
            "Lungs",
            "Brain",
            "Heart",
            "Kidneys"
        ],
        correctAnswer: 2
    }
]

// TODO: Replace with a real API call to get learning content
export async function fetchLearningContent(): Promise<LearningContent[]> {
    console.log("Fetching learning content (mock)");
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockLearningContent;
}

// TODO: Replace with a real API call to get quiz questions
export async function fetchQuiz(quizId: string): Promise<MCQ[]> {
    console.log(`Fetching quiz ${quizId} (mock)`);
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockMCQs;
}
