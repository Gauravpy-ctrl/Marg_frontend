"use client";

const formatNumber = (num) => {
  if (!num || isNaN(num)) return "0";

  if (num >= 1_000_000_000) {
    return (num / 1_000_000_000).toFixed(1) + "B";
  }

  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1) + "M";
  }

  if (num >= 1_000) {
    return (num / 1_000).toFixed(1) + "K";
  }

  return Number(num).toFixed(0);
};

export default function KPICards({ kpis }) {
  if (!kpis) return null;

  const cards = [
    {
      title: "Total Spend",
      value: `$${formatNumber(kpis.totalSpend)}`,
    },
    {
      title: "Total Revenue",
      value: `$${formatNumber(kpis.totalRevenue)}`,
    },
    {
      title: "Total Clicks",
      value: formatNumber(kpis.totalClicks),
    },
    {
      title: "Total Impressions",
      value: formatNumber(kpis.totalImpressions),
    },
    {
      title: "Total Conversions",
      value: formatNumber(kpis.totalConversions),
    },
    {
      title: "Overall CTR",
      value: `${Number(kpis.ctr || 0).toFixed(2)}%`,
    },
    {
      title: "Overall ROAS",
      value: Number(kpis.roas || 0).toFixed(2),
    },
    {
      title: "Conversion Rate",
      value: `${Number(kpis.conversionRate || 0).toFixed(2)}%`,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
      {cards.map((card, index) => (
        <div
          key={index}
          className="
            bg-white
            rounded-2xl
            shadow-md
            border
            border-gray-200
            p-6
            hover:shadow-xl
            transition-all
            duration-300
          "
        >
          <p className="text-gray-500 text-sm mb-3">
            {card.title}
          </p>

          <h3 className="text-4xl font-black text-gray-900">
            {card.value}
          </h3>
        </div>
      ))}
    </div>
  );
}