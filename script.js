const chatMessages = document.getElementById("chatMessages");

  function sendChat() {
    const input = document.getElementById("chatInput");
    const text = input.value.trim();
    if (!text) return;
    appendMessage("You", text, "user");
    input.value = "";

    setTimeout(() => {
      const response = generateSmartResponse(text);
      appendMessage("Bot", response, "bot");
    }, 800);
  }

  function appendMessage(sender, text, className) {
    const msg = document.createElement("div");
    msg.className = `message ${className}`;
    msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function generateSmartResponse(input) {
    const lower = input.toLowerCase();

    // Faskhad & Local
    if (lower.includes("faskhad")) return "Faskhad Computer Technology offers web development, IT consulting, and digital solutions in Oyo, Nigeria.";
    if (lower.includes("services")) return "We provide software development, web/mobile apps, ID card printing, and digital solutions.";
    if (lower.includes("contact")) return "Call: 07064497723/09074113307 or Email: faskhadcomputertechnology@gmail.com";
    if (lower.includes("location")) return "We are located at No A3, Asimiyu Alarape Street, Oyo, Nigeria.";
    if (lower.includes("fawaz")) return "The CEO of Faskhad Computer Technology.";
    if (lower.includes("bank")) return "Opay, 7025877601, Fatai Adeshina Kareem.";
    if (lower.includes("CEO")) return "The CEO of Faskhad Computer Technology is Fawaz Abdulkareem.";
    if (lower.includes("founder")) return "The founder of Faskhad Computer Technology is Fawaz Abdulkareem.";

    // Greetings
    if (lower.includes("hello") || lower.includes("hi")) return "Hello! How can I assist you today?";
    if (lower.includes("thank")) return "You're welcome! Let me know if you need anything else.";
    if (lower.includes("bye")) return "Goodbye! Have a great day!";

    // General Knowledge
    if (lower.includes("ai")) return "AI stands for Artificial Intelligence — machines that simulate human intelligence.";
    if (lower.includes("html")) return "HTML stands for HyperText Markup Language, used to structure web pages.";
    if (lower.includes("css")) return "CSS stands for Cascading Style Sheets — it controls the layout and design of HTML.";
    if (lower.includes("javascript")) return "JavaScript is a programming language used for interactive web pages.";
    if (lower.includes("python")) return "Python is a high-level programming language known for its readability and simplicity.";
    if (lower.includes("linux")) return "Linux is an open-source operating system used in servers, desktops, and more.";
    if (lower.includes("what is the internet")) return "The internet is a global network that connects computers worldwide.";
    if (lower.includes("google")) return "Google is a multinational tech company known for its search engine and cloud services.";

    // World Knowledge
    if (lower.includes("capital of nigeria")) return "The capital of Nigeria is Abuja.";
    if (lower.includes("president of nigeria")) return "As of 2025, the President of Nigeria is Bola Ahmed Tinubu.";
    if (lower.includes("currency of nigeria")) return "The currency of Nigeria is the Naira (₦).";
    if (lower.includes("largest country")) return "Russia is the largest country in the world by land area.";
    if (lower.includes("smallest country")) return "The smallest country in the world is Vatican City.";
    if (lower.includes("continents")) return "There are 7 continents: Africa, Antarctica, Asia, Europe, North America, Oceania, South America.";

    // Famous People
    if (lower.includes("elon musk")) return "Elon Musk is the CEO of Tesla, SpaceX, and founder of X (formerly Twitter).";
    if (lower.includes("mark zuckerberg")) return "Mark Zuckerberg is the co-founder and CEO of Meta (Facebook).";
    if (lower.includes("aliko dangote")) return "Aliko Dangote is a Nigerian billionaire and Africa's richest man, known for Dangote Group.";
    if (lower.includes("muhammad") && lower.includes("prophet")) return "Prophet Muhammad (PBUH) is the founder of Islam and considered the last prophet.";
    if (lower.includes("jesus")) return "Jesus is the central figure of Christianity and is considered a prophet in Islam.";

    // Math & Science
    if (lower.includes("2+2")) return "2 + 2 = 4.";
    if (lower.includes("square root of 25")) return "The square root of 25 is 5.";
    if (lower.includes("what is pi")) return "Pi (π) is approximately 3.14159, used in circle calculations.";
    if (lower.includes("gravity")) return "Gravity is the force that attracts objects toward one another — 9.8 m/s² on Earth.";
    if (lower.includes("speed of light")) return "The speed of light is 299,792 kilometers per second.";
    if (lower.includes("water boils")) return "Water boils at 100°C or 212°F at sea level.";

    // Health & Body
    if (lower.includes("human brain")) return "The human brain has about 86 billion neurons.";
    if (lower.includes("heart")) return "The human heart beats about 100,000 times a day.";
    if (lower.includes("blood")) return "Blood transports oxygen and nutrients throughout the body.";

    // Religion & Philosophy
    if (lower.includes("what is islam")) return "Islam is a monotheistic religion based on the teachings of Prophet Muhammad (PBUH).";
    if (lower.includes("what is christianity")) return "Christianity is a monotheistic religion based on the life and teachings of Jesus Christ.";
    if (lower.includes("bible")) return "The Bible is the holy scripture of Christians.";
    if (lower.includes("quran")) return "The Quran is the holy book of Islam, believed to be the word of God revealed to Muhammad.";

    // Random Fun Facts
    if (lower.includes("tallest building")) return "The tallest building in the world is the Burj Khalifa in Dubai.";
    if (lower.includes("deepest ocean")) return "The Mariana Trench in the Pacific Ocean is the deepest oceanic trench.";
    if (lower.includes("largest animal")) return "The blue whale is the largest animal to have ever existed.";

    return "I’m still learning! Try asking about science, history, programming, geography, or anything interesting!";
  }