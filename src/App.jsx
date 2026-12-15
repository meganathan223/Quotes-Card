import { useEffect, useState } from "react";

function App() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        const response = await fetch("https://dummyjson.com/quotes");
        const data = await response.json();
        setQuotes(data.quotes);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchQuotes();
  }, []);

  return (
    <>
      <div className="bg-slate-100 text-slate-700 h-screen w-full  flex justify-center flex-col">
        <div className="w-full overflow-hidden py-6 mask-[linear-gradient(to_right,transparent,white_10%,white_90%,transparent)] ">
          <div className="w-max flex animate-infinite-scroll lg:[animation-duration:40s] hover:[animation-play-state:paused] ">
            {[...quotes.slice(0, 15), ...quotes.slice(0, 15)].map((card, i) => (
              <div
                key={i}
                aria-hidden={i >= quotes.length / 2}
                className="pr-6"
              >
                <div className="w-72 h-72 rounded-xl border border-gray-200 bg-white p-6 shadow-lg  flex justify-center flex-col transition-transform hover:scale-[1.1]">
                  <h3 className="font-semibold text-slate-900">{card.quote}</h3>
                  <p className="mt-2 text-sm text-slate-600 text-right">
                    - {card.author}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <h1 className="text-4xl text-center text-slate-900 font-semibold">
          Quotes Card
        </h1>

        <div className="w-full overflow-hidden py-6 mask-[linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
          <div className="w-max flex animate-infinite-scroll lg:[animation-duration:40s] hover:[animation-play-state:paused] [animation-direction:reverse]">
            {[...quotes.slice(15, 30), ...quotes.slice(15, 30)].map(
              (card, i) => (
                <div
                  key={i}
                  aria-hidden={i >= quotes.length / 2}
                  className="pr-6"
                >
                  <div className="w-72 h-72 rounded-xl border border-gray-200 bg-white p-6 shadow-lg  flex justify-center flex-col transition-transform hover:scale-[1.1]">
                    <h3 className="font-semibold text-slate-900">
                      {card.quote}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 text-right align-baseline">
                      - {card.author}
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
