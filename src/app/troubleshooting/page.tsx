import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '网络故障排查中心：连不上、订阅失败、速度慢诊断手册｜梯子馆',
  description: '按问题现象、常见原因与排查顺序整理的可执行排障手册，覆盖桌面端与移动端常见连接异常。',
  alternates: { canonical: canonicalUrl('/troubleshooting/') },
};

export default function Page() {
  const articles = getSectionArticles('troubleshooting');
  return (
    <SectionHub
      code="SECTION 06 · TROUBLESHOOTING DESK"
      title="网络故障排查中心"
      description="按问题现象、常见原因与排查顺序整理的可执行排障手册，覆盖桌面端与移动端常见连接异常。"
      pathUrl="/troubleshooting/"
      articles={articles}
      
    />
  );
}
