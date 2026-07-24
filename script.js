const btn = document.querySelector("#btn");
const city = document.querySelector("#city");
const weather = document.querySelector("#weather");
const news = document.querySelector("#news");


const GEMINI_API_KEY = "AQ.AbAQ.Ab8RN6K7EqeQcLeVJweFUq1YDnP3yhbh__HFxGkTwLq_no8yrg8RN6Ist0wnl4c8YOoVn16X-V9UCujvJUSUHRy_gE6i9hjBjQ_API_KEY";
btn.addEventListener("click", async () => {

    const cityName = city.value.trim();

    if (cityName === "") {
        alert("Enter City");
        return;
    }

    try {

        // WEATHER API

        const weatherRes = await fetch(
            `https://wttr.in/${cityName}?format=j1`
        );

        const weatherData = await weatherRes.json();

        const current = weatherData.current_condition[0];

        weather.innerHTML = `
        <div class="weather-card">
            <h2>${cityName}</h2>
            <h1>${current.temp_C}°C</h1>
            <p>${current.weatherDesc[0].value}</p>
            <p>Humidity: ${current.humidity}%</p>
            <p>Wind: ${current.windspeedKmph} km/h</p>
        </div>
        `;
        // NEWS API

        const rssUrl =
            `https://news.google.com/rss/search?q=${cityName}`;

        const newsRes = await fetch(
            `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`
        );

        const newsData = await newsRes.json();

        news.innerHTML = "";

        if (!newsData.items) {
            news.innerHTML = "<h2>No News Found</h2>";
            return;
        }

        for (const article of newsData.items.slice(0, 6)) {

            let summary = "Summary not available.";

            try {

                const geminiRes = await fetch(
                    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            contents: [
                                {
                                    parts: [
                                        {
                                            text: `Summarize this news in simple English in 2-3 lines.

Title:
${article.title}

Description:
${article.description || ""}`
                                        }
                                    ]
                                }
                            ]
                        })
                    }
                );

                const geminiData = await geminiRes.json();

                summary =
                    geminiData.candidates?.[0]?.content?.parts?.[0]?.text ||
                    "Summary not available.";

            } catch (err) {
                console.log("Gemini Error:", err);
            }

            news.innerHTML += `
                <div class="news-card">
                    <h3>${article.title}</h3>

                    <p>${summary}</p>

                    <a href="${article.link}" target="_blank">
                        Read More
                    </a>
                </div>
            `;
        }
    }
    catch (err) {
        console.log(err);

        weather.innerHTML = "<h2>Error Loading Weather</h2>";
        news.innerHTML = "<h2>Error Loading News</h2>";
    }

});