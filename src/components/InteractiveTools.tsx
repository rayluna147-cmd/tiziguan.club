'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { BrandRecord } from '@/lib/brands';
import { SITE } from '@/lib/site';

export function InteractiveMarginNote({ label, note }: { label: string; note: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ margin: '20px 0', border: '1.5px dashed var(--riso-red)', background: 'rgba(231, 70, 50, 0.06)', padding: '12px 16px' }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          color: 'var(--riso-red)',
          fontSize: '0.84rem',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
        aria-expanded={open}
      >
        <span>[编辑部边注 · {open ? '收起' : '展开'}]</span>
        <span>{label}</span>
      </button>
      {open && (
        <p style={{ margin: '10px 0 0', fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--ink-black)' }}>
          {note}
        </p>
      )}
    </div>
  );
}

export function BrandComparisonFilter({ brands }: { brands: BrandRecord[] }) {
  const [sortBy, setSortBy] = useState<'editorial' | 'price' | 'traffic' | 'unit'>('editorial');
  const [budgetMax, setBudgetMax] = useState<number>(30);

  const filtered = brands
    .filter((b) => (b.plans[0]?.originalPriceCNY ?? 999) <= budgetMax)
    .sort((a, b) => {
      const pa = a.plans[0];
      const pb = b.plans[0];
      if (!pa || !pb) return 0;
      if (sortBy === 'price') return pa.originalPriceCNY - pb.originalPriceCNY;
      if (sortBy === 'traffic') return pb.trafficGB - pa.trafficGB;
      if (sortBy === 'unit') return pa.pricePerGB - pb.pricePerGB;
      return (a.editorialRank ?? 99) - (b.editorialRank ?? 99);
    });

  return (
    <div className="crop-box" style={{ padding: '20px', margin: '24px 0' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', borderBottom: '2px solid var(--xerox-black)', paddingBottom: '12px', marginBottom: '16px' }}>
        <div>
          <div className="mono-label" style={{ color: 'var(--riso-red)' }}>INTERACTIVE FILTER · 参数筛选器</div>
          <strong style={{ fontSize: '1.1rem' }}>按预算、月流量与单GB成本重新排序（不影响默认编辑推荐顺序）</strong>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {[
            { id: 'editorial', label: '编辑顺序' },
            { id: 'price', label: '月付低→高' },
            { id: 'traffic', label: '流量高→低' },
            { id: 'unit', label: '单GB成本低→高' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSortBy(opt.id as typeof sortBy)}
              className={`stamp-btn ${sortBy === opt.id ? 'stamp-btn-black' : ''}`}
              style={{ padding: '6px 12px', fontSize: '0.78rem' }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <label htmlFor="budget-range" className="mono-label">月付预算上限：¥{budgetMax}</label>
        <input
          id="budget-range"
          type="range"
          min={15}
          max={30}
          step={1}
          value={budgetMax}
          onChange={(e) => setBudgetMax(Number(e.target.value))}
        />
        <span className="mono-label" style={{ color: '#555248' }}>匹配 {filtered.length} 家重点品牌</span>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', border: '2px solid var(--xerox-black)' }}>
          <thead>
            <tr style={{ background: 'var(--xerox-black)', color: 'var(--paper-cream)' }}>
              <th style={{ padding: '10px', textAlign: 'left' }}>编辑位次</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>品牌</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>月付折前</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>月流量</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>折合单价</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>优惠码</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>档案 / 入口</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => {
              const p = b.plans[0];
              return (
                <tr key={b.slug} style={{ borderBottom: '1px solid var(--xerox-black)', background: 'var(--paper-light)' }}>
                  <td style={{ padding: '10px', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>NO.0{b.editorialRank}</td>
                  <td style={{ padding: '10px', fontWeight: 800 }}>
                    <Link href={`/brands/${b.slug}/`} style={{ textDecoration: 'underline' }}>{b.name}</Link>
                  </td>
                  <td style={{ padding: '10px', fontFamily: 'var(--font-mono)' }}>¥{p?.originalPriceCNY}/月</td>
                  <td style={{ padding: '10px', fontFamily: 'var(--font-mono)' }}>{p?.trafficGB} GB</td>
                  <td style={{ padding: '10px', fontFamily: 'var(--font-mono)' }}>¥{p?.pricePerGB.toFixed(2)}/GB</td>
                  <td style={{ padding: '10px', fontFamily: 'var(--font-mono)', color: 'var(--riso-red)', fontWeight: 700 }}>{b.promoCode}</td>
                  <td style={{ padding: '10px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <Link href={`/reviews/${b.slug}/`} className="stamp-btn" style={{ padding: '4px 10px', fontSize: '0.76rem' }}>
                      深度评测
                    </Link>
                    {b.affiliateUrl && (
                      <a
                        href={b.affiliateUrl}
                        target="_blank"
                        rel="nofollow sponsored noopener"
                        className="stamp-btn stamp-btn-red"
                        style={{ padding: '4px 10px', fontSize: '0.76rem' }}
                      >
                        推广入口 ↗
                      </a>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="affiliate-disclosure" style={{ marginBottom: 0 }}>
        {SITE.affiliateDisclosure} 注：上述位次为编辑推荐顺序，非独立实验室测速排名。
      </div>
    </div>
  );
}

export function TrafficMultiplierCalculator() {
  const [planGB, setPlanGB] = useState(100);
  const [multiplier, setMultiplier] = useState(1.5);
  const [monthlyPrice, setMonthlyPrice] = useState(18);

  const effectiveGB = +(planGB / multiplier).toFixed(1);
  const effectiveUnit = +(monthlyPrice / effectiveGB).toFixed(3);

  return (
    <div className="crop-box" style={{ padding: '20px', margin: '24px 0', background: 'var(--paper-cream)' }}>
      <div className="mono-label" style={{ color: 'var(--riso-blue)', marginBottom: '6px' }}>CALCULATOR · 节点倍率与实际流量成本计算器</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginTop: '12px' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.86rem', fontWeight: 700 }}>
          套餐标称流量 (GB)
          <input type="number" min={10} max={2000} value={planGB} onChange={(e) => setPlanGB(Math.max(1, Number(e.target.value)))} style={{ padding: '8px', border: '1.5px solid var(--xerox-black)', fontFamily: 'var(--font-mono)' }} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.86rem', fontWeight: 700 }}>
          常用节点倍率 (x)
          <input type="number" min={0.1} max={10} step={0.1} value={multiplier} onChange={(e) => setMultiplier(Math.max(0.1, Number(e.target.value)))} style={{ padding: '8px', border: '1.5px solid var(--xerox-black)', fontFamily: 'var(--font-mono)' }} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.86rem', fontWeight: 700 }}>
          套餐月付价格 (元)
          <input type="number" min={1} max={500} value={monthlyPrice} onChange={(e) => setMonthlyPrice(Math.max(1, Number(e.target.value)))} style={{ padding: '8px', border: '1.5px solid var(--xerox-black)', fontFamily: 'var(--font-mono)' }} />
        </label>
      </div>
      <div style={{ marginTop: '14px', padding: '12px', border: '1.5px solid var(--xerox-black)', background: 'var(--paper-light)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
        实际可用流量：<strong>{effectiveGB} GB</strong> · 实际每 GB 成本：<strong>¥{effectiveUnit}</strong>
      </div>
    </div>
  );
}
