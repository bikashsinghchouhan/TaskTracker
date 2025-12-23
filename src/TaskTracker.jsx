import { useState } from "react";

const initialTasks = [
    { id: 1, text: "Design UI layout", completed: false },
    { id: 2, text: "Setup Tailwind CSS", completed: false },
    { id: 3, text: "Create task logic", completed: false },
    { id: 4, text: "Add progress tracker", completed: false },
    { id: 5, text: "Test & deploy app", completed: false },
];

function TaskTracker() {
    const [tasks, setTasks] = useState(initialTasks);

    const toggleTask = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    };

    const completedCount = tasks.filter(t => t.completed).length;
    const progress = Math.round((completedCount / tasks.length) * 100);

    return (
        <div className="w-full max-w-md p-6 rounded-2xl 
      bg-white/50 backdrop-blur-xl border-white/70 
 border 
      shadow-xl shadow-black/20">

            {/* Title */}
            <h2 className="text-2xl font-semibold text-black mb-4 text-center">
                🚀 Task Tracker
            </h2>

            {/* Progress Bar */}
            <div className="mb-6">
                <div className="flex justify-between text-sm  text-black mb-1">
                    <span>Progress</span>
                    <span>{progress}%</span>
                </div>

                <div className="w-full h-3 rounded-full bg-red-100">
                    <div
                        className="h-full rounded-full  bg-gradient-to-r
                         from-rose-400 via-amber-300 to-emerald-400  transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Task List */}
            <div className="space-y-3">
                {tasks.map((task) => (
                    <label
                        key={task.id}
                        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer
              bg-black/10 hover:bg-black/20 transition
              ${task.completed ? "text-gray-700" : "text-black"}`}
                    >
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                            className="w-5 h-5 accent-green-800 cursor-pointer"
                        />
                        {task.text}
                    </label>
                ))}
            </div>

            {/* Footer */}
            {/* Progress Message */}
            {completedCount > 0 && (
                <p className={`mt-4 text-center font-semibold transition-all duration-300
                       ${progress === 100 ? "text-green-600 animate-pulse"  : progress >= 75  ? "text-purple-600"
                                : progress >= 40  ? "text-blue-600" : "text-emerald-600"     }   `}     >


                      {progress === 100
                        ? "🎉 All tasks completed!"
                        : completedCount === 1
                            ? " Great start! Keep going"
                            : completedCount === tasks.length - 1
                                ? "🔥 Almost there! Just one task left"
                                : "You're doing great, add more tasks!"}
                </p>
            )}

        </div>
    );
}

export default TaskTracker;
