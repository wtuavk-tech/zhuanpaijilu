import React from 'react';

interface FilterBarProps {
    onClose?: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ onClose }) => {
  return (
    <div className="bg-white p-4 rounded-sm border border-gray-200 mb-3 shadow-sm">
      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
            
            {/* 订单号/手机号 */}
            <div className="flex items-center gap-2">
                <label className="whitespace-nowrap">订单号/手机号</label>
                <input 
                    type="text" 
                    placeholder="请输入内容" 
                    className="border border-gray-300 rounded px-3 py-1.5 w-48 focus:outline-none focus:border-blue-500 placeholder-gray-300"
                />
            </div>

            {/* 操作人员 */}
            <div className="flex items-center gap-2">
                <label className="whitespace-nowrap">操作人员</label>
                <input 
                    type="text" 
                    placeholder="请输入内容" 
                    className="border border-gray-300 rounded px-3 py-1.5 w-48 focus:outline-none focus:border-blue-500 placeholder-gray-300"
                />
            </div>

            {/* 转给人 */}
            <div className="flex items-center gap-2">
                <label className="whitespace-nowrap">转给人</label>
                <input 
                    type="text" 
                    placeholder="请输入内容" 
                    className="border border-gray-300 rounded px-3 py-1.5 w-48 focus:outline-none focus:border-blue-500 placeholder-gray-300"
                />
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2">
                <button className="bg-[#1890FF] hover:bg-[#096DD9] text-white px-4 py-1.5 rounded flex items-center justify-center transition-colors min-w-[60px]">
                    搜索
                </button>
                <button className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-600 px-4 py-1.5 rounded flex items-center justify-center transition-colors min-w-[60px]">
                    重置
                </button>
            </div>
      </div>
    </div>
  );
};