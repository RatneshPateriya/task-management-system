import { Task } from "@/types/task.types";
import TaskCard from "./TaskCard";

export default function TaskList({
  tasks,
  reload,
}: {
  tasks: Task[];
  reload: () => void;
}) {
  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} reload={reload} />
      ))}
    </div>
  );
}