import React from 'react';
import TodoItem from './TodoItem';

function TodoList({
  todos,
  currentTab,
  onToggleTodo,
  onDeleteTodo,
  onDeleteAllCompleted,
}) {
  // Kiểm tra xem người dùng có đang đứng ở tab 'completed' hay không
  const isCompletedTab = currentTab === 'completed';

  return (
    <div>
      {/* Khu vực render danh sách các TodoItem */}
      <div className="flex flex-col gap-6">
        {todos.length === 0 ? (
          <p className="text-center text-[#828282] text-[14px] mt-4">
            No tasks found.
          </p>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              showDeleteBtn={isCompletedTab} // Chỉ bật nút xóa lẻ ở tab Completed
              onToggle={onToggleTodo}
              onDelete={onDeleteTodo}
            />
          ))
        )}
      </div>

      {/* Nút "delete all": Chỉ hiện ở tab Completed và khi có ít nhất 1 task đã xong */}
      {isCompletedTab && todos.length > 0 && (
        <div className="flex justify-end mt-9">
          <button
            type="button"
            onClick={onDeleteAllCompleted}
            className="flex items-center justify-center gap-1.5 w-[124px] h-[40px] bg-[#EB5757] hover:bg-[#d64545] text-white font-semibold text-[12px] rounded-[4px] transition-colors cursor-pointer"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            delete all
          </button>
        </div>
      )}
    </div>
  );
}

export default TodoList;