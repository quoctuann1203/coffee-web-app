export type Drink = {
  id: string
  name: string
  note: string
  desc: string
  price: number
  tag: string
  image: string
  category: CategoryId
}

export type CategoryId = 'truyen-thong' | 'pha-may' | 'tra' | 'banh-ngot'

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'truyen-thong', label: 'Cà phê truyền thống' },
  { id: 'pha-may', label: 'Cà phê pha máy' },
  { id: 'tra', label: 'Trà' },
  { id: 'banh-ngot', label: 'Bánh ngọt' },
]

export const drinks: Drink[] = [
  {
    id: 'caphe-sua-da',
    name: 'Cà Phê Sữa Đá',
    note: 'Đậm vị, ngọt dịu — chuẩn gu Việt',
    desc: 'Cà phê Robuta Đắk Lắk rang mộc, pha phin truyền thống, hoà cùng sữa đặc béo ngậy và đá mát lạnh. Hậu vị đậm đà, tỉnh táo cả ngày dài.',
    price: 35000,
    tag: 'Best-seller',
    image: '/images/drink-caphe.png',
    category: 'truyen-thong',
  },
  {
    id: 'bac-xiu',
    name: 'Bạc Xỉu',
    note: 'Nhiều sữa, nhẹ vị cà phê, dễ uống',
    desc: 'Phiên bản dịu dàng của cà phê sữa: nhiều sữa hơn, ít cà phê hơn. Béo thơm, ngọt thanh, hợp cho người mới bắt đầu.',
    price: 39000,
    tag: 'Cozy',
    image: '/images/drink-bacxiu.png',
    category: 'truyen-thong',
  },
  {
    id: 'oat-latte',
    name: 'Oat Milk Latte',
    note: 'Béo nhẹ từ sữa yến mạch, ít ngọt',
    desc: 'Espresso pha cùng sữa yến mạch mịn màng, tạo lớp foam mềm như nhung. Vị béo thực vật thanh nhẹ, ít ngọt, thân thiện với người ăn chay.',
    price: 49000,
    tag: 'Must Try',
    image: '/images/drink-latte.png',
    category: 'pha-may',
  },
  {
    id: 'americano',
    name: 'Americano Đá',
    note: 'Thanh sạch, nguyên bản vị espresso',
    desc: 'Hai shot espresso hoà cùng nước lạnh và đá, giữ trọn hương thơm nguyên bản. Nhẹ bụng, ít calo, đậm chất cà phê.',
    price: 45000,
    tag: 'Best-seller',
    image: '/images/drink-americano.png',
    category: 'pha-may',
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew Cam',
    note: 'Ủ lạnh 18 giờ, hậu vị cam tươi',
    desc: 'Cà phê ủ lạnh suốt 18 giờ cho vị êm dịu, ít chua gắt, kết hợp lát cam tươi tạo hậu vị sảng khoái, thơm mát.',
    price: 52000,
    tag: 'Best-seller',
    image: '/images/drink-coldbrew.png',
    category: 'pha-may',
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte Đá',
    note: 'Matcha Uji thượng hạng, thơm cốm',
    desc: 'Bột matcha Uji Nhật Bản nguyên chất đánh sánh mịn, hoà cùng sữa tươi và đá. Vị chát thanh, ngọt nhẹ, thơm hương cốm non.',
    price: 55000,
    tag: 'Must Try',
    image: '/images/drink-matcha.png',
    category: 'tra',
  },
  {
    id: 'tra-dao',
    name: 'Trà Đào Cam Sả',
    note: 'Đào giòn, cam sả thơm, giải nhiệt',
    desc: 'Trà đen ủ cùng đào miếng giòn ngọt, cam tươi và sả thơm. Chua ngọt hài hoà, cực kỳ giải nhiệt cho ngày nắng.',
    price: 48000,
    tag: 'Best-seller',
    image: '/images/drink-tradao.png',
    category: 'tra',
  },
  {
    id: 'tra-sen',
    name: 'Trà Sen Vàng',
    note: 'Thanh tao, hương sen dịu nhẹ',
    desc: 'Trà ướp hương sen tự nhiên, vị thanh tao, hậu ngọt sâu. Thưởng thức nóng hoặc đá đều tinh tế, thư giãn tâm trí.',
    price: 42000,
    tag: 'Cozy',
    image: '/images/drink-trasen.png',
    category: 'tra',
  },
  {
    id: 'cacao-nong',
    name: 'Cacao Nóng',
    note: 'Cacao nguyên chất Đắk Lắk, ấm áp',
    desc: 'Cacao nguyên chất Đắk Lắk đun nóng cùng sữa tươi, phủ lớp bột cacao mịn. Vị đắng nhẹ, ngọt ấm, dỗ dành mọi giác quan.',
    price: 45000,
    tag: 'Cozy',
    image: '/images/drink-cacao.png',
    category: 'pha-may',
  },
  {
    id: 'croissant-bo',
    name: 'Croissant Bơ',
    note: 'Lớp vỏ giòn rụm, thơm bơ Pháp',
    desc: 'Bánh sừng bò nướng vàng ươm với hàng chục lớp vỏ giòn tan, thơm lừng bơ Pháp. Hoàn hảo khi nhâm nhi cùng ly cà phê sáng.',
    price: 38000,
    tag: 'Must Try',
    image: '/images/cake-croissant.png',
    category: 'banh-ngot',
  },
  {
    id: 'tiramisu',
    name: 'Tiramisu',
    note: 'Béo mềm, thơm cà phê và cacao',
    desc: 'Lớp kem mascarpone béo mịn xen kẽ bánh thấm cà phê, phủ bột cacao đắng nhẹ. Món tráng miệng Ý kinh điển, tan ngay trong miệng.',
    price: 55000,
    tag: 'Best-seller',
    image: '/images/cake-tiramisu.png',
    category: 'banh-ngot',
  },
]

export function getDrink(id: string) {
  return drinks.find((d) => d.id === id)
}

export function formatVnd(value: number) {
  return value.toLocaleString('vi-VN') + 'đ'
}

// Customization options for the product detail page
export const sizeOptions = [
  { id: 'S', label: 'Size S', extra: 0 },
  { id: 'M', label: 'Size M', extra: 10000 },
  { id: 'L', label: 'Size L', extra: 18000 },
]

export const sugarOptions = ['0%', '30%', '50%', '100%']
export const iceOptions = ['Không đá', 'Ít đá', 'Bình thường', 'Nhiều đá']

export const toppingOptions = [
  { id: 'tran-chau', label: 'Trân châu đường đen', extra: 10000 },
  { id: 'kem-cheese', label: 'Kem cheese', extra: 12000 },
  { id: 'shot-espresso', label: 'Thêm shot espresso', extra: 8000 },
  { id: 'thach-cafe', label: 'Thạch cà phê', extra: 9000 },
]
