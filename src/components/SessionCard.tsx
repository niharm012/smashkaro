import React from "react";

type SessionProps = {
  session: {
    title: string;
    desc: string;
    price: string;
  };
};

export default function SessionCard({ session }: SessionProps) {
  return (
    <div
      style={{
        border: "2px solid #F15A24",
        borderRadius: "10px",
        padding: "20px",
        margin: "15px",
        backgroundColor: "#fff",
        color: "#1C1C1C",
        maxWidth: "300px",
      }}
    >
      <h3 style={{ color: "#F15A24" }}>{session.title}</h3>
      <p>{session.desc}</p>
      <strong>{session.price}</strong>
    </div>
  );
}
