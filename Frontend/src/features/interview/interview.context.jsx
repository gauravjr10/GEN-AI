import { createContext, useState } from "react";


export const interviewContext = createContext()
export const InterviewProvider = ({ children }) => {
    const [loading, setLoading] = useState(false)
    const [Report, setReport] = useState(null)
    const [reports, setReports] = useState([])
    return (
        <interviewContext.Provider value={{ loading, setLoading, Report, setReport, reports, setReports }}>
            {children}
        </interviewContext.Provider>
    )
}