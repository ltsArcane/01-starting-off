import { useEffect, useState, useRef } from "react";

async function fetchAdvice() {
  const res = await fetch("https://api.adviceslip.com/advice");
  if (!res.ok) return;
  return await res.json();
}

export default function App() {
  const [advice, setAdvice] = useState("");
  const [count, setCount] = useState(0);
  const obj_containing_count = { count: count };
  const [loading, setLoading] = useState(false);
  const hasFetched = useRef(false);

  async function getAdvice() {
    if (loading) return;
    setLoading(true);
    setAdvice(); // Clear advice, which reverts to "Loading..."

    const data = await fetchAdvice();
    setAdvice(advice);
    setLoading(false);

    if (!data?.slip?.advice || data.slip.advice === advice) return;
    const { advice: newAdvice } = data?.slip || {};

    setAdvice(newAdvice);
    setCount((c) => c + 1);
  }

  useEffect(() => {
    if (!hasFetched.current) {
      getAdvice();
      hasFetched.current = true;
    }
  }); // No dependency = only run once

  return (
    <div>
      <h1>{advice ? advice : "Loading..."}</h1>
      <button onClick={getAdvice}>Get advice</button>
      <Message {...obj_containing_count} />
    </div>
  );
}

function Message(props) {
  return (
    <p>
      You have read <strong>{props.count}</strong> pieces of advice!
    </p>
  );
}
