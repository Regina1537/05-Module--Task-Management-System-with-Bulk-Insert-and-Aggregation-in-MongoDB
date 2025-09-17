db.tasks.insertMany([
    {
      taskTitle: "Design Landing Page",
      taskDescription: "Create a responsive UI for the landing page",
      dueDate: ISODate("2025-09-20"),
      status: "pending",
      assignedTo: "Alice"
    },
    {
      taskTitle: "Setup Database",
      taskDescription: "Initialize MongoDB cluster and schema",
      dueDate: ISODate("2025-09-22"),
      status: "in-progress",
      assignedTo: "Bob"
    },
    {
      taskTitle: "Write Unit Tests",
      taskDescription: "Add unit test cases for backend APIs",
      dueDate: ISODate("2025-09-25"),
      status: "completed",
      assignedTo: "Charlie"
    },
    {
      taskTitle: "API Documentation",
      taskDescription: "Prepare API docs using Swagger",
      dueDate: ISODate("2025-09-26"),
      status: "pending",
      assignedTo: "Alice"
    },
    {
      taskTitle: "Frontend Integration",
      taskDescription: "Connect React frontend with backend APIs",
      dueDate: ISODate("2025-09-27"),
      status: "in-progress",
      assignedTo: "David"
    },
    {
      taskTitle: "Fix Login Bug",
      taskDescription: "Resolve authentication issue in login module",
      dueDate: ISODate("2025-09-19"),
      status: "completed",
      assignedTo: "Eva"
    },
    {
      taskTitle: "Optimize Queries",
      taskDescription: "Improve performance of MongoDB queries",
      dueDate: ISODate("2025-09-21"),
      status: "pending",
      assignedTo: "Frank"
    },
    {
      taskTitle: "Deploy Backend",
      taskDescription: "Setup backend server on AWS",
      dueDate: ISODate("2025-09-23"),
      status: "in-progress",
      assignedTo: "Grace"
    },
    {
      taskTitle: "UI Testing",
      taskDescription: "Conduct usability testing with sample users",
      dueDate: ISODate("2025-09-28"),
      status: "pending",
      assignedTo: "Henry"
    },
    {
      taskTitle: "Write Blog Post",
      taskDescription: "Draft technical blog post for product launch",
      dueDate: ISODate("2025-09-29"),
      status: "completed",
      assignedTo: "Ivy"
    },
    // 👉 Add ~20 more similar dummy tasks with varied fields
  ]);