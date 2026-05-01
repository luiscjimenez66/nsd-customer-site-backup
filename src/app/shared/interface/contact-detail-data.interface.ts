export interface ContactDetailData {
    id: number;
    title: string;
    icon: string;
    value: string;
    details?: string;
    list?: boolean;
    listDetails? : listData[]
}

export interface listData {
    data: string;
  }