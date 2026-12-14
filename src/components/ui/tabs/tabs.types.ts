export interface TabItem {
  id: string;
  label: string;
  content: string;
}

export interface TabsProps {
  id: string;
  tabs: TabItem[];
  label?: string;
  defaultIndex?: number;
  class?: string;
}
