const employees = [
  {
  "id": 1,
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "123",

  "taskCount": {
    "active": 2,
    "completed": 1,
    "failed": 0,
    "newTask": 2
  },
  "tasks": [
    {
      "taskTitle": "Prepare Sales Report",
      "taskDescription": "Compile the monthly sales report and send it to the manager.",
      "date": "2025-08-20",
      "category": "Reporting",
      "active": true,
      "newTask": true,
      "completed": false,
      "failed": false
    },
    {
      "taskTitle": "Client Meeting",
      "taskDescription": "Attend the Zoom meeting with Client A at 4 PM.",
      "date": "2025-08-21",
      "category": "Meeting",
      "active": true,
      "newTask": false,
      "completed": false,
      "failed": false
    },
    {
      "taskTitle": "Update CRM",
      "taskDescription": "Enter new client data into the CRM system.",
      "date": "2025-08-19",
      "category": "Data Entry",
      "active": false,
      "newTask": false,
      "completed": true,
      "failed": false
    },
    {
      "taskTitle": "Review Marketing Plan",
      "taskDescription": "Go through the Q3 marketing strategy document and add feedback.",
      "date": "2025-08-25",
      "category": "Review",
      "active": false,
      "newTask": true,
      "completed": false,
      "failed": false
    }
  ]
},
  {
    "id": 2,
    "name": "Sarah Smith",
    "email": "sarah.smith@example.com",
    "password": "123",
    "taskCount": {
      "active": 1,
      "completed": 2,
      "failed": 1,
      "newTask": 1
    },
    "tasks": [
      {
        "taskTitle": "Design Homepage",
        "taskDescription": "Create a new homepage layout for the company website.",
        "date": "2025-08-22",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Team Presentation",
        "taskDescription": "Prepare presentation slides for next week’s team meeting.",
        "date": "2025-08-25",
        "category": "Presentation",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "taskTitle": "Update Social Media",
        "taskDescription": "Schedule posts for Instagram and LinkedIn.",
        "date": "2025-08-20",
        "category": "Marketing",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Fix Banner Bug",
        "taskDescription": "Resolve the homepage banner not displaying properly.",
        "date": "2025-08-18",
        "category": "Bug Fix",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 3,
    "name": "Michael Jones",
    "email": "michael.jones@example.com",
    "password": "123",
    "taskCount": {
      "active": 5,
      "completed": 1,
      "failed": 0,
      "newTask": 1
    },
    "tasks": [
      {
        "taskTitle": "Database Backup",
        "taskDescription": "Perform weekly backup of employee records database.",
        "date": "2025-08-19",
        "category": "IT",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Network Check",
        "taskDescription": "Run diagnostics on the internal network.",
        "date": "2025-08-20",
        "category": "IT",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Security Patch",
        "taskDescription": "Update systems with the latest security patches.",
        "date": "2025-08-22",
        "category": "Security",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "name": "Emma Williams",
    "email": "emma.williams@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "completed": 1,
      "failed": 0,
      "newTask": 1
    },
    "tasks": [
      {
        "taskTitle": "Prepare Invoice",
        "taskDescription": "Generate invoices for clients and send them via email.",
        "date": "2025-08-19",
        "category": "Finance",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Tax Filing",
        "taskDescription": "Assist with quarterly tax filing.",
        "date": "2025-08-25",
        "category": "Finance",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Budget Review",
        "taskDescription": "Review and adjust department budgets.",
        "date": "2025-08-21",
        "category": "Finance",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 5,
    "name": "David Brown",
    "email": "david.brown@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "completed": 1,
      "failed": 0,
      "newTask": 1
    },
    "tasks": [
      {
        "taskTitle": "Write Blog Post",
        "taskDescription": "Draft a blog post about upcoming product features.",
        "date": "2025-08-20",
        "category": "Content",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "SEO Optimization",
        "taskDescription": "Improve SEO for recent blog posts.",
        "date": "2025-08-19",
        "category": "Marketing",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Newsletter Draft",
        "taskDescription": "Write and design the monthly company newsletter.",
        "date": "2025-08-24",
        "category": "Content",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Product Review",
        "taskDescription": "Check new product features and provide feedback.",
        "date": "2025-08-23",
        "category": "Product",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  }
]


  const admin = [
    {
       "name": "Admin",
      "id": 1,
      "email": "admin@example.com",
      "password": "123"
    }
  ]


  export const setLocalStorage = () => {
      localStorage.setItem('employees', JSON.stringify(employees))
      localStorage.setItem('admin', JSON.stringify(admin))
  }
  export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    return {employees,admin}
  }