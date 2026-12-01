import React, { useState } from 'react';
import TabBar from './components/TabBar';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

// Dữ liệu mẫu ban đầu: active = true (đang thực hiện), active = false (đã hoàn thành)
const INITIAL_TODOS = [
  { id: 1, text: 'Do coding challenges', active: true },
  { id: 2, text: 'Do coding challenges', active: true },
  { id: 3, text: 'Do coding challenges', active: false },
];

function App() {
  // 1. Quản lý danh sách công việc trực tiếp bằng React State (F5 sẽ reset về INITIAL_TODOS)
  const [todos, setTodos] = useState(INITIAL_TODOS);

  // 2. State lưu tab đang chọn: 'all' | 'active' | 'completed'
  const [currentTab, setCurrentTab] = useState('all');

  // [TIÊU CHÍ 3 - THÊM TASK]: Tạo task mới với trạng thái mặc định active: true
  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Dùng timestamp làm ID duy nhất
      text: text.trim(),
      active: true,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  // [TIÊU CHÍ 5 - TICK DONE]: Đảo ngược trạng thái active (true <-> false) khi bấm checkbox
  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, active: !todo.active } : todo
      )
    );
  };

  // [TIÊU CHÍ 4a - XÓA LẺ]: Lọc bỏ 1 task theo ID (chỉ dùng ở tab Completed)
  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // [TIÊU CHÍ 4b - XÓA TẤT CẢ]: Chỉ giữ lại các task đang active (xóa sạch task completed)
  const handleDeleteAllCompleted = () => {
    setTodos((prev) => prev.filter((todo) => todo.active === true));
  };

  // [TIÊU CHÍ 2 - LỌC THEO TAB]: Trả về danh sách task tương ứng với tab hiện tại
  const filteredTodos = todos.filter((todo) => {
    if (currentTab === 'active') return todo.active === true;       // Tab Active: chỉ lấy active = true
    if (currentTab === 'completed') return todo.active === false;   // Tab Completed: chỉ lấy active = false
    return true;                                                    // Tab All: lấy toàn bộ
  });

  return (
    <div className="min-h-screen bg-white text-[#333333] py-8 px-4 font-sans">
      <div className="max-w-[608px] mx-auto">
        {/* Tiêu đề ứng dụng */}
        <h1 className="text-[36px] font-bold text-center tracking-[-0.045em] text-[#333333] mb-10">
          #todo
        </h1>

        {/* Thanh chuyển đổi qua lại 3 tab */}
        <TabBar currentTab={currentTab} onTabChange={setCurrentTab} />

        {/* Điều kiện hiển thị Form: Chỉ cho phép thêm task ở tab 'all' và 'active' */}
        {(currentTab === 'all' || currentTab === 'active') && (
          <TodoForm onAddTodo={handleAddTodo} />
        )}

        {/* Khu vực hiển thị danh sách công việc đã lọc */}
        <TodoList
          todos={filteredTodos}
          currentTab={currentTab}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
          onDeleteAllCompleted={handleDeleteAllCompleted}
        />
      </div>
    </div>
  );
}
export default App;