'use client';

import { useState, type ReactNode } from 'react';

interface ClinicTabsProps {
  overviewContent: ReactNode;
  scheduleContent: ReactNode;
}

export function ClinicTabs({ overviewContent, scheduleContent }: ClinicTabsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule'>('overview');

  return (
    <section className="mt-6">
      <div className="flex gap-2 border-b border-slate-200 pb-2" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'overview'}
          onClick={() => setActiveTab('overview')}
          className={`rounded-md px-3 py-1.5 text-sm font-medium ${
            activeTab === 'overview'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          نظرة عامة
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'schedule'}
          onClick={() => setActiveTab('schedule')}
          className={`rounded-md px-3 py-1.5 text-sm font-medium ${
            activeTab === 'schedule'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          المواعيد والتواصل
        </button>
      </div>

      <div className="pt-4">
        {activeTab === 'overview' ? overviewContent : scheduleContent}
      </div>
    </section>
  );
}