import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { newsItems } from '@/lib/news';
import './news-detail.css';

export function generateStaticParams() {
  return newsItems.map((item) => ({
    slug: item.slug,
  }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const news = newsItems.find((item) => item.slug === slug);

  if (!news) {
    notFound();
  }

  return (
    <main className="news-detail-page">
      <div className="container news-detail-container">
        <Link href="/#news" className="news-back">
          ← กลับไปหน้าข่าวสาร
        </Link>

        <article className="news-detail">
          <header className="news-detail-header">
            <p className="news-detail-category">{news.category}</p>

            <h1>{news.title}</h1>

            <time dateTime={news.date}>{news.date}</time>
          </header>

          <div className="news-detail-image">
            <Image
              src={news.image}
              alt={news.title}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 900px"
            />
          </div>

          <div className="news-detail-content">
            {news.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="news-detail-footer">
            <Link href="/contact" className="btn btn-solid">
              ติดต่อสอบถามข้อมูล
            </Link>

            <Link href="/#news" className="btn btn-line">
              ดูข่าวสารอื่น
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}