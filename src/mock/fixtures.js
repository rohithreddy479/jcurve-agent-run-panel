export const events = [
  {
    type: "run_started",
    query: "Compare Apple vs Microsoft R&D"
  },

  {
    type: "agent_thought",
    thought: "Breaking into Apple, Microsoft, Google analysis..."
  },

  // Task 1
  {
    type: "task_spawned",
    task_id: "t1",
    label: "Fetch Apple Data",
    agent: "fetcher",
    parallel_group: null
  },
  { type: "task_update", task_id: "t1", status: "running" },
  {
    type: "partial_output",
    task_id: "t1",
    content: "Fetching Apple data...",
    is_final: false
  },
  { type: "task_update", task_id: "t1", status: "complete" },

  // Parallel tasks
  {
    type: "task_spawned",
    task_id: "t2",
    label: "Fetch Microsoft Data",
    agent: "fetcher",
    parallel_group: "group1"
  },
  {
    type: "task_spawned",
    task_id: "t3",
    label: "Fetch Google Data",
    agent: "fetcher",
    parallel_group: "group1"
  },
  {
    type: "task_spawned",
    task_id: "t4",
    label: "Fetch Meta Data",
    agent: "fetcher",
    parallel_group: "group1"
  },

  { type: "task_update", task_id: "t2", status: "running" },
  { type: "task_update", task_id: "t3", status: "running" },
  { type: "task_update", task_id: "t4", status: "running" },

  // Failure + retry + cancel
  { type: "task_update", task_id: "t4", status: "failed" },
  { type: "task_update", task_id: "t4", status: "running" },
  { type: "task_update", task_id: "t4", status: "cancelled" },

  { type: "task_update", task_id: "t2", status: "complete" },
  { type: "task_update", task_id: "t3", status: "complete" },

  {
    type: "run_complete",
    output: "Apple growing faster than peers overall"
  }
];