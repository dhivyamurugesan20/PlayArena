import { CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';

const STATUS_MAP = {
  CONFIRMED: { label: 'Confirmed', color: 'text-[#127A4E]', Icon: CheckCircle2 },
  APPROVED: { label: 'Approved', color: 'text-[#127A4E]', Icon: CheckCircle2 },
  ACTIVE: { label: 'Active', color: 'text-[#127A4E]', Icon: CheckCircle2 },
  COMPLETED: { label: 'Completed', color: 'text-[#123D2A]', Icon: CheckCircle2 },
  OPEN: { label: 'Open', color: 'text-[#127A4E]', Icon: CheckCircle2 },
  RESOLVED: { label: 'Resolved', color: 'text-[#127A4E]', Icon: CheckCircle2 },
  PENDING: { label: 'Pending', color: 'text-[#B45309]', Icon: Clock },
  IN_PROGRESS: { label: 'In Progress', color: 'text-[#B45309]', Icon: AlertCircle },
  CANCELLED: { label: 'Cancelled', color: 'text-[#B91C1C]', Icon: XCircle },
  REJECTED: { label: 'Rejected', color: 'text-[#B91C1C]', Icon: XCircle },
  INACTIVE: { label: 'Inactive', color: 'text-[#6B7280]', Icon: XCircle },
  CLOSED: { label: 'Closed', color: 'text-[#6B7280]', Icon: XCircle },
};

export default function StatusText({ status }) {
  const entry = STATUS_MAP[status] || {
    label: status || 'Unknown',
    color: 'text-[#55635A]',
    Icon: AlertCircle,
  };
  const Icon = entry.Icon;

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${entry.color}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" />
      {entry.label}
    </span>
  );
}
