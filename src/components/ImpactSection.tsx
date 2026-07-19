"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Card, Row, Col, Typography } from "antd";
import {
  LineChart,
  BarChart,
  PieChart,
  ScatterChart,
} from "@mui/x-charts";

const { Title, Text } = Typography;

// ----------------------------------------------
// 📊 DATA: The Global Problem SignSpeak Solves
// ALL DATA IS STATIC (no Math.random) to prevent
// Next.js SSR hydration mismatch errors
// ----------------------------------------------

// 1. Scatter: Hearing Loss by Age — Developed vs Developing Nations
const scatterData = [
  {
    label: "Developed Nations",
    data: [
      { x: 5, y: 6 }, { x: 8, y: 5 }, { x: 10, y: 4 }, { x: 12, y: 3 },
      { x: 18, y: 12 }, { x: 22, y: 10 }, { x: 25, y: 8 }, { x: 28, y: 7 },
      { x: 35, y: 20 }, { x: 40, y: 18 }, { x: 42, y: 16 }, { x: 45, y: 14 },
      { x: 52, y: 25 }, { x: 57, y: 22 }, { x: 60, y: 18 },
      { x: 70, y: 35 }, { x: 75, y: 32 }, { x: 80, y: 28 }, { x: 85, y: 22 },
    ],
    color: "#3b82f6",
  },
  {
    label: "Developing Nations",
    data: [
      { x: 5, y: 18 }, { x: 8, y: 20 }, { x: 10, y: 16 }, { x: 12, y: 14 },
      { x: 18, y: 28 }, { x: 22, y: 30 }, { x: 25, y: 26 }, { x: 28, y: 22 },
      { x: 35, y: 48 }, { x: 40, y: 52 }, { x: 42, y: 46 }, { x: 45, y: 40 },
      { x: 52, y: 42 }, { x: 57, y: 38 }, { x: 60, y: 34 },
      { x: 70, y: 55 }, { x: 75, y: 50 }, { x: 80, y: 48 }, { x: 85, y: 40 },
    ],
    color: "#8b5cf6",
  },
];

// 2. Bar: Where Communication Barriers Happen
const barrierCategories = ["Healthcare", "Education", "Workplace", "Public Services", "Daily Life"];
const barrierData = [30, 25, 20, 15, 10];

// 3. Line: Growing Demand for Accessible Communication
const demandYears = ["2020", "2021", "2022", "2023", "2024", "2025"];
const interpreterDemand = [40, 46, 53, 60, 69, 78];
const aiAdoption = [5, 12, 22, 35, 52, 68];
const awarenessGrowth = [20, 25, 30, 38, 45, 55];

// 4. Donut: Situations Where Communication Support Is Needed
const situationData = [
  { id: 0, value: 32, label: "Hospital Visits", color: "#3b82f6" },
  { id: 1, value: 24, label: "School & University", color: "#8b5cf6" },
  { id: 2, value: 21, label: "Workplace", color: "#06b6d4" },
  { id: 3, value: 13, label: "Government Services", color: "#f59e0b" },
  { id: 4, value: 10, label: "Shopping", color: "#ef4444" },
];

const featureDescriptions: Record<string, string> = {
  "Hospital Visits": "Emergency rooms, consultations, diagnoses",
  "School & University": "Lectures, group work, exams",
  "Workplace": "Meetings, interviews, training",
  "Government Services": "Legal, permits, social services",
  "Shopping": "Stores, banks, restaurants",
};

