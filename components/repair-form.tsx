"use client";

// The form of a repair: the bike and the work.
import { useState } from "react";

type Bike = { id: number; brand: string };

export function RepairForm({ bikes, action }: { bikes: Bike[]; action: (form: FormData) => Promise<void> }) {
  const [work, setWork] = useState("");
  return (
    <form action={action}>
      <label>Bike<select name="bike">{bikes.map((bike) => <option key={bike.id} value={bike.id}>{bike.brand}</option>)}</select></label>
      <label>Work<input name="work" value={work} onChange={(event) => setWork(event.target.value)} /></label>
      <button disabled={!work}>Start</button>
    </form>
  );
}
