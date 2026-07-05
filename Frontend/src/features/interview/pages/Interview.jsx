import React, { useState, useEffect } from 'react';
import '../style/interview.scss';
import { useInterview } from "../hook/useInterview.js"
import { useNavigate } from "react-router-dom"
import { useParams } from "react-router-dom"
// const defaultreport = {
//     _id: { $oid: "6a33ab2721e0e9858939c25f" },
//     matchScore: 78,
//     technicalQuestions: [
//         {
//             question: "Can you elaborate on your experience with React Hooks? Provide an example of how you've used useState and useEffect in one of your projects.",
//             intention: "To assess the candidate's practical understanding and application of fundamental React Hooks, especially given their project experience.",
//             answer: "The candidate should describe how they've managed component state with useState and handled side effects like data fetching or DOM manipulations with useEffect, referencing their Myntra Clone or Online Post Generator projects. They should demonstrate an understanding of their purpose and basic usage."
//         },
//         {
//             question: "The job description mentions 'Good knowledge of JavaScript (ES6+)'. Can you explain a few ES6+ features you've found particularly useful in your projects and why?",
//             intention: "To gauge the candidate's understanding and application of modern JavaScript features beyond basic syntax, showing they keep up with language enhancements.",
//             answer: "The candidate should discuss features like arrow functions, destructuring, template literals, let/const block scoping, or Promises/async/await, explaining their benefits in terms of code readability, maintainability, or functionality within their projects."
//         },
//         {
//             question: "Your projects involve integrating with APIs (Dummy API, OpenWeatherMap API). Describe the process you followed for fetching data from these APIs and how you handled potential errors or loading states in your React application.",
//             intention: "To understand the candidate's experience with asynchronous operations, API integration patterns, and basic error handling/user experience considerations in a frontend context.",
//             answer: "The candidate should explain using fetch or axios (if used), managing loading indicators (e.g., a loading spinner), displaying error messages to the user, and updating component state based on different API response scenarios (success, error, pending)."
//         },
//         {
//             question: "The job requires familiarity with Git and GitHub. Can you describe your experience using these tools for version control, perhaps in a personal project or during your studies?",
//             intention: "To determine the candidate's foundational knowledge of version control systems, which is a crucial and required skill for collaboration in development teams.",
//             answer: "The candidate should describe basic Git commands like git clone, git add, git commit, git push, and git pull. Mentioning how they use GitHub for hosting repositories, managing code versions, or collaborating (even if just with themselves) would be a plus."
//         },
//         {
//             question: "You mentioned 'Node.Js(Learning Phase)' in your skills, and it's listed as a preferred skill. What have you learned so far, and what are you most interested in building with Node.js?",
//             intention: "To understand the extent of their learning in a preferred skill and assess their enthusiasm and proactive approach to expanding their full-stack capabilities.",
//             answer: "The candidate should describe basic Node.js concepts they've explored, such as setting up a simple server, handling routes, or working with modules. They should express interest in specific backend functionalities like building REST APIs, connecting to databases, or server-side rendering."
//         }
//     ],
//     behavioralQuestions: [
//         {
//             question: "Tell me about a time you faced a significant technical challenge in one of your projects (e.g., Myntra Clone, Weather Report Generator). How did you approach it, and what was the outcome?",
//             intention: "To assess the candidate's problem-solving skills, resilience, debugging process, and ability to learn from difficulties.",
//             answer: "The candidate should describe a specific technical hurdle, the steps they took to troubleshoot and resolve it (e.g., debugging tools, researching documentation, seeking advice), and the eventual successful outcome or the key lessons they learned from the experience."
//         },
//         {
//             question: "You mentioned being part of the college Job fest team and a competitive football team. Can you describe a situation where your teamwork and communication skills were crucial to achieving a goal?",
//             intention: "To evaluate teamwork, communication, and collaboration skills through real-world examples outside of direct coding, showcasing their soft skills.",
//             answer: "The candidate should provide an example from either experience, highlighting their role in a team, how they communicated effectively with others (e.g., delegating tasks, resolving disagreements, sharing information), and how their collective effort led to a successful outcome."
//         },
//         {
//             question: "As a junior developer, continuous learning is essential. Can you share an example of a new technology or concept you've recently learned or are currently learning (besides Node.js), and what motivated you to pursue it?",
//             intention: "To gauge the candidate's initiative, curiosity, and commitment to professional growth and staying updated with industry trends.",
//             answer: "The candidate should discuss a technology, framework, or concept they've recently explored (e.g., a new CSS framework, a testing library, design patterns), explaining their motivation (e.g., curiosity, project need, career aspiration) and the resources they used for learning."
//         }
//     ],
//     skillGaps: [
//         { skill: "Git and GitHub proficiency for collaborative development workflows", severity: "medium" },
//         { skill: "Node.js and Express.js for backend development", severity: "medium" },
//         { skill: "MongoDB or other database management systems", severity: "medium" },
//         { skill: "Understanding and application of software development best practices (e.g., testing, modularity, clean code)", severity: "low" }
//     ],
//     preparationPlan: [
//         {
//             day: 1,
//             focus: "Strengthen React.js & JavaScript Fundamentals",
//             tasks: [
//                 "Review advanced React Hooks (useContext, useRef, useReducer) and their use cases.",
//                 "Practice writing clean, modular, and performant React components.",
//                 "Solve advanced JavaScript problems on platforms like LeetCode or HackerRank, focusing on ES6+ features."
//             ]
//         },
//         {
//             day: 2,
//             focus: "Master Version Control with Git & GitHub",
//             tasks: [
//                 "Complete an in-depth online tutorial on Git branching strategies (e.g., Git Flow, GitHub Flow).",
//                 "Practice collaborating on a small project using GitHub (forking, pull requests, code reviews, resolving conflicts).",
//                 "Familiarize yourself with `.gitignore` files and common Git commands for history management (rebase, revert)."
//             ]
//         },
//         {
//             day: 3,
//             focus: "Introduction to Node.js & Express.js Backend",
//             tasks: [
//                 "Build a simple REST API with Node.js and Express.js, covering GET, POST, PUT, and DELETE routes.",
//                 "Understand middleware, routing, and handling different request types.",
//                 "Explore basic error handling and validation in an Express.js application."
//             ]
//         },
//         {
//             day: 4,
//             focus: "Database Integration with MongoDB",
//             tasks: [
//                 "Set up a local MongoDB instance or use MongoDB Atlas (cloud database).",
//                 "Learn basic MongoDB CRUD operations using the Mongo Shell or a Node.js driver (e.g., Mongoose).",
//                 "Integrate MongoDB with your Express.js API to store and retrieve data from the frontend."
//             ]
//         },
//         {
//             day: 5,
//             focus: "Full-Stack Project & Behavioral Prep",
//             tasks: [
//                 "Combine your React frontend with your Node.js/Express.js backend and MongoDB to create a simple full-stack application.",
//                 "Research common software development best practices (e.g., DRY, KISS, SOLID principles).",
//                 "Practice answering behavioral questions using the STAR method, focusing on teamwork, problem-solving, and adaptability."
//             ]
//         }
//     ]
// };

