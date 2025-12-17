export interface OrderEntry {
  id: number;
  orderNo: string;           // 订单号
  createTime: string;        // 创建时间
  phone: string;             // 手机号
  operator: string;          // 操作人员
  transferTo: string;        // 转给人
  remark: string;            // 备注
  creator: string;           // 创建人
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalItems: number;
}