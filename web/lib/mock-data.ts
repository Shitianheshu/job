// 顧客マスタ
export const mockCustomers = [
  {
    id: 'C001',
    name: '山田建設株式会社',
    kana: 'ヤマダケンセツ',
    postalCode: '150-0001',
    address: '東京都渋谷区神宮前1-1-1',
    phone: '03-1234-5678',
    email: 'info@yamada-const.co.jp',
    representative: '山田太郎',
    contactPerson: '山田次郎',
    customerType: '法人' as const,
    businessStartDate: '2020-04-01',
    creditLimit: 50000000,
    paymentTerms: '月末締め翌月末払い',
    notes: '大手建設会社。信用度高い。',
  },
  {
    id: 'C002',
    name: '鈴木ホーム',
    kana: 'スズキホーム',
    postalCode: '231-0001',
    address: '神奈川県横浜市中区太田町1-1-1',
    phone: '045-123-4567',
    email: 'contact@suzuki-home.jp',
    representative: '鈴木一郎',
    contactPerson: '鈴木花子',
    customerType: '法人' as const,
    businessStartDate: '2018-06-15',
    creditLimit: 30000000,
    paymentTerms: '月末締め翌月末払い',
    notes: '住宅専門の工務店。リピート多数。',
  },
  {
    id: 'C003',
    name: '佐藤工務店',
    kana: 'サトウコウムテン',
    postalCode: '144-0051',
    address: '東京都大田区西蒲田1-1-1',
    phone: '03-5678-9012',
    email: 'sato@sato-koumuten.com',
    representative: '佐藤健一',
    contactPerson: '佐藤美咲',
    customerType: '法人' as const,
    businessStartDate: '2019-03-20',
    creditLimit: 20000000,
    paymentTerms: '月末締め翌月末払い',
    notes: 'マンション管理組合案件多数。',
  },
  {
    id: 'C004',
    name: '田中　三郎',
    kana: 'タナカサブロウ',
    postalCode: '158-0094',
    address: '東京都世田谷区玉川1-1-1',
    phone: '090-1234-5678',
    email: 'tanaka.saburo@example.com',
    representative: '田中三郎',
    contactPerson: '田中三郎',
    customerType: '個人' as const,
    businessStartDate: '2023-05-10',
    creditLimit: 10000000,
    paymentTerms: '着工金30%、中間金40%、完成金30%',
    notes: '個人邸新築。紹介案件。',
  },
];

// 物件マスタ
export const mockProperties = [
  {
    id: 'B001',
    customerId: 'C001',
    name: '山田ビル',
    postalCode: '150-0001',
    address: '東京都渋谷区1-2-3',
    propertyType: 'オフィスビル' as const,
    structure: 'SRC造',
    floors: 8,
    totalFloorArea: 3500,
    buildYear: 1995,
    owner: '山田建設株式会社',
    notes: '築30年のオフィスビル。定期的にメンテナンス実施。',
  },
  {
    id: 'B002',
    customerId: 'C002',
    name: 'A邸（鈴木様邸）',
    postalCode: '231-0062',
    address: '神奈川県横浜市中区10-20',
    propertyType: '戸建住宅' as const,
    structure: '木造2階建',
    floors: 2,
    totalFloorArea: 150,
    buildYear: 2025,
    owner: '鈴木一郎',
    notes: '新築案件。2世帯住宅。',
  },
  {
    id: 'B003',
    customerId: 'C003',
    name: 'グリーンマンション',
    postalCode: '144-0051',
    address: '東京都大田区30-40',
    propertyType: 'マンション' as const,
    structure: 'RC造',
    floors: 10,
    totalFloorArea: 5000,
    buildYear: 2010,
    owner: 'グリーンマンション管理組合',
    notes: '総戸数50戸。大規模修繕実施中。',
  },
  {
    id: 'B004',
    customerId: 'C004',
    name: '田中邸',
    postalCode: '158-0094',
    address: '東京都世田谷区玉川1-1-1',
    propertyType: '戸建住宅' as const,
    structure: '木造2階建',
    floors: 2,
    totalFloorArea: 120,
    buildYear: 2025,
    owner: '田中三郎',
    notes: '注文住宅新築。',
  },
];

