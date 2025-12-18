export type RecordData = {
  id : number;
  title : string;
  amount : number;
  date : string;
  memo : string;
}

export const records : RecordData []= [
  { id: 1, 
    title: "食費", 
    amount: -1800, 
    date: "2024-12-01", 
    memo: "ランチ" },

  { id: 2, 
    title: "給料", 
    amount: 250000, 
    date: "2024-12-25", 
    memo: "11月分" },

  { id: 3, 
    title: "日用品", 
    amount: -800, 
    date: "2024-12-02", 
    memo: "歯磨き粉" },
];
