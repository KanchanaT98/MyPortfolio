import academicAdvisor_img from '../assets/AcademicAdvisor.jpeg'
import boardingHub_img from '../assets/boardingHub.jpg'
import atmDashboard_img from '../assets/AcademicAdvisor.jpg'
import appointment_img from '../assets/Appointment_Booking_System.png';


const project_array = [
    {
        p_no:1,
        p_name:"HR Dashboard System",
        p_desc:"A centralised HR analytics platform that consolidates employee data from the existing MSSQL-based HRIS and CSV uploads, delivering workforce KPIs, interactive dashboards and predictive insights on attendance, leave, payroll, incentives, training and discipline.",
        p_stack:"C#, ReactJS, HTML/CSS, MSSQL",
        p_img: null
    },
    {
        p_no:2,
        p_name:"Naturub Welfare System",
        p_desc:"An online shopping cart system for the internal Employee Welfare Shop, enabling employees to browse and order products online securely with OTP and fingerprint verification.",
        p_stack:"C#, ReactJS, HTML/CSS, MSSQL",
        p_img: null
    },
    {
        p_no:3,
        p_name:"Smart Packing System",
        p_desc:"A QR-code-based packing system that improves product traceability and packing accuracy, re-engineering operational procedures to eliminate inefficiencies and ensure accountability at each stage.",
        p_stack:"C#, JavaScript, HTML/CSS, MSSQL",
        p_img: null
    },
    {
        p_no:4,
        p_name:"ATM Monitoring Dashboard",
        p_desc:"A dashboard for in-house call centers to monitor ATM status across the country in real time, covering terminal uptime, faults and critical ticket queues.",
        p_stack:"ReactJS, HTML/CSS",
        p_img: atmDashboard_img
    },
    {
        p_no:5,
        p_name:"BoardingHub",
        p_desc:"A website for university students to find boarding houses, affordable home meals and easy transportation facilities in the specific areas they prefer.",
        p_stack:"ReactJS, Java, HTML/CSS, MySQL",
        p_img: boardingHub_img
    },
    {
        p_no:6,
        p_name:"Academic Advisor System",
        p_desc:"A website for the University to manage the assignment of academic advisors to undergraduates, schedule meetings and resolve students' academic issues.",
        p_stack:"ReactJS, Java, HTML/CSS, MySQL",
        p_img: academicAdvisor_img
    },
    {
        p_no:7,
        p_name:"Appointment Booking System",
        p_desc:"A web application for scheduling and managing appointments, with availability handling and booking confirmations.",
        p_stack:"ReactJS, Java, HTML/CSS, MySQL",
        p_img: appointment_img
    }
]; export default project_array;