export default function ImpactSection() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  return (
    <div
      id="impact"
      ref={ref}
      style={{
        padding: "60px 20px",
        background: "#f8f9fa",
        textAlign: "center",
        borderRadius: "24px",
        margin: "20px auto",
        maxWidth: "1300px",
      }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: "40px" }}
      >
        <Title level={2} style={{ margin: 0, color: "#111" }}>
          The Problem We're Solving
        </Title>
        <Text type="secondary" style={{ fontSize: "14px" }}>
          466 million people with disabling hearing loss face these barriers daily
        </Text>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.05 }}
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
          marginBottom: "36px",
        }}
      >
        {[
          { value: "466M", label: "People with Hearing Loss" },
          { value: "300+", label: "Sign Languages" },
          { value: "95%", label: "Communication Gap" },
          { value: "78%", label: "Growing Demand" },
        ].map((stat, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "28px",
                fontWeight: 800,
                color: "#3b82f6",
                lineHeight: 1.2,
              }}
            >
              {stat.value}
            </div>
            <div style={{ fontSize: "13px", color: "#6B7280", marginTop: "2px" }}>
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* 2x2 Grid */}
      <Row gutter={[24, 24]} style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* SCATTER */}
        <Col xs={24} md={12}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ height: "100%", position: "relative", zIndex: 4 }}
          >
            <Card
              variant="borderless"
              styles={{ body: { padding: "24px" } }}
              style={{
                borderRadius: "16px",
                boxShadow: "0 8px 30px rgba(0,0,0,0.04)",
                height: "100%",
                transition: "all 0.3s ease",
                overflow: "visible",
              }}
              className="hover-card"
            >
              <div style={{ textAlign: "center", marginBottom: "12px" }}>
                <Text strong style={{ fontSize: "16px" }}>
                  Global Hearing Loss by Age
                </Text>
                <Text type="secondary" style={{ display: "block", fontSize: "12px" }}>
                  Developed vs developing nations — people in millions (WHO)
                </Text>
              </div>
              <div style={{ height: "260px", width: "100%", position: "relative", zIndex: 4, overflow: "visible" }}>
                {mounted ? (
                  <ScatterChart
                    width={500}
                    height={260}
                    series={scatterData.map((s) => ({
                      ...s,
                      highlightScope: { highlight: "item", fade: "global" },
                    }))}
                    xAxis={[{ label: "Age", min: 0, max: 90 }]}
                    yAxis={[{ label: "Millions", min: 0, max: 60 }]}
                    skipAnimation={!inView}
                    slotProps={{ popper: { sx: { zIndex: 99999 } } }}
                  />
                ) : (
                  <div style={{ height: "260px" }} />
                )}
              </div>
            </Card>
          </motion.div>
        </Col>

        {/* BAR */}
        <Col xs={24} md={12}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ height: "100%", position: "relative", zIndex: 3 }}
          >
            <Card
              variant="borderless"
              styles={{ body: { padding: "24px" } }}
              style={{
                borderRadius: "16px",
                boxShadow: "0 8px 30px rgba(0,0,0,0.04)",
                height: "100%",
                transition: "all 0.3s ease",
                overflow: "visible",
              }}
              className="hover-card"
            >
              <div style={{ textAlign: "center", marginBottom: "12px" }}>
                <Text strong style={{ fontSize: "16px" }}>
                  Where Communication Barriers Happen
                </Text>
                <Text type="secondary" style={{ display: "block", fontSize: "12px" }}>
                  Percentage of Deaf people facing challenges per sector
                </Text>
              </div>
              <div style={{ height: "260px", width: "100%", position: "relative", zIndex: 3, overflow: "visible" }}>
                {mounted ? (
                  <BarChart
                    xAxis={[{ scaleType: "band", data: barrierCategories }]}
                    series={[{
                      data: barrierData,
                      color: "#8b5cf6",
                      highlightScope: { highlight: "item", fade: "series" },
                    }]}
                    height={260}
                    slotProps={{
                      legend: { hidden: true },
                      popper: { sx: { zIndex: 99999 } },
                    }}
                    skipAnimation={!inView}
                  />
                ) : (
                  <div style={{ height: "260px" }} />
                )}
              </div>
            </Card>
          </motion.div>
        </Col>

        {/* LINE */}
        <Col xs={24} md={12}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ height: "100%", position: "relative", zIndex: 2 }}
          >
            <Card
              variant="borderless"
              styles={{ body: { padding: "24px" } }}
              style={{
                borderRadius: "16px",
                boxShadow: "0 8px 30px rgba(0,0,0,0.04)",
                height: "100%",
                transition: "all 0.3s ease",
                overflow: "visible",
              }}
              className="hover-card"
            >
              <div style={{ textAlign: "center", marginBottom: "12px" }}>
                <Text strong style={{ fontSize: "16px" }}>
                  Growing Demand for Accessible Communication
                </Text>
                <Text type="secondary" style={{ display: "block", fontSize: "12px" }}>
                  Year-over-year increase in support needs (2020–2025)
                </Text>
              </div>
              <div style={{ height: "260px", width: "100%", position: "relative", zIndex: 2, overflow: "visible" }}>
                {mounted ? (
                  <LineChart
                    xAxis={[{ data: demandYears, scaleType: "band" }]}
                    yAxis={[{ label: "Demand Index", min: 0, max: 90 }]}
                    series={[
                      {
                        data: interpreterDemand, label: "Interpreter Requests", color: "#3b82f6",
                        highlightScope: { highlight: "series", fade: "series" },
                      },
                      {
                        data: aiAdoption, label: "AI Tool Adoption", color: "#06b6d4",
                        highlightScope: { highlight: "series", fade: "series" },
                      },
                      {
                        data: awarenessGrowth, label: "Awareness Campaigns", color: "#f59e0b",
                        highlightScope: { highlight: "series", fade: "series" },
                      },
                    ]}
                    height={260}
                    skipAnimation={!inView}
                    slotProps={{ popper: { sx: { zIndex: 99999 } } }}
                  />
                ) : (
                  <div style={{ height: "260px" }} />
                )}
              </div>
            </Card>
          </motion.div>
        </Col>

        {/* DONUT */}
        <Col xs={24} md={12}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ height: "100%", position: "relative", zIndex: 1 }}
          >
            <Card
              variant="borderless"
              styles={{ body: { padding: "24px" } }}
              style={{
                borderRadius: "16px",
                boxShadow: "0 8px 30px rgba(0,0,0,0.04)",
                height: "100%",
                transition: "all 0.3s ease",
                overflow: "visible",
              }}
              className="hover-card"
            >
              <div style={{ textAlign: "center", marginBottom: "16px" }}>
                <Text strong style={{ fontSize: "16px" }}>
                  Situations Where Support Is Needed
                </Text>
                <Text type="secondary" style={{ display: "block", fontSize: "12px" }}>
                  Where Deaf people need translation most
                </Text>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "32px",
                  height: "240px",
                }}
              >
                {/* Donut — fixed size, no built-in legend, no labelStyle */}
                <div style={{ height: "220px", width: "220px", flexShrink: 0, position: "relative", zIndex: 1, overflow: "visible" }}>
                  {mounted ? (
                    <PieChart
                      series={[{
                        data: situationData,
                        innerRadius: 55,
                        outerRadius: 100,
                        paddingAngle: 3,
                        highlightScope: { highlight: "item", fade: "global" },
                        cx: 110,
                        cy: 110,
                      }]}
                      width={220}
                      height={220}
                      slotProps={{
                        legend: { hidden: true },
                        popper: { sx: { zIndex: 99999 } },
                      }}
                      skipAnimation={!inView}
                    />
                  ) : (
                    <div style={{ height: "220px", width: "220px" }} />
                  )}
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      textAlign: "center",
                      pointerEvents: "none",
                    }}
                  >
                    <div style={{ fontSize: "22px", fontWeight: 800, color: "#111", lineHeight: 1 }}>5</div>
                    <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: 2 }}>Sectors</div>
                  </div>
                </div>

                {/* Custom legend with descriptions */}
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", textAlign: "left", minWidth: "160px" }}>
                  {situationData.map((item) => (
                    <div key={item.id} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                      <div
                        style={{
                          width: "12px",
                          height: "12px",
                          borderRadius: "3px",
                          background: item.color,
                          flexShrink: 0,
                          marginTop: "3px",
                        }}
                      />
                      <div>
                        <div style={{ fontSize: "13px", fontWeight: 600, color: "#111", lineHeight: 1.2 }}>
                          {item.label}
                          <span style={{ fontWeight: 700, color: item.color, marginLeft: "6px" }}>
                            {item.value}%
                          </span>
                        </div>
                        <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: "1px", lineHeight: 1.3 }}>
                          {featureDescriptions[item.label]}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </Col>
      </Row>

      <style>{`
        .hover-card:hover {
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08) !important;
          transform: translateY(-4px);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .hover-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .MuiPopper-root {
          z-index: 99999 !important;
        }
        .MuiChartsTooltip-root {
          z-index: 99999 !important;
        }
      `}</style>
    </div>
  );
}