// 工事マスタ
export const mockConstructions = [
  {
    id: 'P001',
    customerId: 'C001',
    propertyId: 'B001',
    customerName: '山田建設株式会社',
    name: 'オフィスビル改修工事',
    location: '東京都渋谷区1-2-3',
    startDate: '2025-08-01',
    endDate: '2025-12-31',
    budget: 22000000,
    spent: 13200000,
    progress: 60,
    status: 'in_progress' as const,
    manager: '山本太郎',
  },
  {
    id: 'P002',
    customerId: 'C002',
    propertyId: 'B002',
    customerName: '鈴木ホーム',
    name: '戸建て住宅新築（A邸）',
    location: '神奈川県横浜市中区10-20',
    startDate: '2025-07-15',
    endDate: '2025-11-30',
    budget: 22330000,
    spent: 17864000,
    progress: 80,
    status: 'in_progress' as const,
    manager: '佐々木花子',
  },
  {
    id: 'P003',
    customerId: 'C003',
    propertyId: 'B003',
    customerName: '佐藤工務店',
    name: 'マンション外壁塗装',
    location: '東京都大田区30-40',
    startDate: '2025-09-01',
    endDate: '2025-10-31',
    budget: 5830000,
    spent: 1749000,
    progress: 30,
    status: 'in_progress' as const,
    manager: '田村一郎',
  },
];

export const mockKPIs = [
  { label: '進行中工事', value: 5, change: 2, trend: 'up' as const },
  { label: '今月売上', value: '¥48,500,000', change: 15.3, trend: 'up' as const },
  { label: '未回収金', value: '¥12,300,000', change: -8.2, trend: 'down' as const },
  { label: '見積件数', value: 12, change: 3, trend: 'up' as const },
];

// 4大原価予算・実績データ
export const mockBudgets = [
  {
    constructionId: 'P001',
    categories: [
      { category: '材料費', budget: 8800000, actual: 5280000, items: [
        { name: '鉄筋', budget: 2000000, actual: 1200000 },
        { name: 'コンクリート', budget: 3000000, actual: 1800000 },
        { name: '木材', budget: 2000000, actual: 1200000 },
        { name: 'その他材料', budget: 1800000, actual: 1080000 },
      ]},
      { category: '労務費', budget: 6600000, actual: 3960000, items: [
        { name: '大工', budget: 3000000, actual: 1800000 },
        { name: '鳶', budget: 2000000, actual: 1200000 },
        { name: 'その他職人', budget: 1600000, actual: 960000 },
      ]},
      { category: '外注費', budget: 4400000, actual: 2640000, items: [
        { name: '基礎工事', budget: 1500000, actual: 900000 },
        { name: '電気工事', budget: 1500000, actual: 900000 },
        { name: '設備工事', budget: 1400000, actual: 840000 },
      ]},
      { category: '経費', budget: 2200000, actual: 1320000, items: [
        { name: '現場管理費', budget: 1000000, actual: 600000 },
        { name: '運搬費', budget: 800000, actual: 480000 },
        { name: 'その他経費', budget: 400000, actual: 240000 },
      ]},
    ],
  },
  {
    constructionId: 'P002',
    categories: [
      { category: '材料費', budget: 8932000, actual: 7145600, items: [
        { name: '基礎材料', budget: 2500000, actual: 2000000 },
        { name: '木材', budget: 3500000, actual: 2800000 },
        { name: '建材', budget: 2932000, actual: 2345600 },
      ]},
      { category: '労務費', budget: 6699000, actual: 5359200, items: [
        { name: '大工', budget: 4000000, actual: 3200000 },
        { name: 'その他職人', budget: 2699000, actual: 2159200 },
      ]},
      { category: '外注費', budget: 4466000, actual: 3572800, items: [
        { name: '電気工事', budget: 2000000, actual: 1600000 },
        { name: '設備工事', budget: 2466000, actual: 1972800 },
      ]},
      { category: '経費', budget: 2233000, actual: 1786400, items: [
        { name: '現場管理費', budget: 1500000, actual: 1200000 },
        { name: 'その他経費', budget: 733000, actual: 586400 },
      ]},
    ],
  },
  {
    constructionId: 'P003',
    categories: [
      { category: '材料費', budget: 2332000, actual: 699600, items: [
        { name: '塗料', budget: 1500000, actual: 450000 },
        { name: '副資材', budget: 832000, actual: 249600 },
      ]},
      { category: '労務費', budget: 1749000, actual: 524700, items: [
        { name: '塗装職人', budget: 1749000, actual: 524700 },
      ]},
      { category: '外注費', budget: 1166000, actual: 349800, items: [
        { name: '足場工事', budget: 1166000, actual: 349800 },
      ]},
      { category: '経費', budget: 583000, actual: 174900, items: [
        { name: '現場管理費', budget: 400000, actual: 120000 },
        { name: '運搬費', budget: 183000, actual: 54900 },
      ]},
    ],
  },
];

