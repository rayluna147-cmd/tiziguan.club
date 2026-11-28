import Link from 'next/link';
import { SITE } from '@/lib/site';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.colophonGrid}>
          <div>
            <div className={styles.colTitle}>COLOPHON · 版权页</div>
            <div className={styles.brandMark}>{SITE.name} · {SITE.englishName}</div>
            <p className={styles.desc}>
              面向中文用户的网络工具独立出版物。以纸本档案与编辑部核查方式，整理机场推荐、梯子推荐、AI使用教程、客户端配置与网络故障排查指南。
            </p>
            <p className={styles.desc}>{SITE.affiliateDisclosure}</p>
          </div>

          <div>
            <div className={styles.colTitle}>CORE PILLARS · 双核心</div>
            <ul className={styles.linkList}>
              <li><Link href="/jichang-tuijian/">01 机场推荐核心指南</Link></li>
              <li><Link href="/tizi-tuijian/">02 梯子推荐核心指南</Link></li>
              <li><Link href="/jichang-paihang/">机场排行榜</Link></li>
              <li><Link href="/jichang-daquan/">机场大全与导航</Link></li>
              <li><Link href="/brands/">29家品牌档案库</Link></li>
              <li><Link href="/reviews/">6家重点品牌评测</Link></li>
            </ul>
          </div>

          <div>
            <div className={styles.colTitle}>KNOWLEDGE · 知识库</div>
            <ul className={styles.linkList}>
              <li><Link href="/jichang-baike/">机场百科</Link></li>
              <li><Link href="/tizi-baike/">梯子百科</Link></li>
              <li><Link href="/ai-jiaocheng/">AI使用教程</Link></li>
              <li><Link href="/clients/">客户端知识库</Link></li>
              <li><Link href="/troubleshooting/">故障排查中心</Link></li>
              <li><Link href="/pricing/">套餐价格研究</Link></li>
              <li><Link href="/compare/">比较中心</Link></li>
              <li><Link href="/network-knowledge/">网络基础知识</Link></li>
            </ul>
          </div>

          <div>
            <div className={styles.colTitle}>EDITORIAL · 出版规范</div>
            <ul className={styles.linkList}>
              <li><Link href="/about/">关于梯子馆</Link></li>
              <li><Link href="/methodology/">推荐和评测方法</Link></li>
              <li><Link href="/disclosure/">商业合作披露</Link></li>
              <li><Link href="/privacy/">隐私政策</Link></li>
              <li><Link href="/terms/">使用条款</Link></li>
              <li><Link href="/contact/">联系方式与内容更正</Link></li>
              <li><a href="/rss.xml">RSS 订阅源</a></li>
              <li><a href="/sitemap.xml">Sitemap 网站地图</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span>© 2026 {SITE.name} ({SITE.domain}) · {SITE.issue}</span>
          <span>PRINTED DIGITALLY IN XEROX EDITION · 非品牌官方站点</span>
        </div>
      </div>
    </footer>
  );
}
