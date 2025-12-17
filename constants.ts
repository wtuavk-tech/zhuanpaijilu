import { OrderEntry } from './types';

// Populated with random mock data for the new requirement
export const MOCK_DATA: OrderEntry[] = Array.from({ length: 15 }).map((_, index) => ({
  id: index + 1,
  orderNo: `DD${20251217}${String(index + 1).padStart(4, '0')}`,
  createTime: '2025-12-17 14:30:00',
  phone: `138${Math.floor(Math.random() * 90000000 + 10000000)}`,
  operator: ['张三', '李四', '王五'][index % 3],
  transferTo: ['赵六', '钱七', '孙八'][index % 3],
  remark: index % 2 === 0 ? '客户催单' : '正常流转',
  creator: `创建人${String.fromCharCode(65 + (index % 5))}`,
}));