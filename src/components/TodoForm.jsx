import React, { useState } from 'react';

function TodoForm({ onAddTodo }) {
  // State lưu nội dung người dùng đang gõ vào ô input
  const [inputValue, setInputValue] = useState('');

  // Xử lý sự kiện khi bấm nút Add hoặc nhấn phím Enter
  const handleSubmit = (e) => {
    e.preventDefault(); // Ngăn trình duyệt tải lại trang mặc định của thẻ <form>

    // Bỏ qua nếu người dùng chỉ nhập khoảng trắng hoặc để trống
    if (!inputValue.trim()) return;

    onAddTodo(inputValue); // Truyền dữ liệu lên App.jsx để thêm vào danh sách
    setInputValue('');     // Xóa trắng ô input sau khi thêm thành công
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-[25px] mb-8">
      <input
        type="text"
        placeholder="add details"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="flex-1 h-[56px] px-4 border border-[#BDBDBD] rounded-[12px] text-[14px] text-[#333333] placeholder-[#828282] focus:outline-none focus:border-[#2F80ED]"
      />
      <button
        type="submit"
        className="w-[109px] h-[56px] bg-[#2F80ED] hover:bg-[#1c6dd0] text-white font-semibold text-[14px] rounded-[12px] shadow-[0_2px_6px_rgba(127,177,243,0.4)] transition-colors cursor-pointer"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;