import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function MoodChart({ moods }) {

  const moodScore = {
    Happy: 5,
    Calm: 4,
    Neutral: 3,
    Sad: 2,
    Anxiety: 1
  };

  const data = moods.map((mood) => ({
    date: new Date(mood.created_at).toLocaleDateString(),
    score: moodScore[mood.mood] || 3,
    mood: mood.mood
  }));

  return (
    <div
      style={{
        width: "100%",
        height: 350,
        background: "#fff",
        borderRadius: 20,
        padding: 20,
        marginTop: 20
      }}
    >
      <h2>Mood History</h2>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="5 5" />

          <XAxis dataKey="date" />

          <YAxis
            domain={[1,5]}
            ticks={[1,2,3,4,5]}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="score"
            stroke="#8884d8"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}