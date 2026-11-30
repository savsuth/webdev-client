import Link from "next/link";

const CLIENT_REPO = "https://github.com/savsuth/webdev-client/tree/project";
const SERVER_REPO = "https://github.com/savsuth/webdev-server/tree/project";
const GUIDE = "https://github.com/savsuth/webdev-client/blob/project/docs/design-and-user-guide.md";

// The landing page names who built the project and where its code lives, and is open without signing in.
export default function Kambaz() {
  return (
    <div id="wd-landing" className="max-w-3xl">
      <h1 className="mt-0 mb-1">Kambaz Quizzes</h1>
      <p id="wd-landing-course" className="mt-0 text-neutral-600">
        CS 5610 Web Development - Final Project, Fall 2026
      </p>
      <p>
        A quiz and assessment module for the Kambaz learning management system. Faculty create,
        configure, preview, and publish quizzes with multiple-choice, true/false, and
        fill-in-the-blank questions. Students can take published quizzes in their enrolled courses
        and review their scores and most recent attempt.
      </p>
      <h2 className="mb-1">Team</h2>
      <p id="wd-landing-team" className="mt-0">
        Aasav Suthar - CS 5610, Section 2
      </p>
      <h2 className="mb-1">Source Code</h2>
      <ul className="mt-0">
        <li>
          Client (Next.js, React, Tailwind, Zustand):{" "}
          <a id="wd-landing-client-repo" href={CLIENT_REPO} target="_blank" rel="noreferrer">
            github.com/savsuth/webdev-client
          </a>
        </li>
        <li>
          Server (Node.js, Express, MongoDB):{" "}
          <a id="wd-landing-server-repo" href={SERVER_REPO} target="_blank" rel="noreferrer">
            github.com/savsuth/webdev-server
          </a>
        </li>
        <li>
          <a id="wd-landing-guide" href={GUIDE} target="_blank" rel="noreferrer">
            Design and User Guide
          </a>
        </li>
      </ul>
      <Link
        id="wd-landing-signin"
        href="/account/signin"
        className="inline-block rounded bg-red-600 px-3 py-2 text-white no-underline"
      >
        Sign in
      </Link>
    </div>
  );
}
