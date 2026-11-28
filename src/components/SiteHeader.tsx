'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PRIMARY_NAV, SITE } from '@/lib/site';
import { SearchDrawer } from './SearchDrawer';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.topStrip}>
          <div className={`container ${styles.topStripInner}`}>
            <span>{SITE.englishName} · {SITE.issue}</span>
            <span>THE XEROX INTERNET FIELD GUIDE / 独立网络工具出版物</span>
            <span>UPDATED {SITE.updatedAt}</span>
          </div>
        </div>

        <div className={`container ${styles.mainBar}`}>
          <Link href="/" className={styles.brand} aria-label="梯子馆首页">
            <span className={`${styles.brandCn} ink-misreg`}>{SITE.name}</span>
            <span className={styles.brandEn}>ISSUE 001</span>
          </Link>

          <nav className={styles.nav} aria-label="主导航">
            {PRIMARY_NAV.map((item) => {
              const coreClass =
                item.href === '/jichang-tuijian/'
                  ? `${styles.navCore} ${styles.navCoreRed}`
                  : item.href === '/tizi-tuijian/'
                  ? `${styles.navCore} ${styles.navCoreBlue}`
                  : '';
              return (
                <Link key={item.href} href={item.href} className={`${styles.navLink} ${coreClass}`}>
                  <span className={styles.navCode}>{item.code}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.searchBtn}
              onClick={() => setSearchOpen(true)}
              aria-label="打开档案检索室"
            >
              <span>[检索]</span>
              <span>ARCHIVE</span>
            </button>
            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label="切换移动端目录"
            >
              {mobileOpen ? '关闭' : '目录'}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className={styles.mobileDrawer} aria-label="移动端导航">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.mobileLink}
                onClick={() => setMobileOpen(false)}
              >
                <span className={styles.navCode}>{item.code}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        )}
      </header>

      <SearchDrawer open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
