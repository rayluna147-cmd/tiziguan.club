import Link from 'next/link';
import { HOME_INDEX_ITEMS, SITE } from '@/lib/site';
import { getPriorityBrands, ALL_BRANDS } from '@/lib/brands';
import { getAllArticles, getSectionArticles } from '@/lib/content';
import styles from './page.module.css';

export default function HomePage() {
  const priorityBrands = getPriorityBrands();
  const troubleshooting = getSectionArticles('troubleshooting').slice(0, 6);
  const latestArticles = getAllArticles().slice(0, 8);

  return (
    <div>
      {/* 01. THE COVER */}
      <section className={styles.coverSection}>
        <div className="container">
          <div className={styles.coverMetaBar}>
            <span>TIZIGUAN CLUB</span>
            <span>ISSUE 001</span>
            <span>NETWORK FIELD GUIDE</span>
            <span>2026 EDITION</span>
          </div>

          <div className={styles.coverMasthead}>
            <h1 className={`${styles.megaTitle} ink-misreg`}>梯子馆</h1>
            <div className={styles.subDeck}>
              <p className={styles.subTitle}>
                网络工具与连接方式图鉴 · <span className="mark-highlight">独立出版物编辑版</span>
              </p>
              <span className="editorial-note">
                “不虚构测速，不冒充官方，用纸本档案的严谨记录网络工具。”
              </span>
            </div>
          </div>

          {/* Dual Core Overlapping Printed Covers — 100% Equal Visual Priority */}
          <div className={styles.dualCoverGrid}>
            <div className={`${styles.pillarCover} ${styles.pillarRed}`}>
              <div>
                <span className={`${styles.pillarStamp} ${styles.pillarStampRed}`}>
                  CORE PILLAR 01 · 机场推荐
                </span>
                <h2 className={`${styles.pillarTitle} ink-misreg`}>机场推荐</h2>
                <p className={styles.pillarDesc}>
                  面向有明确流量、预算与线路需求的中文用户：完整收录 6 家重点推广品牌参数对比、29 家品牌档案索引、月付/年付单价拆解与跑路避坑核查清单。
                </p>
                <div className={styles.pillarTags}>
                  <span className={styles.tag}>机场排行</span>
                  <span className={styles.tag}>套餐价格</span>
                  <span className={styles.tag}>29家品牌档案</span>
                  <span className={styles.tag}>IPLC / BGP 科普</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link href="/jichang-tuijian/" className="stamp-btn stamp-btn-red">
                  进入机场推荐核心指南 →
                </Link>
                <Link href="/jichang-paihang/" className="stamp-btn">
                  查看排行榜
                </Link>
              </div>
            </div>

            <div className={`${styles.pillarCover} ${styles.pillarBlue}`}>
              <div>
                <span className={`${styles.pillarStamp} ${styles.pillarStampBlue}`}>
                  CORE PILLAR 02 · 梯子推荐
                </span>
                <h2 className={`${styles.pillarTitle} ink-misreg`}>梯子推荐</h2>
                <p className={styles.pillarDesc}>
                  从零入门到全平台客户端实操：覆盖电脑梯子、手机梯子、免费梯子风险辨析、VPN 与机场区别，以及 Windows / Mac / Android / iOS 客户端配置流程。
                </p>
                <div className={styles.pillarTags}>
                  <span className={styles.tag}>电脑梯子</span>
                  <span className={styles.tag}>手机梯子</span>
                  <span className={styles.tag}>VPN 对比</span>
                  <span className={styles.tag}>Clash / 小火箭</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link href="/tizi-tuijian/" className="stamp-btn stamp-btn-blue">
                  进入梯子推荐核心指南 →
                </Link>
                <Link href="/clients/" className="stamp-btn">
                  客户端知识库
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. THE INDEX */}
      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.sectionCode}>SECTION 02 · THE INDEX</div>
              <h2 className={styles.sectionTitle}>出版物总目录索引</h2>
            </div>
            <span className="mono-label">10 CHAPTERS · STATIC ARCHIVE</span>
          </div>

          <div className={styles.indexGrid}>
            {HOME_INDEX_ITEMS.map((item) => (
              <Link key={item.num} href={item.href} className={styles.indexRow}>
                <div className={styles.indexLeft}>
                  <span className={styles.indexNum}>{item.num}</span>
                  <div>
                    <div className={styles.indexName}>{item.title}</div>
                    <div className={styles.indexSub}>{item.sub}</div>
                  </div>
                </div>
                <span className={styles.indexPage}>{item.page}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 03. FEATURED STORIES */}
      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.sectionCode}>SECTION 03 · FEATURED STORIES</div>
              <h2 className={styles.sectionTitle}>编辑部精选专题</h2>
            </div>
            <Link href="/journal/" className="mono-label" style={{ textDecoration: 'underline' }}>
              全部刊物文章 →
            </Link>
          </div>

          <div className={styles.featuredSpread}>
            <div className={styles.leadStory}>
              <div>
                <span className="mono-label" style={{ color: 'var(--highlighter)' }}>
                  COVER FEATURE · 深度对比
                </span>
                <h3>机场和VPN区别是什么？架构、协议、隐私与年度成本全面拆解</h3>
                <p>
                  许多新手在搜索“梯子推荐”与“机场推荐”时容易混淆商业 VPN 与代理机场。本文从加密隧道、分流规则、客户端生态与真实月付成本四个维度给出清晰边界。
                </p>
              </div>
              <div>
                <Link href="/compare/jichang-vs-vpn/" className="stamp-btn" style={{ background: 'var(--highlighter)' }}>
                  阅读封面长文 →
                </Link>
              </div>
            </div>

            <div className={styles.sideStories}>
              <div className={styles.sideStoryCard}>
                <div className="mono-label" style={{ color: 'var(--riso-red)' }}>FIELD GUIDE · 避坑核查</div>
                <h3 style={{ margin: '8px 0' }}>
                  <Link href="/jichang-baike/jichang-paolu-panduan/">
                    机场跑路怎么判断？评估机场是否靠谱的 7 项观察指标
                  </Link>
                </h3>
                <p style={{ margin: 0, fontSize: '0.92rem' }}>
                  为什么月付优先于年付？如何识破过度承诺“绝对不限速”与虚假专线宣传。
                </p>
              </div>

              <div className={styles.sideStoryCard}>
                <div className="mono-label" style={{ color: 'var(--riso-blue)' }}>NETWORK TECH · 线路原理</div>
                <h3 style={{ margin: '8px 0' }}>
                  <Link href="/network-knowledge/yuansheng-jiakuan-zhuzhai-ip/">
                    原生IP、家宽IP与住宅IP有什么区别？别再被营销词混淆
                  </Link>
                </h3>
                <p style={{ margin: 0, fontSize: '0.92rem' }}>
                  理清数据中心广播 IP、原生注册 IP 与家庭宽带出口在 AI 与流媒体风控中的差异。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. THE BRAND FILES */}
      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.sectionCode}>SECTION 04 · THE BRAND FILES</div>
              <h2 className={styles.sectionTitle}>重点推广品牌档案（共收录 {ALL_BRANDS.length} 家）</h2>
            </div>
            <Link href="/brands/" className="stamp-btn">
              浏览全部 29 家品牌档案 →
            </Link>
          </div>

          <div className="affiliate-disclosure">{SITE.affiliateDisclosure}</div>

          <div className={styles.brandStripList}>
            {priorityBrands.map((b) => {
              const p = b.plans[0];
              return (
                <div key={b.slug} className={styles.brandStrip}>
                  <span className="mono-label" style={{ fontWeight: 800, color: 'var(--riso-red)' }}>
                    NO.0{b.editorialRank} · {b.archiveCode}
                  </span>
                  <div>
                    <strong style={{ fontSize: '1.15rem' }}>
                      <Link href={`/brands/${b.slug}/`}>{b.name}</Link>
                    </strong>
                    <div className="mono-label" style={{ color: '#555248' }}>{b.englishName} · {b.category}</div>
                  </div>
                  <div className="mono-label">
                    月付折前 <strong>¥{p?.originalPriceCNY}</strong> · <strong>{p?.trafficGB}GB</strong>（¥{p?.pricePerGB.toFixed(2)}/GB）
                  </div>
                  <div className="mono-label">
                    优惠码：<strong style={{ color: 'var(--riso-red)' }}>{b.promoCode}</strong>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <Link href={`/reviews/${b.slug}/`} className="stamp-btn" style={{ padding: '5px 10px', fontSize: '0.76rem' }}>
                      独立评测
                    </Link>
                    {b.affiliateUrl && (
                      <a
                        href={b.affiliateUrl}
                        target="_blank"
                        rel="nofollow sponsored noopener"
                        className="stamp-btn stamp-btn-red"
                        style={{ padding: '5px 10px', fontSize: '0.76rem' }}
                      >
                        推广入口 ↗
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05. AI FIELD NOTES */}
      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.sectionCode}>SECTION 05 · AI FIELD NOTES</div>
              <h2 className={styles.sectionTitle}>AI 使用教程独立专栏</h2>
            </div>
            <Link href="/ai-jiaocheng/" className="stamp-btn stamp-btn-blue">
              进入 AI 教程中心 →
            </Link>
          </div>

          <div className={styles.aiGrid}>
            <div className={styles.aiColumn}>
              <span className="mono-label" style={{ color: 'var(--riso-red)' }}>TRACK A · OPENAI</span>
              <h3 style={{ margin: 0 }}>ChatGPT 专题</h3>
              <ul style={{ margin: 0, paddingLeft: '1.1rem', lineHeight: 1.9 }}>
                <li><Link href="/ai-jiaocheng/chatgpt-xinshou-jiaocheng/">ChatGPT 新手教程与基础使用</Link></li>
                <li><Link href="/ai-jiaocheng/chatgpt-tishici-rumen/">ChatGPT 提示词入门与结构化框架</Link></li>
                <li><Link href="/ai-jiaocheng/chatgpt-wenjian-shuju/">文件上传、数据分析与联网搜索</Link></li>
                <li><Link href="/ai-jiaocheng/chatgpt-bangong-biancheng/">ChatGPT 办公效率与编程辅助</Link></li>
              </ul>
            </div>

            <div className={styles.aiColumn}>
              <span className="mono-label" style={{ color: 'var(--riso-blue)' }}>TRACK B · ANTHROPIC</span>
              <h3 style={{ margin: 0 }}>Claude 专题</h3>
              <ul style={{ margin: 0, paddingLeft: '1.1rem', lineHeight: 1.9 }}>
                <li><Link href="/ai-jiaocheng/claude-xinshou-jiaocheng/">Claude 新手教程：文档分析与写作</Link></li>
                <li><Link href="/ai-jiaocheng/claude-daima-gongzuoliu/">Claude 代码辅助与项目工作流</Link></li>
                <li><Link href="/ai-jiaocheng/claude-vs-chatgpt/">Claude 与 ChatGPT 深度比较</Link></li>
              </ul>
            </div>

            <div className={styles.aiColumn}>
              <span className="mono-label" style={{ color: 'var(--xerox-black)' }}>TRACK C · GOOGLE</span>
              <h3 style={{ margin: 0 }}>Gemini 与综合专题</h3>
              <ul style={{ margin: 0, paddingLeft: '1.1rem', lineHeight: 1.9 }}>
                <li><Link href="/ai-jiaocheng/gemini-xinshou-jiaocheng/">Gemini 新手教程与办公应用</Link></li>
                <li><Link href="/ai-jiaocheng/gemini-vs-chatgpt/">Gemini 与 ChatGPT 实用对比</Link></li>
                <li><Link href="/ai-jiaocheng/ai-gongju-tuijian-yinsi/">AI 工具选择与隐私安全指南</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 06. TROUBLESHOOTING DESK */}
      <section className={styles.sectionBlock}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.sectionCode}>SECTION 06 · TROUBLESHOOTING DESK</div>
              <h2 className={styles.sectionTitle}>网络故障排查台</h2>
            </div>
            <Link href="/troubleshooting/" className="mono-label" style={{ textDecoration: 'underline' }}>
              全部排障手册 →
            </Link>
          </div>

          <div className={styles.troubleGrid}>
            {troubleshooting.map((item) => (
              <Link key={item.slug} href={`/troubleshooting/${item.slug}/`} className={styles.troubleItem}>
                <div>
                  <div className="mono-label" style={{ color: 'var(--riso-red)' }}>{item.archiveNo}</div>
                  <strong style={{ fontSize: '1.02rem' }}>{item.title}</strong>
                </div>
                <span className="mono-label">诊断 →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 07. LATEST PUBLICATIONS */}
      <section className={styles.sectionBlock} style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.sectionCode}>SECTION 07 · LATEST PUBLICATIONS</div>
              <h2 className={styles.sectionTitle}>最新出版档案</h2>
            </div>
            <span className="mono-label">VERIFIED · 2026-11-28</span>
          </div>

          <div className={styles.pubGrid}>
            {latestArticles.map((art) => (
              <div key={`${art.section}-${art.slug}`} className={styles.pubCard}>
                <div className="mono-label" style={{ color: '#555248' }}>
                  {art.updatedAt} · {art.category} · {art.author}
                </div>
                <h3 style={{ margin: '4px 0', fontSize: '1.15rem' }}>
                  <Link href={`/${art.section}/${art.slug}/`}>{art.title}</Link>
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#45423a' }}>{art.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
