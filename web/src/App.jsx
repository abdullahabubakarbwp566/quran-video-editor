import { useState } from "react";

function App() {
  const [surah, setSurah] = useState(1);
  const [ayah, setAyah] = useState(1);
  const [data, setData] = useState(null);
  const [lang, setLang] = useState("urdu");

  const fetchAyah = async () => {
    const res = await fetch(
      `http://localhost:4000/api/ayah/${surah}/${ayah}`
    );
    const json = await res.json();
    setData(json);
    setLang(Object.keys(json.translations)[0]);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white max-w-xl w-full rounded-xl shadow p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">
          Quran Video Editor
        </h1>

        <div className="flex gap-2">
          <input
            type="number"
            value={surah}
            onChange={(e) => setSurah(e.target.value)}
            className="border p-2 rounded w-1/2"
            placeholder="Surah"
          />
          <input
            type="number"
            value={ayah}
            onChange={(e) => setAyah(e.target.value)}
            className="border p-2 rounded w-1/2"
            placeholder="Ayah"
          />
        </div>

        <button
          onClick={fetchAyah}
          className="w-full bg-green-600 text-white p-2 rounded"
        >
          Fetch Ayah
        </button>

        {data && (
          <>
            <div className="text-xl text-right leading-loose">
              {data.arabic}
            </div>

            <select
              className="w-full border p-2 rounded"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
            >
              {Object.keys(data.translations).map(
                (key) => (
                  <option key={key} value={key}>
                    {key}
                  </option>
                )
              )}
            </select>

            <div className="bg-gray-50 border rounded p-3">
              {data.translations[lang]}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
