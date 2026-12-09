import React from 'react';
import { ChevronRight, Printer } from 'lucide-react';

const RecentPaymentsCard = ({ payments, onViewAll, onViewReceipt }) => (
  <div className="bg-white rounded-2xl border border-[#E2E8F4] shadow-card overflow-hidden min-w-0">
    <div className="p-4 sm:p-5 border-b border-[#E2E8F4] flex items-center justify-between gap-2 bg-[#F5F7FC]/70">
      <div className="min-w-0">
        <h3 className="text-base font-bold text-[#17233C]">Payment History</h3>
        <p className="text-xs text-[#718096]">Latest field & bank collections posted</p>
      </div>
      <button
        type="button"
        onClick={onViewAll}
        className="text-xs font-bold text-[#2446A8] hover:text-[#1B3685] flex items-center gap-1 shrink-0 min-h-[36px] px-2 rounded-lg hover:bg-[#EEF2FC] transition"
      >
        View All <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
    <div className="divide-y divide-[#E2E8F4]">
      {!payments?.length ? (
        <div className="p-8 text-center text-xs text-[#718096]">No payment history found</div>
      ) : (
        payments.map((payment) => (
          <div
            key={payment.id}
            className="p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-[#F5F7FC]/60 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#EEF2FC] text-[#2446A8] border border-[#2446A8]/15 flex items-center justify-center font-bold text-xs shrink-0 font-num">
                {payment.paymentMethod === 'UPI' ? 'UPI' : payment.paymentMethod === 'CASH' ? '₹' : 'BK'}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="text-xs font-bold text-[#17233C] truncate">{payment.customer?.name}</span>
                  <span className="text-[10px] font-code text-[#718096]">{payment.account?.accountNumber}</span>
                </div>
                <p className="text-[11px] text-[#718096] truncate">
                  {new Date(payment.paymentDate).toLocaleDateString('en-IN')} • {payment.collector?.name}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="text-right">
                <span className="text-xs sm:text-sm font-extrabold text-[#0D857D] font-num block">
                  +₹{Number(payment.amount).toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-[#718096] font-code">{payment.receiptNumber}</span>
              </div>
              <button
                type="button"
                onClick={() => onViewReceipt(payment.receiptNumber)}
                aria-label={`View receipt ${payment.receiptNumber}`}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-[#718096] hover:text-[#2446A8] hover:bg-[#EEF2FC] transition"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  </div>
);

export default RecentPaymentsCard;
