import { TRIAL_DAYS } from "@/features/subscription/services/public-plans.service";

export type Question = { question: string; answer: string };

export type QuestionGroup = { title: string; questions: Question[] };

export const PAYMENT_QUESTIONS: Question[] = [
  {
    question: "Do I need a card to start?",
    answer: `No. Create an account and use everything for ${TRIAL_DAYS} days. We don’t ask for payment details until you choose a plan.`,
  },
  {
    question: "What happens when my trial or plan ends?",
    answer:
      "You can still sign in, open your records and download them. You can’t add or change anything until you choose a plan.",
  },
  {
    question: "How do I pay?",
    answer:
      "With QR Ph, on PayMongo’s payment page. Scan the code with GCash, Maya or your bank’s app. We never see your account details.",
  },
  {
    question: "Does my plan renew by itself?",
    answer:
      "No. You pay for one month or one year at a time, and you choose again when it ends.",
  },
  {
    question: "Can I move from monthly to annual?",
    answer:
      "Yes, at any time. The days left on your monthly plan are added to your year.",
  },
  {
    question: "Can I cancel?",
    answer:
      "Yes, from the Plan tab in your account. You keep full access until the plan ends. Payments aren’t refunded.",
  },
  {
    question: "Is there a plan for schools?",
    answer:
      "Not yet. For now, each teacher signs up and pays for their own account.",
  },
];

export const QUESTION_GROUPS: QuestionGroup[] = [
  {
    title: "Getting started",
    questions: [
      {
        question: "Who is Teachwise for?",
        answer:
          "Teachers and college professors who handle their own classes. Each teacher has a separate account.",
      },
      {
        question: "Do I need to install anything?",
        answer:
          "No. Teachwise runs in your browser, on a computer, tablet or phone.",
      },
      {
        question: "Can I bring my class list?",
        answer:
          "Yes. Import an Excel (.xlsx) or CSV file. There’s an example file you can fill in, and you see any problem rows before students are added.",
      },
      {
        question: "Do my students need an account?",
        answer:
          "No, only you sign in. For QR attendance, students scan the code and type their student number.",
      },
      {
        question: "Can students take quizzes online?",
        answer:
          "No. You write quizzes in Teachwise and print them, or download them as a Word file. Students answer on paper, and you record the scores.",
      },
    ],
  },
  {
    title: "Grades and records",
    questions: [
      {
        question: "Can I use my school’s grading system?",
        answer:
          "You choose the categories and weights for each class, and how missing scores count. Grades are shown as percentages. Teachwise doesn’t convert them to other scales, such as 1.0 to 5.0.",
      },
      {
        question: "Can I see what changed in a grade?",
        answer:
          "Yes. The grade history lists every change to a score, an assessment or the grading setup.",
      },
      {
        question: "Can I get my records out?",
        answer:
          "Yes. Grades, attendance and reports download as files you can open in Excel, and lesson plans and quizzes as PDF or Word. You can also download a copy of all your records from your account.",
      },
    ],
  },
  { title: "Plans and payment", questions: PAYMENT_QUESTIONS },
  {
    title: "Privacy",
    questions: [
      {
        question: "Who can see my students’ records?",
        answer:
          "Only you, when you’re signed in. No other teacher can open them. We don’t sell your information or show ads.",
      },
      {
        question: "Can I delete everything?",
        answer:
          "Yes. Deleting your account removes your classes, students, grades and files from the app right away. Download a copy first if you need one.",
      },
      {
        question: "Does Teachwise use AI?",
        answer:
          "Not yet. An assistant for drafting lesson plans and questions is planned. When it’s ready, it will only work when you ask for a draft.",
      },
    ],
  },
];
