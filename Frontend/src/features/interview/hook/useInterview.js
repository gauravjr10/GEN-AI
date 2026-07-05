import { generateInterviewReport, getInterviewReportByID, getAllInterviewReports,generateResumePDF } from "../services/interview.api.js"
import { useContext, useEffect } from "react"
import { interviewContext } from "../interview.context.jsx"
import { useParams } from "react-router-dom"

export const useInterview = () => {
    const context = useContext(interviewContext)
    if (!context) {
        throw new Error("useInterview must be used within an interviewProvider")
    }
    const params = useParams();
    const interviewId = params.interviewId || params.id;

    const { loading, setLoading, Report, setReport, reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }
    }

    const generateReportByID = async (interviewID) => {
        setLoading(true)
        try {
            const response = await getInterviewReportByID({ interviewID })
            setReport(response.interviewReport)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }
    }

    const fetchAllReports = async () => {
        setLoading(true)
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports || [])
        } catch (err) {
            console.log(err)
            setReports([])
        } finally {
            setLoading(false)
        }
    }
  const getResumePDF = async (interviewReportId) => {
    setLoading(true);
    let response= null;
 try {
    response = await generateResumePDF({ interviewReportId });
    const url = window.URL.createObjectURL(new Blob([response], { type: 'application/pdf' }));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `resume_${interviewReportId}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
  } catch (err) {
    console.error("Error generating PDF:", err);
  } finally {
    setLoading(false);
  }
}
    useEffect(() => {
        if (interviewId) {
            generateReportByID(interviewId);
        } else {
            fetchAllReports()
        }
    }, [interviewId, setLoading, setReport, setReports]);


    return { loading, Report, reports, generateReport, generateReportByID, fetchAllReports,getResumePDF }
}