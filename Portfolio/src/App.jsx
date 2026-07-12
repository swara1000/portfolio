import { useEffect, useState } from "react";
import { FaWifi } from "react-icons/fa6";
import { FaRegCommentAlt } from "react-icons/fa";

export default function App() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="TB">
        <button className="Start">Start</button>
        <FaWifi className="wifi" />
        <span className="clock">{time}</span>
        <FaRegCommentAlt className="noti"/>
      </div>
    </>
  );
}