// 発注データ
export const mockPurchases = [
  { id: 'PO-001', constructionId: 'P001', vendor: '山田鉄筋', item: '鉄筋D13', amount: 1200000, orderDate: '2025-08-05', deliveryDate: '2025-08-15', status: '納品済' as const },
  { id: 'PO-002', constructionId: 'P001', vendor: '田中生コン', item: 'コンクリート', amount: 1800000, orderDate: '2025-08-10', deliveryDate: '2025-08-20', status: '納品済' as const },
  { id: 'PO-003', constructionId: 'P001', vendor: '佐藤木材', item: '構造用集成材', amount: 1200000, orderDate: '2025-09-01', deliveryDate: '2025-09-10', status: '発注済' as const },
  { id: 'PO-004', constructionId: 'P002', vendor: '鈴木建材', item: '基礎材料一式', amount: 2000000, orderDate: '2025-07-20', deliveryDate: '2025-07-30', status: '納品済' as const },
  { id: 'PO-005', constructionId: 'P002', vendor: '高橋木材', item: '木材一式', amount: 2800000, orderDate: '2025-08-01', deliveryDate: '2025-08-15', status: '納品済' as const },
  { id: 'PO-006', constructionId: 'P002', vendor: '伊藤電気', item: '電気工事', amount: 1600000, orderDate: '2025-09-01', deliveryDate: '2025-10-31', status: '発注済' as const },
  { id: 'PO-007', constructionId: 'P003', vendor: '中村塗装材料', item: '外壁塗料', amount: 450000, orderDate: '2025-09-05', deliveryDate: '2025-09-15', status: '納品済' as const },
  { id: 'PO-008', constructionId: 'P003', vendor: '小林足場', item: '足場工事', amount: 349800, orderDate: '2025-09-01', deliveryDate: '2025-09-10', status: '納品済' as const },
];

// 請求データ
export const mockBillings = [
  { id: 'INV-001', constructionId: 'P001', amount: 7000000, issueDate: '2025-09-30', dueDate: '2025-10-31', status: '請求済' as const, paidAmount: 7000000, paymentDate: '2025-10-25', type: '中間金' as const },
  { id: 'INV-002', constructionId: 'P001', amount: 7000000, issueDate: '2025-10-31', dueDate: '2025-11-30', status: '請求済' as const, paidAmount: 0, paymentDate: null, type: '中間金' as const },
  { id: 'INV-003', constructionId: 'P002', amount: 7000000, issueDate: '2025-08-31', dueDate: '2025-09-30', status: '請求済' as const, paidAmount: 7000000, paymentDate: '2025-09-28', type: '中間金' as const },
  { id: 'INV-004', constructionId: 'P002', amount: 7000000, issueDate: '2025-09-30', dueDate: '2025-10-31', status: '請求済' as const, paidAmount: 7000000, paymentDate: '2025-10-20', type: '中間金' as const },
  { id: 'INV-005', constructionId: 'P002', amount: 8330000, issueDate: '2025-10-31', dueDate: '2025-11-30', status: '請求済' as const, paidAmount: 0, paymentDate: null, type: '完成金' as const },
  { id: 'INV-006', constructionId: 'P003', amount: 2915000, issueDate: '2025-10-15', dueDate: '2025-11-15', status: '未請求' as const, paidAmount: 0, paymentDate: null, type: '中間金' as const },
];

// 入金データ
export const mockPayments = [
  { id: 'PAY-001', billingId: 'INV-001', amount: 7000000, paymentDate: '2025-10-25', method: '銀行振込' as const },
  { id: 'PAY-002', billingId: 'INV-003', amount: 7000000, paymentDate: '2025-09-28', method: '銀行振込' as const },
  { id: 'PAY-003', billingId: 'INV-004', amount: 7000000, paymentDate: '2025-10-20', method: '銀行振込' as const },
];
