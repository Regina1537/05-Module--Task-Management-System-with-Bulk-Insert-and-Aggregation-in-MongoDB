db.tasks.aggregate([
    {
      $group: {
        _id: "$status",
        totalTasks: { $sum: 1 }
      }
    }
  ]);

  [
    { _id: "pending", totalTasks: 12 },
    { _id: "in-progress", totalTasks: 10 },
    { _id: "completed", totalTasks: 8 }
  ]