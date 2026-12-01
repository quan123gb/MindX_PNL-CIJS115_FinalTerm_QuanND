import React from 'react'
// Cấu hình danh sách 3 tab cố định
const TABS = [
    {id: 'all', label:'All'},
    {id: 'active', label:'Active'},
    {id: 'completed', label:'Completed'},   
];
function TabBar  ({currentTab, onTabChange})  {
  return (
    <div className="flex justify-around border-b border-[#BDBDBD] mb-[18px]">
        {TABS.map((tab) => {
            // Kiểm tra xem tab  này có đang được chọn hay không
            const isActive = currentTab === tab.id;
            return(
                <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)} // Gửi id tab được bấm lên App.jsx
                className="relative py-[15px] px-6 font-semibold text-[14px] text-[#333333] cursor-pointer focus:outline-none"
                >
                    {tab.label}
                    {/* Gạch chân tab đang chọn */}
                     {/* Thanh gạch chân màu xanh dương chỉ xuất hiện dưới tab đang chọn */}
                     {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[89px] h-[4px] bg-[#2F80ED] rounded-t-[4px]" />
            )}
                    </button>
            )
        })}
    </div>
  )
}

export default TabBar