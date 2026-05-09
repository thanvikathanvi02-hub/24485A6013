import { useEffect, useState } from "react";
import { getNotifications } from "../api";
import { Log } from "../utils/logger";

type Notification = {
  id: number;
  message: string;
  type: string;
};

export default function AllNotifications() {
  const [data, setData] = useState<Notification[]>([]);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await getNotifications();
        setData(res);

        Log("frontend", "info", "AllNotifications", "Notifications loaded");
      } catch (err) {
        console.log(err);
      }
    }

    loadData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Notifications</h2>

      {data.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          <h4>{item.type}</h4>
          <p>{item.message}</p>
        </div>
      ))}
    </div>
  );
}