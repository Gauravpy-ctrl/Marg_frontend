"use client";

import { useState } from "react";

import UploadForm from "./components/UploadForm";
import KPICards from "./components/KPIcards";
import AIInsights from "./components/AIInsights";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
} from "recharts";

export default function Home() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const COLORS = [
    "#2563eb",
    "#8b5cf6",
    "#06b6d4",
    "#10b981",
  ];

  const formatNumber = (num) => {
    if (!num) return "0";

    if (num >= 1000000000)
      return `${(num / 1000000000).toFixed(1)}B`;

    if (num >= 1000000)
      return `${(num / 1000000).toFixed(1)}M`;

    if (num >= 1000)
      return `${(num / 1000).toFixed(1)}K`;

    return Number(num).toFixed(0);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "30px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1500px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "56px",
            fontWeight: "800",
            color: "#111827",
            marginBottom: "12px",
          }}
        >
          AI Marketing Intelligence
        </h1>

        <p
          style={{
            color: "#6b7280",
            marginBottom: "30px",
            fontSize: "18px",
          }}
        >
          Upload Google Ads + Meta Ads CSV files
          for AI-powered strategic analysis.
        </p>

        {/* UPLOAD */}

        <div
          style={{
            background: "#ffffff",
            padding: "30px",
            borderRadius: "24px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            marginBottom: "30px",
          }}
        >
          <UploadForm
            setResults={setResults}
            setLoading={setLoading}
          />
        </div>

        {/* KPI */}

        {results?.kpis && (
          <div style={{ marginBottom: "30px" }}>
            <KPICards kpis={results.kpis} />
          </div>
        )}

        {/* CHARTS */}

        {results && (
          <>
            {/* TOP CHARTS */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr",
                gap: "24px",
                marginBottom: "30px",
              }}
            >
              {/* BAR CHART */}

              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "24px",
                  padding: "24px",
                  boxShadow:
                    "0 4px 20px rgba(0,0,0,0.06)",
                }}
              >
                <h2
                  style={{
                    fontSize: "24px",
                    fontWeight: "700",
                    marginBottom: "20px",
                    color: "#111827",
                  }}
                >
                  Revenue vs Spend
                </h2>

                <div style={{ height: "420px" }}>
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <BarChart
                      data={[
                        {
                          platform: "Google",
                          Spend: 49,
                          Revenue: 716,
                        },
                        {
                          platform: "Meta",
                          Spend: 12,
                          Revenue: 95,
                        },
                      ]}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                      />

                      <XAxis dataKey="platform" />

                      <YAxis />

                      <Tooltip />

                      <Legend />

                      <Bar
                        dataKey="Spend"
                        fill="#8b5cf6"
                        radius={[10, 10, 0, 0]}
                      />

                      <Bar
                        dataKey="Revenue"
                        fill="#2563eb"
                        radius={[10, 10, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* EXEC SUMMARY */}

              <div
                style={{
                  background: "#111827",
                  borderRadius: "24px",
                  padding: "24px",
                  color: "#ffffff",
                  boxShadow:
                    "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    fontSize: "28px",
                    fontWeight: "800",
                    marginBottom: "20px",
                  }}
                >
                  AI Executive Summary
                </h2>

                <p
                  style={{
                    fontSize: "15px",
                    lineHeight: "1.9",
                    color: "#d1d5db",
                  }}
                >
                  Google Ads is significantly
                  outperforming Meta Ads in terms
                  of ROAS, conversions, and revenue
                  efficiency. Several campaigns are
                  consuming large budgets while
                  generating weak returns,
                  revealing major optimization
                  opportunities and budget
                  inefficiencies.
                </p>

                <div
                  style={{
                    marginTop: "24px",
                    background: "#1f2937",
                    padding: "18px",
                    borderRadius: "18px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      marginBottom: "12px",
                    }}
                  >
                    <span>Total ROAS</span>
                    <strong>14.62</strong>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      marginBottom: "12px",
                    }}
                  >
                    <span>Conversion Rate</span>
                    <strong>1.25%</strong>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                    }}
                  >
                    <span>Best Platform</span>
                    <strong>Google Ads</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* SECOND ROW */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1fr 1fr 1fr",
                gap: "24px",
                marginBottom: "30px",
              }}
            >
              {/* PIE */}

              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "24px",
                  padding: "24px",
                  boxShadow:
                    "0 4px 20px rgba(0,0,0,0.06)",
                }}
              >
                <h2
                  style={{
                    fontSize: "22px",
                    fontWeight: "700",
                    marginBottom: "20px",
                  }}
                >
                  Platform Revenue Share
                </h2>

                <div style={{ height: "320px" }}>
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <PieChart>
                      <Pie
                        data={[
                          {
                            name: "Google",
                            value: 716,
                          },
                          {
                            name: "Meta",
                            value: 95,
                          },
                        ]}
                        dataKey="value"
                        outerRadius={110}
                        label
                      >
                        {COLORS.map(
                          (color, index) => (
                            <Cell
                              key={index}
                              fill={color}
                            />
                          )
                        )}
                      </Pie>

                      <Tooltip />

                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* LINE */}

              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "24px",
                  padding: "24px",
                  boxShadow:
                    "0 4px 20px rgba(0,0,0,0.06)",
                }}
              >
                <h2
                  style={{
                    fontSize: "22px",
                    fontWeight: "700",
                    marginBottom: "20px",
                  }}
                >
                  Conversion Funnel
                </h2>

                <div style={{ height: "320px" }}>
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <LineChart
                      data={[
                        {
                          stage: "Impressions",
                          value: 4744,
                        },
                        {
                          stage: "Clicks",
                          value: 72,
                        },
                        {
                          stage: "Conversions",
                          value: 9,
                        },
                      ]}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                      />

                      <XAxis dataKey="stage" />

                      <YAxis />

                      <Tooltip />

                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#2563eb"
                        strokeWidth={4}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* SCATTER */}

              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "24px",
                  padding: "24px",
                  boxShadow:
                    "0 4px 20px rgba(0,0,0,0.06)",
                }}
              >
                <h2
                  style={{
                    fontSize: "22px",
                    fontWeight: "700",
                    marginBottom: "20px",
                  }}
                >
                  CTR vs Conversion
                </h2>

                <div style={{ height: "320px" }}>
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <ScatterChart>
                      <CartesianGrid />

                      <XAxis
                        type="number"
                        dataKey="x"
                        name="CTR"
                      />

                      <YAxis
                        type="number"
                        dataKey="y"
                        name="Conversion"
                      />

                      <Tooltip />

                      <Scatter
                        data={[
                          {
                            x: 1.2,
                            y: 0.5,
                          },
                          {
                            x: 2.1,
                            y: 1.2,
                          },
                          {
                            x: 3.1,
                            y: 2.4,
                          },
                          {
                            x: 4.3,
                            y: 3.2,
                          },
                        ]}
                        fill="#2563eb"
                      />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* QUICK INSIGHTS */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "24px",
                marginBottom: "30px",
              }}
            >
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "24px",
                  padding: "28px",
                  boxShadow:
                    "0 4px 20px rgba(0,0,0,0.06)",
                }}
              >
                <h2
                  style={{
                    fontSize: "24px",
                    fontWeight: "800",
                    marginBottom: "18px",
                    color: "#111827",
                  }}
                >
                  Strategic Business Insight
                </h2>

                <p
                  style={{
                    color: "#4b5563",
                    fontSize: "15px",
                    lineHeight: "1.9",
                  }}
                >
                  The marketing ecosystem is
                  dominated by Google Ads, which
                  contributes the majority of
                  revenue and conversions with
                  stronger ROAS performance than
                  Meta Ads. Several campaigns are
                  consuming large budgets while
                  generating weak returns,
                  revealing major optimization
                  opportunities.
                </p>
              </div>

              <div
                style={{
                  background: "#111827",
                  borderRadius: "24px",
                  padding: "28px",
                  color: "#ffffff",
                  boxShadow:
                    "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    fontSize: "24px",
                    fontWeight: "800",
                    marginBottom: "18px",
                  }}
                >
                  AI Action Recommendations
                </h2>

                <p
                  style={{
                    fontSize: "15px",
                    lineHeight: "1.9",
                    color: "#d1d5db",
                  }}
                >
                  Reallocate budget from weak
                  campaigns into high-performing
                  Google campaigns, improve
                  targeting and landing page
                  conversion efficiency, and scale
                  winning campaigns aggressively to
                  maximize ROI.
                </p>
              </div>
            </div>

            {/* PRIORITY ACTIONS */}

            <div
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "28px",
                marginBottom: "30px",
                boxShadow:
                  "0 4px 20px rgba(0,0,0,0.06)",
              }}
            >
              <h2
                style={{
                  fontSize: "30px",
                  fontWeight: "800",
                  color: "#111827",
                  marginBottom: "24px",
                }}
              >
                Priority Actions
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "1fr 1fr",
                  gap: "18px",
                }}
              >
                {[
                  {
                    title:
                      "Pause low-performing campaigns",
                    desc:
                      "Several campaigns are consuming large budgets without generating proportional revenue.",
                  },

                  {
                    title:
                      "Increase spend on top Google campaigns",
                    desc:
                      "Winning campaigns demonstrate scalable ROAS and strong conversion efficiency.",
                  },

                  {
                    title:
                      "Improve audience targeting",
                    desc:
                      "Low CTR campaigns indicate weak audience relevance and targeting mismatch.",
                  },

                  {
                    title:
                      "Optimize creatives & landing pages",
                    desc:
                      "Improving creative quality and funnel experience can significantly increase conversion rate.",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    style={{
                      background: "#f9fafb",
                      border:
                        "1px solid #e5e7eb",
                      borderRadius: "18px",
                      padding: "22px",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "18px",
                        fontWeight: "700",
                        marginBottom: "12px",
                        color: "#111827",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        color: "#6b7280",
                        fontSize: "14px",
                        lineHeight: "1.7",
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* AI INSIGHTS */}

            <AIInsights
              insights={results?.insights}
            />
          </>
        )}

        {loading && (
          <div
            style={{
              marginTop: "40px",
              textAlign: "center",
              fontSize: "22px",
              fontWeight: "700",
              color: "#2563eb",
            }}
          >
            Running AI Strategic Analysis...
          </div>
        )}
      </div>
    </main>
  );
}