import { useState, useEffect } from "react";
import Banner from "./assets/Banner.png";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    const fecthApi = async () => {
      try {
        const response = await fetch(API_KEY);
      }
    }
  })
}
