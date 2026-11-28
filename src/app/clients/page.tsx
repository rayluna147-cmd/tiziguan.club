import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '机场客户端知识库：Windows、Mac、Android与iOS软件教程｜梯子馆',
  description: '系统整理 Clash Verge、v2rayN、Shadowrocket、Quantumult X、Stash、v2rayNG、sing-box 客户端安装与协议科普。',
  alternates: { canonical: canonicalUrl('/clients/') },
};

export default function Page() {
  const articles = getSectionArticles('clients');
  return (
    <SectionHub
      code="SECTION 05 · CLIENT KNOWLEDGE BASE"
      title="客户端知识库"
      description="系统整理 Clash Verge、v2rayN、Shadowrocket、Quantumult X、Stash、v2rayNG、sing-box 客户端安装与协议科普。"
      pathUrl="/clients/"
      articles={articles}
      extraLinks={[{"label":"Windows 客户端","href":"/clients/windows/"},{"label":"macOS 客户端","href":"/clients/macos/"},{"label":"Android 客户端","href":"/clients/android/"},{"label":"iOS 客户端","href":"/clients/ios/"}]}
    />
  );
}
