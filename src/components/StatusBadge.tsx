import React from 'react';
import type { HealthStatus } from '../data/labData';

interface StatusBadgeProps {
  status: HealthStatus;
  label?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  const styles: Record<HealthStatus, string> = {
    Normal: 'bg-[#E1F0EC] text-[#2A6F66] border-[#BBD9D2]',
    Baik: 'bg-[#E1F0EC] text-[#2A6F66] border-[#BBD9D2]',
    Peringatan: 'bg-[#FBF0CE] text-[#795A1B] border-[#EED995]',
    Kritis: 'bg-[#F9E2DC] text-[#A84431] border-[#E9B7AA]',
  };

  const dotColors: Record<HealthStatus, string> = {
    Normal: 'bg-[#2A6F66]',
    Baik: 'bg-[#2A6F66]',
    Peringatan: 'bg-[#A87922]',
    Kritis: 'bg-[#A84431]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColors[status]}`} />
      <span>{label || status}</span>
    </span>
  );
};
