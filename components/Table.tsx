import React from 'react';
import { OrderEntry } from '../types';
import { ArrowUpDown } from 'lucide-react';

interface TableProps {
  data: OrderEntry[];
}

export const Table: React.FC<TableProps> = ({ data }) => {
  // Helper to render sortable header
  const SortableHeader = ({ label }: { label: string }) => (
    <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
      {label}
      <ArrowUpDown className="w-3 h-3 text-gray-400" />
    </div>
  );

  return (
    <div className="bg-white rounded-sm shadow-sm overflow-hidden border border-gray-200 min-h-[500px] flex flex-col">
      <div className="overflow-x-auto flex-1 pb-4">
        <table className="min-w-full divide-y divide-gray-200 text-sm text-gray-600">
          <thead className="bg-[#f7f8fa]">
            <tr>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100 w-16">序号</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100"><SortableHeader label="订单号" /></th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100"><SortableHeader label="创建时间" /></th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100"><SortableHeader label="手机号" /></th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100"><SortableHeader label="操作人员" /></th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100"><SortableHeader label="转给人" /></th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100"><SortableHeader label="备注" /></th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap"><SortableHeader label="创建人" /></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.length > 0 ? (
              data.map((row, index) => (
                <tr key={row.id} className={`${index % 2 !== 0 ? 'bg-blue-50' : 'bg-white'} hover:bg-blue-100 transition-colors`}>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.id}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.orderNo}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.createTime}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.phone}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.operator}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.transferTo}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap text-gray-500">{row.remark}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{row.creator}</td>
                </tr>
              ))
            ) : (
                <tr>
                    <td colSpan={8} className="h-96 text-center">
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <span>暂无数据</span>
                        </div>
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};