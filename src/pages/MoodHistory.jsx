
import { useEffect, useState } from "react";
import MoodChart from "../components/MoodChart";
import { getMoodHistory } from "../api/mood";

export default function MoodHistory() {

  const [moods, setMoods] = useState([]);

  useEffect(() => {
    loadMoods();
  }, []);

  const loadMoods = async () => {
    const data = await getMoodHistory();
    setMoods(data);
  };

  return (
    <div
      style={{
        padding: "30px"
      }}
    >
      <h2>📈 Mood History</h2>

      <MoodChart moods={moods} />
    </div>
  );
}

