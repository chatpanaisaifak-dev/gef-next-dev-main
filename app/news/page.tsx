import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { newsItems } from '@/lib/news';
import './news-index.css';

export const metadata = {
  title: 'ข่าวสารและกิจกรรม',
  description: 'ติดตามข่าวสาร กิจกรรม และความรู้เกี่ยวกับเครื่องปั่นเชิงพาณิชย์จาก GEF Thailand',
};

export default function NewsIndexPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="news-index-page">
        <section className="news-index-hero">
          <div className="container">
            <p className="eyebrow">LATEST NEWS</p>
            <h1>ข่าวสารและ<br /><span>เรื่องราวจาก GEF</span></h1>
            <p>ติดตามข่าวสาร กิจกรรม และความรู้เกี่ยวกับเครื่องปั่นเชิงพาณิชย์ สำหรับธุรกิจเครื่องดื่ม</p>
          </div>
        </section>

        <section className="section" aria-labelledby="news-index-title">
          <div className="container">
            <div className="section-head">
              <h2 id="news-index-title">บทความล่าสุด</h2>
              <Link href="/#news" className="btn btn-line">กลับไปหน้าแรก</Link>
            </div>

            <div className="news-index-grid">
              {newsItems.map((item) => (
                <article key={item.slug} className="news-index-card">
                  <Link href={`/news/${item.slug}`} className="news-index-image" aria-label={`อ่านข่าว ${item.title}`}>
                    <Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 100vw, 33vw" />
                  </Link>
                  <div className="news-index-body">
                    <div className="news-meta"><span>{item.category}</span><time>{item.date}</time></div>
                    <h2><Link href={`/news/${item.slug}`}>{item.title}</Link></h2>
                    <p>{item.excerpt}</p>
                    <Link href={`/news/${item.slug}`} className="news-link">อ่านเพิ่มเติม <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