const Interview = ({ }) => {

    const [section, setSection] = useState('technical');
    const { interviewId } = useParams();
    const [activeIdx, setActiveIdx] = useState(0);
    const { Report: report, generateReportByID, loading , getResumePDF } = useInterview();
    const technical = report?.technicalQuestions || [];
    const behavioral = report?.behavioralQuestions || [];
    const currentList = section === 'technical' ? technical : behavioral;

    // Helper functions for matching visualization categories
    const getMatchVerdict = (score) => {
        if (score >= 85) return "Strong match for this role";
        if (score >= 70) return "Good match for this role";
        return "Potential match / Dynamic review recommended";

    }


    return (
        <main className="interview-page">
            <div className="container">

                {/* --- SIDEBAR LEFT: NAVIGATION --- */}
                <aside className="sidebar-left">
                    <nav className="nav-list">
                    <p className="sidebar-title-eyebrow">SECTIONS</p>
                        <button
                            className={`nav-btn ${section === 'technical' ? 'active' : ''}`}
                            onClick={() => { setSection('technical'); setActiveIdx(0); }}
                        >
                            <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12.89 3a2 2 0 0 0-1.78 0L3.05 6.41a1 1 0 0 0 0 1.78L11.11 11.6a2 2 0 0 0 1.78 0l8.06-3.41a1 1 0 0 0 0-1.78zM21 12.11l-8.06 3.41a2 2 0 0 1-1.78 0L3 12.11v4.32a1 1 0 0 0 .56.9l8 3.84a1.2 1.2 0 0 0 .88 0l8-3.84a1 1 0 0 0 .56-.9z" />
                            </svg>
                            Technical Questions
                        </button>
                        <button
                            className={`nav-btn ${section === 'behavioral' ? 'active' : ''}`}
                            onClick={() => { setSection('behavioral'); setActiveIdx(0); }}
                        >
                            <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z" />
                            </svg>
                            Behavioral Questions
                        </button>
                        <button
                            className={`nav-btn ${section === 'roadmap' ? 'active' : ''}`}
                            onClick={() => { setSection('roadmap'); setActiveIdx(0); }}
                        >
                            <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M22.15 11.41L12.59 1.84a1.992 1.992 0 0 0-2.82 0l-1.57 1.57c-.12.12-.18.28-.18.45 0 .17.06.33.18.45L10.34 6H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6.34l2.15-2.15a1.992 1.992 0 0 0 0-2.82zM16 20H4V8h7.17l-4 4H9v1.83l3.41-3.41L16 13.83V20zm2-7.83L14.83 9l3.34-3.34L21.34 9 18 12.17z" />
                            </svg>
                            Road Map
                        </button>

                    </nav>
                    <button
                    onClick={() => getResumePDF(interviewId)}
                    className='button primary-button' > <svg height={"2rem"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z"></path></svg>Download Resume</button>

                </aside>

                {/* --- MAIN CONTENT AREA --- */}
                <section className="main-content">
                    {section === 'roadmap' ? (
                        <div className="roadmap-container">
                            <h2 className="section-header-title">Preparation Roadmap</h2>
                            <div className="timeline-grid">
                                {report?.preparationPlan?.map((plan, index) => (
                                    <div key={index} className="timeline-card">
                                        <div className="timeline-day-badge">Day {plan.day}</div>
                                        <h3 className="timeline-focus">{plan.focus}</h3>
                                        <ul className="timeline-tasks">
                                            {plan.tasks?.map((task, idx) => (
                                                <li key={idx}>{task}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="questions-wrapper">
                            <div className="section-heading-row">
                                <h2 className="section-header-title">
                                    {section === 'technical' ? 'Technical Questions' : 'Behavioral Questions'}
                                </h2>
                                <span className="count-badge">{currentList.length} questions</span>
                            </div>

                            <div className="accordion-list">
                                {currentList.length === 0 && (
                                    <div className="empty-state-card">No questions found matching this segment.</div>
                                )}

                                {currentList.map((q, i) => {
                                    const isOpen = i === activeIdx;
                                    return (
                                        <div
                                            key={i}
                                            className={`accordion-item ${isOpen ? 'is-open' : ''}`}
                                            onClick={() => setActiveIdx(isOpen ? -1 : i)}
                                        >
                                            <div className="accordion-header">
                                                <span className="question-index-marker">Q{i + 1}</span>
                                                <h3 className="question-heading-text">{q.question}</h3>
                                                <svg className="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <polyline points="6 9 12 15 18 9"></polyline>
                                                </svg>
                                            </div>

                                            {isOpen && (
                                                <div className="accordion-body" onClick={(e) => e.stopPropagation()}>
                                                    <div className="metadata-block intention-block">
                                                        <h4 className="block-label">Intention</h4>
                                                        <p className="block-paragraph">{q.intention}</p>
                                                    </div>
                                                    <div className="metadata-block answer-block">
                                                        <h4 className="block-label">Suggested Strategy & Answer</h4>
                                                        <p className="block-paragraph">{q.answer}</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </section>

                {/* --- SIDEBAR RIGHT: INSIGHTS & STATS --- */}
                <aside className="sidebar-right">

                    {/* Dynamic Match Score Meter */}
                    <div className="metrics-widget">
                        <h4 className="widget-title">MATCH SCORE</h4>
                        <div className="radial-score-container">
                            <svg className="radial-progress-svg" viewBox="0 0 36 36">
                                <path
                                    className="radial-bg"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                                <path
                                    className="radial-fill"
                                    strokeDasharray={`${report?.matchScore ?? 0}, 100`}
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                            </svg>
                            <div className="radial-text-value">{report?.matchScore ?? 0}%</div>
                        </div>
                        <p className="match-verdict-label">{getMatchVerdict(report?.matchScore ?? 0)}</p>
                    </div>

                    {/* Skill Gaps Module */}
                    <div className="metrics-widget">
                        <h4 className="widget-title">SKILL GAPS</h4>
                        <div className="gaps-list-wrapper">
                            {report?.skillGaps?.map((gap, index) => (
                                <div key={index} className={`skill-gap-row-card severity-${gap.severity.toLowerCase()}`}>
                                    <span className="gap-indicator-dot"></span>
                                    <p className="gap-title-text">{gap.skill}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Snapshot Abstract Prep Timeline */}
                    <div className="metrics-widget">
                        <h4 className="widget-title">PREP PLAN</h4>
                        <div className="mini-prep-timeline">
                            {report?.preparationPlan?.slice(0, 3).map((p, index) => (
                                <div key={index} className="mini-timeline-node">
                                    <span className="node-day">Day {p.day}</span>
                                    <p className="node-focus">{p.focus}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </aside>

            </div>
        </main>
    );
};

export default Interview;