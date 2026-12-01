import React from 'react';

function TodoItem({ todo, showDeleteBtn, onToggle, onDelete }) {
  // Quy đổi trạng thái: active = false nghĩa là công việc đã hoàn thành (isCompleted = true)
  const isCompleted = !todo.active;

  return (
    <div className="flex items-center justify-between">
      {/* Thẻ label bọc cả checkbox và chữ giúp bấm vào chữ cũng tick được */}
      <label className="flex items-center gap-[10px] cursor-pointer select-none">
        <input
          type="checkbox"
          checked={isCompleted}              // Tick xanh khi isCompleted = true
          onChange={() => onToggle(todo.id)} // Đảo trạng thái active khi click
          className="w-6 h-6 rounded-[4px] border border-[#828282] accent-[#2F80ED] cursor-pointer"
        />

        {/* Gạch ngang chữ (line-through) nếu công việc đã hoàn thành */}
        <span
          className={`font-medium text-[18px] ${
            isCompleted ? 'line-through text-[#333333]' : 'text-black'
          }`}
        >
          {todo.text}
        </span>
      </label>

      {/* Nút thùng rác xóa lẻ: Chỉ hiển thị khi đang ở tab Completed */}
      {showDeleteBtn && (
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          title="Delete task"
          className="text-[#BDBDBD] hover:text-[#EB5757] p-1 transition-colors cursor-pointer"
        >
          <svg
            width="18"
            height="18"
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
        </button>
      )}
    </div>
  );
}

export default TodoItem;