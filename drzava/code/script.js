const countryData = {
  RS: {
    title: "Srbija",
    text: "Srbija se nalazi na Balkanskom poluostrvu u jugoistočnoj Evropi. Glavni grad je Beograd. Srbija ima bogatu istoriju, kulturu i značajan geografski položaj između istoka i zapada."
  },

  HU: {
    title: "Mađarska",
    text: "Mađarska je država u centralnoj Evropi. Glavni grad je Budimpešta, koja se nalazi na reci Dunav. Mađarska je poznata po svojoj istoriji, termalnim banjama i kulturnom nasleđu."
  },

  RU: {
    title: "Rumunija",
    text: "Rumunija se nalazi u istočnoj Evropi. Glavni grad je Bukurešt. Veći deo zemlje obuhvata Karpatsko gorje, a Rumunija je poznata po legendama o Transilvaniji."
  },

  BG: {
    title: "Bugarska",
    text: "Bugarska je balkanska država u jugoistočnoj Evropi. Glavni grad je Sofija. Bugarska ima izlaz na Crno more i dugu tradiciju u kulturi i obrazovanju."
  },

  MK: {
    title: "Severna Makedonija",
    text: "Severna Makedonija se nalazi na Balkanskom poluostrvu. Glavni grad je Skoplje. Zemlja je poznata po planinama, jezerima i bogatoj istoriji."
  },

  AL: {
    title: "Albanija",
    text: "Albanija se nalazi na zapadu Balkanskog poluostrva. Ima izlaz na Jadransko i Jonsko more. Glavni grad je Tirana."
  },

  ME: {
    title: "Crna Gora",
    text: "Crna Gora je balkanska država sa izlazom na Jadransko more. Glavni grad je Podgorica. Poznata je po planinama, moru i nacionalnim parkovima."
  },

  BiH: {
    title: "Bosna i Hercegovina",
    text: "Bosna i Hercegovina se nalazi na Balkanskom poluostrvu. Glavni grad je Sarajevo. Zemlja ima raznovrsnu kulturu i složenu istoriju."
  },

  CR: {
    title: "Hrvatska",
    text: "Hrvatska se nalazi u jugoistočnoj Evropi i ima dugu jadransku obalu. Glavni grad je Zagreb. Poznata je po turizmu, ostrvima i istorijskim gradovima."
  }
};

const flags = document.querySelectorAll(".flag");
let currentAudio = null;

flags.forEach(flag => {
  const code = flag.dataset.country;
  const audio = document.getElementById("anthem-" + code);

  // Play on hover
  flag.addEventListener("mouseenter", () => {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    currentAudio = audio;
    audio.play();
  });

  // Stop on leave
  flag.addEventListener("mouseleave", () => {
    audio.pause();
    audio.currentTime = 0;
  });

  // Popup on click
  flag.addEventListener("click", () => {
    document.getElementById("popup-title").textContent =
      countryData[code].title;
    document.getElementById("popup-text").textContent =
      countryData[code].text;

    document.getElementById("popup").classList.remove("hidden");
  });
});

// Close popup
document.getElementById("popup-close").onclick = () => {
  document.getElementById("popup").classList.add("hidden");
};
