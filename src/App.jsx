import { useState, useEffect } from "react";

export default function App() {

  // =========================
  // STATE (data)
  // =========================

  // input-kentät
  const [shelfName, setShelfName] = useState("");
  const [count, setCount] = useState(10);

  // kaikki hyllyt (lista)
  const [allShelves, setAllShelves] = useState([]);

  const [loaded, setLoaded] = useState(false);


  // =========================
  // LADATAAN data localStoragesta kun app käynnistyy
  // =========================
useEffect(() => {
  const saved = localStorage.getItem("shelves");

  if (saved) {
    setAllShelves(JSON.parse(saved));
  }

  setLoaded(true);
}, []);





useEffect(() => {
  const saved = localStorage.getItem("shelves");

  if (saved) {
    setAllShelves(JSON.parse(saved));
  }

  setLoaded(true);
}, []);



  // =========================
  // TALLENNETAAN data localStorageen aina kun muuttuu
  // =========================
  useEffect(() => {
  if (!loaded) return;

  localStorage.setItem("shelves", JSON.stringify(allShelves));
}, [allShelves, loaded]);


  // =========================
  // FUNKTIO: luo uusi hylly
  // =========================
  function createShelf(e) {
    e.preventDefault();

    const newShelf = {
      id: Date.now(), // uniikki id
      name: shelfName,
      items: Array.from({ length: count }, (_, i) => ({
        id: i,
        color: "#ddd",
      })),
    };

    setAllShelves([...allShelves, newShelf]);

    // tyhjennetään inputit
    setShelfName("");
    setCount(0);
  }

  // =========================
  // FUNKTIO: vaihda väriä
  // =========================
  function changeColor(shelfId, itemId) {
    const colors = ["#ddd", "black", "gray", "white", "red", "green"];

    const updatedShelves = allShelves.map((shelf) => {
      if (shelf.id !== shelfId) return shelf;

      const updatedItems = shelf.items.map((item) => {
        if (item.id !== itemId) return item;

        const currentIndex = colors.indexOf(item.color);
        const nextColor = colors[(currentIndex + 1) % colors.length];

        return { ...item, color: nextColor };
      });

      return { ...shelf, items: updatedItems };
    });

    setAllShelves(updatedShelves);
  }

  // =========================
  // UI alkaa tästä
  // =========================
  return (
    <div style={{ padding: 20 }}>
      <h1>Hyllypaikat</h1>

      {/* =========================
          FORM: uuden hyllyn luonti
         ========================= */}
      <form onSubmit={createShelf}>
        <input
          placeholder="Hyllyn nimi (max 20 merkkiä)"
          value={shelfName}
          maxLength={20}
          onChange={(e) => setShelfName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Määrä (5–100)"
          min={5}
          max={100}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        />

        <button type="submit">Luo hylly</button>
      </form>

      {/* =========================
          LISTA: kaikki hyllyt
         ========================= */}
      {allShelves.map((shelf) => (
        <div key={shelf.id} style={{ marginTop: 30 }}>
          
          {/* Hyllyn nimi */}
          <h2>{shelf.name}</h2>

          <button
  onClick={() => {
    const filtered = allShelves.filter((s) => s.id !== shelf.id);
    setAllShelves(filtered);
  }}
>
  Poista hylly
</button>

          {/* =========================
              GRID: hyllypaikat
             ========================= */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {shelf.items.map((item) => (
              <div
                key={item.id}

                // klikattaessa vaihdetaan väri
                onClick={() => changeColor(shelf.id, item.id)}

                style={{
                  width: 40,
                  height: 40,
                  background: item.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  border: "1px solid #000",
                }}
              >
                {item.id + 1}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}