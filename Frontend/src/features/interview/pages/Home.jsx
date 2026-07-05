import React,{useState,useRef} from 'react';
import '../style/home.scss';
import {useInterview} from "../hook/useInterview.js"
import {useNavigate} from "react-router-dom"
const Home = () => {
    // Note: Event handlers, character counts, file state, and loading statuses 
    // will be extracted to the Hook layer in the next architectural step.
    const {loading,generateReport,reports}=useInterview()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [resumeFile, setResumeFile] = useState(null)
    const resumeInputRef = useRef(null)
    const navigate = useNavigate()

    const handleFileChange = (e) => {
        const file = e.target.files?.[0]
        setResumeFile(file)
    }
if(loading){
    return <div className="loading-overlay">
        <div className="spinner"></div>
        <p className="loading-text">Generating your personalized interview strategy...</p>
    </div>
}   
    const handleGenerateReport = async () => {
        const selectedFile = resumeFile || resumeInputRef.current?.files?.[0]
        const data = await generateReport({jobDescription, selfDescription, resumeFile: selectedFile})
        if (data?._id) {
            navigate(`/interview/${data._id}`)
        }
    }
    return (
        <main className="home">
            {/* --- HERO SECTION --- */}
            <section className="hero">
                <div className="hero-copy">
                    <p className="hero-eyebrow">Create Your</p>
                    <h1>
                        Custom <span>Interview Plan</span>
                    </h1>
                    <p className="hero-description">
                        Let our AI analyze the job requirements and your unique profile to
                        build a winning strategy.
                    </p>
                </div>
            </section>

            {/* --- INTERVIEW CARD INTERFACE --- */}
            <section className="interview-card">
                <div className="form-grid">
                    
                    {/* LEFT PANEL: Job Description */}
                    <div className="panel panel-left">
                        <div className="panel-title-row">
                            <div className="panel-title-with-icon">
                                {/* Briefcase SVG Icon */}
                                <svg className="title-icon" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>
                                </svg>
                                <label htmlFor="jobDescription" className="panel-label">Target Job Description</label>
                            </div>
                            <span className="panel-badge REQUIRED">REQUIRED</span>
                        </div>
                        <textarea
                            onChange={(e)=>setJobDescription(e.target.value)}
                            id="jobDescription"
                            className="panel-textarea"
                            placeholder="Paste the full job description here...&#10;e.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'"
                        />
                        <p className="field-hint">0 / 5000 chars</p>
                    </div>

                    {/* RIGHT PANEL: User Profile */}
                    <div className="panel panel-right">
                        <div className="panel-title-row">
                            <div className="panel-title-with-icon">
                                {/* User SVG Icon */}
                                <svg className="title-icon" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                                </svg>
                                <p className="panel-label">Your Profile</p>
                            </div>
                        </div>

                        {/* Upload Sub-section */}
                        <div className="upload-wrapper">
                            <span className="sub-label">Upload Resume</span>
                            <span className="panel-badge BEST-RESULTS">BEST RESULTS</span>
                            
                            <div className="upload-box" onClick={() => resumeInputRef.current?.click()}>
                                {/* Cloud Upload SVG Icon */}
                                <svg className="upload-cloud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                                </svg>
                                <div className="upload-copy">
                                    <p className="upload-title">Click to upload or drag & drop</p>
                                    <p className="upload-subtitle">PDF or DOCX (Max 5MB)</p>
                                </div>
                                <input ref={resumeInputRef} onChange={handleFileChange} type="file" name="resume" id="resume" accept=".pdf,.doc,.docx" hidden />
                            </div>
                            {resumeFile && <p className="upload-filename">Selected file: {resumeFile.name}</p>}
                        </div>

                        {/* OR Divider Line */}
                        <div className="divider-row">
                            <span className="divider-text">OR</span>
                        </div>

                        {/* Self Description Sub-section */}
                        <div className="input-section">
                            <p className="input-label">Quick Self-Description</p>
                            <textarea
                            onChange={(e)=>setSelfDescription(e.target.value)}
                                name="selfDescription"
                                id="selfDescription"
                                className="panel-textarea dynamic-height"
                                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            />
                        </div>

                        {/* Information Disclaimer Box */}
                        <div className="info-box">
                            {/* Info Info SVG Icon */}
                            <svg className="info-icon" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                            </svg>
                            <p className="info-text">
                                Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate a personalized plan.
                            </p>
                        </div>
                    </div>
                </div>

                {/* --- CARD FOOTER ROW --- */}
                <div className="submit-row">
                    <div className="submit-meta">
                        <span className="meta-item">AI-Powered Strategy Generation</span>
                        <span className="meta-dot">•</span>
                        <span className="meta-item">Approx 30s</span>
                    </div>
                    <button type="button" className="primary-button" onClick={handleGenerateReport}>
                        {/* Star Icon */}
                        <svg className="btn-star-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                        </svg>
                        Generate My Interview Strategy
                    </button>
                </div>
            </section>
{/*recent reports list*/}
{
    reports.length > 0 && (
        <section className="recent-reports">
            <h2 className="recent-title">Your Recent Interview Reports</h2>
            <div className="reports-list">
                {reports.map((report) => (
                    <div key={report._id} className="report-card" onClick={() => navigate(`/interview/${report._id}`)}>
                        <h3 className="report-title">{report.title || 'Untitled Report'}</h3>
                        <div className="report-score">
                            <span className="score-label">Match Score</span>
                            <span className="score-value">{report.matchScore ?? 'N/A'}%</span>
                        </div>
                        <p className="report-date">{new Date(report.createdAt).toLocaleDateString()}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
            {/* --- GLOBAL FOOTER NAVIGATION --- */}
            <footer className="global-footer">
                <a href="#privacy" className="footer-link">Privacy Policy</a>
                <a href="#terms" className="footer-link">Terms of Service</a>
                <a href="#help" className="footer-link">Help Center</a>
            </footer>
        </main>
    );
};

export default Home;