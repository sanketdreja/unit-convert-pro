import { useState } from "react";

export default function App() {
  const units = ["mm","cm","m","km","inch","ft","yd","mile"];
  const factors = {
    mm: 1,
    cm: 10,
    m: 1000,
    km: 1_000_000,
    inch: 25.4,
    ft: 304.8,
    yd: 914.4,
    mile: 1_609_344
  };

  return (
    <main style={{
      maxWidth: "720px",
      margin: "40px auto",
      fontFamily: "system-ui, Arial, sans-serif",
      padding: "0 16px"
    }}>
      <h1 style={{fontSize:"1.5rem",fontWeight:600,marginBottom:"8px"}}>
        Unit Convert Pro — Length Converter
      </h1>

      <p style={{fontSize:"0.9rem",lineHeight:1.4,opacity:0.8}}>
        Instantly convert between mm, cm, m, km, inch, ft, yd, and mile.
        <br/>
        {/* This is where we'll inject an ad box later */}
        <span style={{
          display:"inline-block",
          marginTop:"8px",
          padding:"8px 12px",
          border:"1px dashed #aaa",
          borderRadius:"6px",
          fontSize:"0.8rem",
          background:"#fafafa"
        }}>
          [Your Ad can go here later]
        </span>
      </p>

      <Converter units={units} factors={factors} />

      <FAQ />

      <footer style={{marginTop:"32px",fontSize:"12px",opacity:.7}}>
        <p>© {new Date().getFullYear()} Unit Convert Pro</p>
        <p>
          <a href="/privacy.html" style={{color:"#555",textDecoration:"underline"}}>
            Privacy Policy
          </a>{" "}
          • Contact: hello@example.com
        </p>
      </footer>
    </main>
  );
}

function Converter({ units, factors }) {
  const [val, setVal] = useState("1");
  const [from, setFrom] = useState("m");
  const [to, setTo] = useState("ft");

  const mm = parseFloat(val || "0") * (factors[from] || 1);
  const out = mm / (factors[to] || 1);

  return (
    <section style={{
      display:"grid",
      gap:"12px",
      marginTop:"16px",
      padding:"16px",
      border:"1px solid #e5e7eb",
      borderRadius:"8px",
      background:"#ffffff",
      boxShadow:"0 2px 6px rgba(0,0,0,0.05)"
    }}>
      <label style={{display:"grid",gap:"4px",fontSize:"0.9rem"}}>
        Value
        <input
          value={val}
          onChange={e => setVal(e.target.value)}
          style={{
            width:"100%",
            padding:"12px",
            border:"1px solid #ccc",
            borderRadius:"8px",
            fontSize:"1rem"
          }}
        />
      </label>

      <div style={{
        display:"grid",
        gridTemplateColumns:"1fr 1fr",
        gap:"12px"
      }}>
        <label style={{display:"grid",gap:"4px",fontSize:"0.9rem"}}>
          From
          <select
            value={from}
            onChange={e => setFrom(e.target.value)}
            style={{
              width:"100%",
              padding:"12px",
              border:"1px solid #ccc",
              borderRadius:"8px",
              fontSize:"1rem"
            }}
          >
            {units.map(u => <option key={u}>{u}</option>)}
          </select>
        </label>

        <label style={{display:"grid",gap:"4px",fontSize:"0.9rem"}}>
          To
          <select
            value={to}
            onChange={e => setTo(e.target.value)}
            style={{
              width:"100%",
              padding:"12px",
              border:"1px solid #ccc",
              borderRadius:"8px",
              fontSize:"1rem"
            }}
          >
            {units.map(u => <option key={u}>{u}</option>)}
          </select>
        </label>
      </div>

      <div style={{
        padding:"16px",
        background:"#f8fafc",
        border:"1px solid #e5e7eb",
        borderRadius:"8px",
        fontSize:"1rem",
        fontWeight:500
      }}>
        <strong>Result: </strong>
        {Number.isFinite(out) ? out : 0}
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section style={{marginTop:"32px"}}>
      <h2 style={{fontSize:"1.1rem",fontWeight:600,marginBottom:"8px"}}>
        FAQ: Length Conversion
      </h2>
      <details style={{marginBottom:"8px",borderBottom:"1px solid #eee",paddingBottom:"8px"}}>
        <summary style={{cursor:"pointer",fontWeight:500}}>
          How do I convert cm to inches?
        </summary>
        <p style={{fontSize:"0.9rem",lineHeight:1.4}}>
          1 inch = 2.54 cm. Just type your value, choose “cm” in From and
          “inch” in To.
        </p>
      </details>
      <details style={{marginBottom:"8px",borderBottom:"1px solid #eee",paddingBottom:"8px"}}>
        <summary style={{cursor:"pointer",fontWeight:500}}>
          Is this calculator free?
        </summary>
        <p style={{fontSize:"0.9rem",lineHeight:1.4}}>
          Yes. 100% free. No login. You can even use it offline after it loads.
        </p>
      </details>
      <details style={{borderBottom:"1px solid #eee",paddingBottom:"8px"}}>
        <summary style={{cursor:"pointer",fontWeight:500}}>
          Will you add more conversions?
        </summary>
        <p style={{fontSize:"0.9rem",lineHeight:1.4}}>
          Yes: weight, area, temperature, etc.
        </p>
      </details>
    </section>
  );
}
