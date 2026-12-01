# Kambaz Quizzes

Kambaz Quizzes is the CS 5610 final project, extending the existing Kambaz learning management system with an integrated quiz and assessment system. Faculty members can create and manage quizzes within their courses, including multiple-choice, true/false, and fill-in-the-blank questions. They can also configure quiz settings such as availability dates, due dates, access codes, allowed attempts, and question display preferences before previewing and publishing quizzes.

Students can access published quizzes within their enrolled courses, complete assessments, and review their scores and most recent attempts after submission. When a quiz is configured to display one question at a time, students can navigate between questions while completing the assessment.

This repository contains the client-side application, built with Next.js. The server-side application, developed using Node.js, Express, and MongoDB, is available in the [webdev-server](https://github.com/savsuth/webdev-server/tree/project) repository. The project design and user documentation are available in [docs/design-and-user-guide.md](docs/design-and-user-guide.md).

The project is maintained on the `project` branch. The application opens with a landing page that introduces the project and displays the author's name, course section, and links to both repositories and the Design and User Guide.

## Getting Started

Follow the steps below to run the client application locally. The server must be running before starting the client. Refer to the server repository's README for instructions on setting up and running the server.

### Prerequisites

- Node.js and npm installed
- Kambaz Quizzes server running locally at `http://localhost:4000`

### Installation

Clone the project repository and install its dependencies:

```bash
git clone -b project https://github.com/savsuth/webdev-client.git
cd webdev-client
npm install
```

Create a `.env.development` file in the project root to configure the server URL. This file is excluded from version control.

```env
NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000
```

Start the development server and open `http://localhost:3000` in your browser:

```bash
npm run dev
```

The landing page will appear. Select **Sign in** and use one of the test accounts listed under Usage to access the application.

## Code Validation and Production Build

Run the following commands to check code quality, validate TypeScript types, and generate a production build:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

To run a production build, configure the server URL explicitly:

```bash
NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000 npm run build
npm start
```

## Usage

Use one of the following preconfigured test accounts to sign in:

| Role | Username | Password |
|---|---|---|
| Faculty | `bruce_banner` | `banner123` |
| Student | `iron_man` | `stark123` |

### Faculty

Navigate to the Dashboard, select a course you teach (e.g., Rocket Propulsion), and open **Quizzes** from the course menu.

1. Select **+ Quiz** to create a new quiz.
2. Use the **Details** tab to configure quiz settings.
3. Use the **Questions** tab to create and manage quiz questions.
4. Select **Save and Publish** to make the quiz available to students.
5. Select **Preview** to test the quiz without recording an attempt.

### Students

Students can access published quizzes within their enrolled courses by navigating to the course and selecting **Quizzes** from the course menu.

1. Select a published quiz to view its details.
2. Select **Start** to begin the quiz.
3. Answer the questions and submit the completed attempt. If the quiz is configured to display one question at a time, use **Previous** and **Next** or the Questions list on the right to navigate between questions.
4. Review the resulting score and most recent attempt.

For a complete walkthrough of the faculty and student workflows, refer to the [Design and User Guide](docs/design-and-user-guide.md).

## Project Structure

The quiz-related components are located under `app/(kambaz)/courses/[cid]/quizzes/`:

| File / Directory | Description |
|---|---|
| `page.tsx`, `QuizItem.tsx` | Quiz listing displaying availability, due dates, points, question counts, and students' most recent scores |
| `[qid]/page.tsx` | Quiz details, settings, faculty preview and editing options, and student access |
| `[qid]/editor/` | Quiz editor containing Details and Questions tabs and the three question editors |
| `[qid]/preview/page.tsx` | Faculty quiz preview with grading, without recording an attempt |
| `[qid]/take/page.tsx` | Quiz-taking interface, including availability restrictions, access codes, questions, and results |
| `QuizForm.tsx`, `QuizQuestion.tsx`, `AttemptResult.tsx` | Quiz form with one-question-at-a-time navigation and a Questions list, individual question display, and graded attempt results |
| `store.ts` | Zustand store for managing answers during a quiz attempt |
| `client.ts` | Type definitions and HTTP requests to the server |

## Deployment

The project branch is deployed on Vercel:

[webdev-client-aasavsuthar-git-project-nphuric.vercel.app](https://webdev-client-aasavsuthar-git-project-nphuric.vercel.app)

Vercel builds the application using `npm run build`, with `NEXT_PUBLIC_HTTP_SERVER` configured to point to the deployed server on Render:

[webdev-server-aasav-project.onrender.com](https://webdev-server-aasav-project.onrender.com)

## Built Using

- **Next.js 16 and React 19** – Web framework
- **Tailwind CSS 4** – Styling
- **Zustand 5** – State management for quiz attempts
- **Tiptap 3** – Rich-text editing for quiz descriptions and questions
- **Axios** – HTTP communication with the server

## Authors

**Aasav Suthar**  
CS 5610, Section 2  
Design and Implementation
