'use client';

import { useState, type ReactNode } from 'react';

type DoctorTabsProps = {
  overviewContent: ReactNode;
  children?: ReactNode;
};

const DoctorTabs = ({ overviewContent, children }: DoctorTabsProps) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'notes'>('overview');

  return (
    <section className="mt-6">
      <div className="flex gap-2 border-b border-slate-700 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`rounded-md px-3 py-1.5 text-sm ${
            activeTab === 'overview' ? 'bg-slate-700 text-white' : 'text-slate-300'
          }`}
        >
          نظرة عامة
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('notes')}
          className={`rounded-md px-3 py-1.5 text-sm ${
            activeTab === 'notes' ? 'bg-slate-700 text-white' : 'text-slate-300'
          }`}
        >
          محتوى إضافي
        </button>
      </div>
      <div className="mt-4">{activeTab === 'overview' ? overviewContent : children}</div>
    </section>
  );
};

export default DoctorTabs;
