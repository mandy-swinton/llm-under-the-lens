export type trackingEventType = {
  id: string;
  type: string;
  timestamp: number;
};

export type quizState = {
  userId: string;
  showUserIdInput: boolean;
  showQuestionOne: boolean;
  showQuestionTwo: boolean;
  showQuestionThree: boolean;
  showQuestionFour: boolean;
  finish: boolean;
};

export type questions = {
    id: number, 
    title: string,
    question: string,
    answer: string,
    answerOptions: [],
    output: string,
    emailLine: string
};