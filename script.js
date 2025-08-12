let Myapi = "phZjimGRzCHE46QAbEtJCQ==VkBbx0MPPqECd9w9"
let apiKey = "https://api.api-ninjas.com/v1/quotes"
let ShowText = document.getElementById("quoteDisplay");
let InputAreas = document.getElementById("input")
let timer = document.getElementById("timer");
let corrects = 0;
let mistakes = 0;
let count = 60;
let wps;
let Startime;
let endtime;
let interval;
let clicked = false;
let accurayelm = document.getElementById("accuracy")
let stats = document.getElementById("stats");
let correctTrue = true;
let correctElm = document.getElementById("correct");
let Startbtn = document.getElementById("start");
let Stopbtn = document.getElementById("stop");
let mistakeElm = document.getElementById("mistake");
let ElmWps = document.getElementById("wps")

async function FetchingQuote() {
    try {
        let response = await fetch(apiKey, {
            method: "GET",
            headers: {
                "X-Api-Key": Myapi
            }
        });
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        let data = await response.json();
        displayQuote(data);
    } catch (error) {
        console.error("There was a problem with the fetch operation:", error);
    }
}

function displayQuote(data) {
    const QuoteText = data[0].quote;
    const SplitQuote = QuoteText.split("");
    InputAreas.value = ""
    SplitQuote.forEach(Words => {
        const span = document.createElement("span");
        span.innerText = Words;
        ShowText.appendChild(span);
    });

    interval = setInterval(() => {
        if (count > 0) {
            count--;
            timer.innerText = `Time left: ${count}s`;
        } else if (count === 0) {
            clearInterval(interval);
        }

        timer.innerText = `Time left: ${count}s`;
    }, 1000);

    Startime = Date.now();

}

InputAreas.addEventListener("input", (Input) => {
    let typed = Input.target.value;
    let spans = document.querySelectorAll("#quoteDisplay span");

    spans.forEach((span, index) => {
        if (typed[index] == null) {
            span.classList.remove("correct");
            span.classList.remove("incorrect");
        } else if (typed[index] === span.innerText) {
            span.classList.add("correct");
            span.classList.remove("incorrect");
            correctTrue = true;
        } else if (typed[index] !== span.innerText) {
            span.classList.add("incorrect");
            span.classList.remove("correct");
            correctTrue = false;
        }
        if (InputAreas.value.length === spans.length) {
            showStats()
            Stopbtn.removeEventListener("click", stop);
        }
    });

    if (correctTrue) {
        corrects++;
    } else if (correctTrue === false) {
        mistakes++;
        mistakeElm.innerText = mistakes;
    }

});


function showStats() {
    endtime = (Date.now() - Startime) / 1000 / 60;
    stats.style.display = "block";
    mistakeElm.innerText = mistakes;
    clearInterval(interval);
    wps = Math.floor((InputAreas.value.length / 5) / endtime);
    ElmWps.textContent = `Your Wps is ${wps}`;
    accurayelm.textContent = `Your Accuracy is ${((corrects / (corrects + mistakes)) * 100).toFixed(2)}%`;
    InputAreas.disabled = true;
}

Stopbtn.addEventListener("click", function stop() {
    timer.style.display = "none";
    showStats()
})

Startbtn.addEventListener("click", () => {

    if (!clicked) {
        FetchingQuote()
        clicked = true;
    }
    Startbtn.style.display = "none";
});

