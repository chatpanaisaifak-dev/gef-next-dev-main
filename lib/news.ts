export interface NewsItem {
    slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
}

export const newsItems: NewsItem[] = [
  {
    slug: 'gef-opening',
    category: 'กิจกรรม GEF',
    date: '10 กันยายน 2026',
    title: 'GEF เปิดตัวเครื่องปั่นเชิงพาณิชย์รุ่นใหม่',
    excerpt:
      'ยกระดับประสิทธิภาพการทำงานของร้านเครื่องดื่มด้วยเครื่องปั่นที่ออกแบบมาเพื่อการใช้งานต่อเนื่อง',
    image: '/media/image/Exhibition-News1.JPG',
    content: [
      'GEF เปิดตัวเครื่องปั่นเชิงพาณิชย์รุ่นใหม่ที่ออกแบบมาสำหรับร้านกาแฟ คาเฟ่ และธุรกิจเครื่องดื่ม',
      'เครื่องรุ่นใหม่นี้มาพร้อมมอเตอร์ประสิทธิภาพสูง ระบบลดเสียงรบกวน และฟังก์ชันที่ช่วยให้ทำงานหน้าบาร์ได้รวดเร็วขึ้น',
      'ผู้สนใจสามารถติดต่อทีมงาน GEF เพื่อขอข้อมูลเพิ่มเติมหรือทดลองใช้สินค้าได้ที่สาขาชลบุรีและพัทยา',
    ],
  },
/*{
    id: 'maintenance-guide',
    category: 'ความรู้',
    date: '10 พฤศจิกายน 2026',
    title: 'วิธีดูแลเครื่องปั่นให้พร้อมใช้งานทุกวัน',
    excerpt:
      'รวมคำแนะนำการทำความสะอาด การตรวจสอบใบมีด และการดูแลมอเตอร์ให้ใช้งานได้ยาวนาน',
    image: '/media/image/news-maintenance.jpg',
    href: '/contact',
  },
  {
    id: 'a9plus-update',
    category: 'สินค้าใหม่',
    date: '5 พฤศจิกายน 2026',
    title: 'ทำความรู้จัก GEF A9 PLUS',
    excerpt:
      'เครื่องปั่นประสิทธิภาพสูง พร้อมระบบควบคุมที่ช่วยให้ร้านปรับสูตรเครื่องดื่มได้อย่างแม่นยำ',
    image: '/media/image/news-a9plus.jpg',
    href: '/#product-a9plus',
  },*/
];