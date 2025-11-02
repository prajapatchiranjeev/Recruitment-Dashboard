/**
 * Data File
 * 
 * Mock data for the RecruitAI dashboard.
 * In a real application, this would come from an API.
 */

const DashboardData = {
    // Statistics Cards Data
    stats: [
        {
            id: 1,
            title: 'Total Applicants',
            value: '1,284',
            change: '+12.5%',
            changeType: 'positive',
            icon: '📋',
            gradient: 'purple',
        },
        {
            id: 2,
            title: 'Interviews Scheduled',
            value: '342',
            change: '+8.2%',
            changeType: 'positive',
            icon: '📅',
            gradient: 'cyan',
        },
        {
            id: 3,
            title: 'Hired',
            value: '156',
            change: '+15.3%',
            changeType: 'positive',
            icon: '✅',
            gradient: 'green',
        },
        {
            id: 4,
            title: 'Rejected',
            value: '428',
            change: '-3.1%',
            changeType: 'negative',
            icon: '❌',
            gradient: 'red',
        },
    ],

    // Chart Data
    chartData: [
        { month: 'Jan', applicants: 420, hired: 95, interviews: 350 },
        { month: 'Feb', applicants: 510, hired: 125, interviews: 410 },
        { month: 'Mar', applicants: 480, hired: 115, interviews: 390 },
        { month: 'Apr', applicants: 570, hired: 145, interviews: 450 },
        { month: 'May', applicants: 600, hired: 155, interviews: 480 },
        { month: 'Jun', applicants: 680, hired: 175, interviews: 540 },
    ],

    // Recent Applicants Data
    applicants: [
        {
            id: 1,
            initials: 'BS',
            name: 'Bhanu Sharma',
            status: 'Interview',
        },
        {
            id: 2,
            initials: 'RK',
            name: 'Rahul Kumawat',
            status: 'Hired',
        },
        {
            id: 3,
            initials: 'SK',
            name: 'Sunil Kumawat',
            status: 'Review',
        },
        {
            id: 4,
            initials: 'JS',
            name: 'Jayant Singh',
            status: 'Interview',
        },
        {
            id: 5,
            initials: 'DK',
            name: 'Dinesh Kumar',
            status: 'Review',
        },
    ],

    // Messages Data
    messages: [
        {
            id: 1,
            initials: 'RP',
            name: 'Rahul Prajapat',
            time: '2m ago',
            message: 'Thanks for scheduling the interview!',
            unread: true,
        },
        {
            id: 2,
            initials: 'NS',
            name: 'Nikita Saini',
            time: '15m ago',
            message: 'I have a question about the role...',
            unread: true,
        },
        {
            id: 3,
            initials: 'AR',
            name: 'Anil Roy',
            time: '1h ago',
            message: 'Looking forward to hearing back',
            unread: false,
        },
        {
            id: 4,
            initials: 'PS',
            name: 'Pooja Sharma',
            time: '3h ago',
            message: 'Thank you for the opportunity',
            unread: false,
        },
        {
            id: 5,
            initials: 'AK',
            name: 'Ankit Kumar',
            time: '5h ago',
            message: 'When can I expect a response?',
            unread: false,
        },
    ],

    // Activity Feed Data
    activities: [
        {
            id: 1,
            icon: '👤',
            iconBg: 'bg-purple-500/20',
            title: 'New applicant: Rahul Prajapat applied for Senior Designer',
            time: '5 minutes ago',
        },
        {
            id: 2,
            icon: '📅',
            iconBg: 'bg-cyan-500/20',
            title: 'Interview scheduled with Anisha Sharma for tomorrow at 2 PM',
            time: '1 hour ago',
        },
        {
            id: 3,
            icon: '✅',
            iconBg: 'bg-green-500/20',
            title: 'Offer sent to Harshit Saxena for Product Manager role',
            time: '3 hours ago',
        },
        {
            id: 4,
            icon: '📄',
            iconBg: 'bg-amber-500/20',
            title: 'Resume reviewed: Vishal Sharma - Data Analyst position',
            time: '5 hours ago',
        },
    ],
};

// Make data globally available
window.DashboardData = DashboardData;

