import { Rocket, PenLine, BookOpen, AlertTriangle, TrendingUp, Download, HardDrive } from 'lucide-react'

function Section({ icon: Icon, title, color, children }: {
  icon: any, title: string, color: string, children: React.ReactNode
}) {
  return (
    <section className="bg-surface border border-sand-dark/60 rounded-xl p-5 shadow-sm mb-4">
      <h2 className="flex items-center gap-2 text-lg font-extrabold text-bark mb-3">
        <Icon size={20} className={color} /> {title}
      </h2>
      {children}
    </section>
  )
}

function HelpPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-extrabold text-bark mb-2">Help</h1>
      <p className="text-bark-light font-semibold mb-8">Everything you need to know about A-chan²</p>

      <Section icon={Rocket} title="Getting Started" color="text-clay">
        <p className="text-base text-bark-light font-medium">
          A-chan² lets you create, take, and track quizzes for any subject.
          A sample quiz is included so you can try it out right away.
        </p>
      </Section>

      <Section icon={PenLine} title="Creating a Quiz" color="text-moss">
        <ol className="list-decimal list-inside text-base text-bark-light font-medium space-y-2">
          <li>Click <strong>Create Quiz</strong> on the Dashboard</li>
          <li>Enter a title, description, and category</li>
          <li>Click <strong>Add Question</strong> to add questions</li>
          <li>For each question, choose a type:
            <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
              <li><strong>Multiple Choice</strong> — 4 options, select the correct one</li>
              <li><strong>True / False</strong> — select true or false</li>
              <li><strong>Fill in the Blank</strong> — type the correct answer</li>
            </ul>
          </li>
          <li>Add <strong>tags</strong> to each question — these power topic progress tracking</li>
          <li>Click <strong>Create Quiz</strong> to save</li>
        </ol>
      </Section>

      <Section icon={BookOpen} title="Taking a Quiz" color="text-sky">
        <ol className="list-decimal list-inside text-base text-bark-light font-medium space-y-2">
          <li>Click <strong>Take</strong> on any quiz card</li>
          <li>Answer each question one at a time</li>
          <li>After the last question, click <strong>See Results</strong></li>
          <li>Click <strong>Details</strong> to review your answers</li>
        </ol>
      </Section>

      <Section icon={BookOpen} title="Active Recall" color="text-clay">
        <p className="text-base text-bark-light font-medium">
          Recall mode shows a question without answer choices first. Try to answer from memory,
          reveal the correct answer, then mark it as Got it, Almost, or Missed.
          Almost and Missed answers are sent into your review flow.
        </p>
      </Section>

      <Section icon={AlertTriangle} title="Mistake Notebook" color="text-amber">
        <p className="text-base text-bark-light font-medium">
          Missed questions are collected into a notebook so you can write why you missed them,
          compare your answer with the correct one, and mark each mistake as reviewed.
        </p>
      </Section>

      <Section icon={TrendingUp} title="Progress" color="text-clay">
        <p className="text-base text-bark-light font-medium">
          The Progress page shows score trends, average performance, best score, recent attempts,
          and accuracy by tag so you can see whether your study sessions are paying off.
        </p>
      </Section>

      <Section icon={Download} title="Import / Export" color="text-amber">
        <p className="text-base text-bark-light font-medium mb-3">
          Export your quizzes as JSON to share or back up. Import quizzes from a JSON file.
          Duplicates are automatically skipped.
        </p>

        <h3 className="text-base font-extrabold text-bark mb-2">JSON Format</h3>
        <pre className="bg-codeblock text-moss text-xs p-4 rounded-lg overflow-x-auto font-mono">
{`[
  {
    "id": "my_quiz_1",
    "title": "Math Basics",
    "description": "Test your algebra",
    "category": "math",
    "createdAt": "2026-06-23T12:00:00Z",
    "questions": [
      {
        "id": "q1",
        "type": "multiple-choice",
        "text": "What is 2 + 2?",
        "options": ["3", "4", "5", "6"],
        "correctAnswer": 1,
        "tags": ["math", "addition"]
      },
      {
        "id": "q2",
        "type": "true-false",
        "text": "Pi is exactly 3.14",
        "options": ["True", "False"],
        "correctAnswer": 1,
        "tags": ["math"]
      },
      {
        "id": "q3",
        "type": "fill-blank",
        "text": "Square root of 144 is ___",
        "options": null,
        "correctAnswer": "12",
        "tags": ["math", "roots"]
      }
    ]
  }
]`}
        </pre>

        <div className="mt-3 bg-amber/10 border border-amber/30 rounded-lg p-3">
          <h4 className="text-sm font-extrabold text-bark mb-1">Important</h4>
          <ul className="list-disc list-inside text-sm text-bark-light font-medium space-y-1">
            <li>File must be an <strong>array</strong> — even for one quiz, wrap it in [ ]</li>
            <li><strong>correctAnswer</strong> is an index (0, 1, 2...) for MC and T/F</li>
            <li><strong>correctAnswer</strong> is a string for fill-in-the-blank</li>
            <li><strong>options</strong> is null for fill-in-the-blank questions</li>
            <li>Each quiz and question needs a unique <strong>id</strong></li>
          </ul>
        </div>
      </Section>

      <Section icon={HardDrive} title="Data Storage" color="text-bark-light">
        <p className="text-base text-bark-light font-medium">
          All data is saved in your browser's localStorage. Your quizzes and results
          persist between sessions. Clearing browser data will erase them —
          use <strong>Export</strong> to back up!
        </p>
      </Section>
    </div>
  )
}

export default HelpPage
