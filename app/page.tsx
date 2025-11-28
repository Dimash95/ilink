"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Connect from "./components/Connect";
import PriceChart from "./components/PriceChart";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import LongShort from "./components/LongShort";
import Dots from "./components/Dots";
import PriceHeader from "./components/PriceHeader";

export default function Home() {
  const [price, setPrice] = useState(113610.07);
  const [change, setChange] = useState(2.3);
  const [timeInterval, setTimeInterval] = useState("1M");
  const [chartData, setChartData] = useState([
    { time: "16:15", price: 15040 },
    { time: "16:30", price: 15048 },
    { time: "16:45", price: 15055 },
    { time: "17:00", price: 15062 },
    { time: "17:15", price: 15069 },
  ]);

  useEffect(() => {
    const getUpdateInterval = () => {
      switch (timeInterval) {
        case "15S":
          return 1000;
        case "1M":
          return 3000;
        case "1H":
          return 5000;
        case "1D":
          return 8000;
        default:
          return 3000;
      }
    };

    const timer = setInterval(() => {
      setPrice((prev) => {
        const randomChange = (Math.random() - 0.5) * 100;
        const newPrice = prev + randomChange;

        setChange((Math.random() - 0.5) * 5);

        const now = new Date();
        const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(
          2,
          "0"
        )}`;
        setChartData((prevData) => [
          ...prevData.slice(-20),
          { time: timeStr, price: newPrice },
        ]);

        return newPrice;
      });
    }, getUpdateInterval());

    return () => clearInterval(timer);
  }, [timeInterval]);

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-white">
      <Header />

      <div className="max-w-md mx-auto">
        <Connect />
        <PriceHeader price={price} change={change} />
        <PriceChart
          data={chartData}
          interval={timeInterval}
          onIntervalChange={setTimeInterval}
        />
        <Dots />
        <LongShort />
        <Navigation />
      </div>
    </div>
  );
}
