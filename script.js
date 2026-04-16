const quizData = {
  penjumlahan: {
    title: "Penjumlahan",
    questions: [
      {
        question: "Perpustakaan sekolah menerima sumbangan 168 buku cerita pada hari Senin, 247 buku pengetahuan pada hari Selasa, dan 189 buku komik edukasi pada hari Rabu. Berapa jumlah seluruh buku sumbangan yang diterima perpustakaan selama tiga hari itu?",
        choices: ["594 buku", "604 buku", "614 buku", "624 buku"],
        answer: 1,
        explanation: "168 + 247 + 189 = 604, jadi jumlah seluruh buku sumbangan adalah 604 buku."
      },
      {
        question: "Dalam bazar kelas, kelompok A memperoleh Rp275.000 dari penjualan makanan, kelompok B memperoleh Rp186.000 dari minuman, dan kelompok C memperoleh Rp329.000 dari hasil kerajinan. Berapa total uang yang terkumpul dari ketiga kelompok tersebut?",
        choices: ["Rp780.000", "Rp790.000", "Rp800.000", "Rp810.000"],
        answer: 1,
        explanation: "Rp275.000 + Rp186.000 + Rp329.000 = Rp790.000."
      },
      {
        question: "Pak Tono memanen 136 kilogram mangga dari kebun pertama, 158 kilogram dari kebun kedua, 174 kilogram dari kebun ketiga, dan 129 kilogram dari kebun keempat. Berapa kilogram total panen mangga Pak Tono?",
        choices: ["587 kg", "597 kg", "607 kg", "617 kg"],
        answer: 1,
        explanation: "136 + 158 + 174 + 129 = 597 kilogram."
      },
      {
        question: "Pada lomba kebersihan, kelas V mengumpulkan 95 botol plastik, 127 kertas bekas, 88 kaleng, dan 146 kardus kecil untuk didaur ulang. Jika seluruh benda itu dihitung sebagai satuan barang, berapa total barang yang dikumpulkan?",
        choices: ["446 barang", "456 barang", "466 barang", "476 barang"],
        answer: 1,
        explanation: "95 + 127 + 88 + 146 = 456 barang."
      },
      {
        question: "Seorang penjual alat tulis membawa 184 pensil pada pagi hari, lalu mendapat kiriman tambahan 215 pensil dan 178 pensil lagi pada siang hari. Berapa jumlah pensil yang dimiliki penjual tersebut sekarang?",
        choices: ["567 pensil", "577 pensil", "587 pensil", "597 pensil"],
        answer: 1,
        explanation: "184 + 215 + 178 = 577 pensil."
      },
      {
        question: "Dalam kegiatan jalan sehat, peserta dari RW 01 berjumlah 238 orang, RW 02 berjumlah 194 orang, RW 03 berjumlah 221 orang, dan RW 04 berjumlah 207 orang. Berapa total peserta kegiatan jalan sehat itu?",
        choices: ["840 orang", "850 orang", "860 orang", "870 orang"],
        answer: 2,
        explanation: "238 + 194 + 221 + 207 = 860 orang."
      },
      {
        question: "Kantin sekolah menyiapkan 145 roti isi, 132 puding, 157 kotak susu, dan 166 buah pisang untuk acara gizi seimbang. Berapa banyak seluruh makanan dan minuman yang disiapkan?",
        choices: ["580", "590", "600", "610"],
        answer: 2,
        explanation: "145 + 132 + 157 + 166 = 600."
      },
      {
        question: "Sebuah bus wisata membawa 46 penumpang dari terminal pertama, 38 penumpang dari terminal kedua, 57 penumpang dari terminal ketiga, 49 penumpang dari terminal keempat, dan 35 penumpang dari terminal kelima. Berapa jumlah seluruh penumpang yang naik bus wisata itu?",
        choices: ["215 penumpang", "225 penumpang", "235 penumpang", "245 penumpang"],
        answer: 1,
        explanation: "46 + 38 + 57 + 49 + 35 = 225 penumpang."
      },
      {
        question: "Selama pekan bahasa, siswa kelas VI membaca 124 halaman pada hari pertama, 118 halaman pada hari kedua, 137 halaman pada hari ketiga, dan 121 halaman pada hari keempat. Berapa total halaman yang telah dibaca selama empat hari?",
        choices: ["490 halaman", "500 halaman", "510 halaman", "520 halaman"],
        answer: 1,
        explanation: "124 + 118 + 137 + 121 = 500 halaman."
      },
      {
        question: "Ibu membuat tiga jenis kue untuk acara keluarga. Kue nastar berjumlah 156 buah, kastengel 143 buah, putri salju 149 buah, dan kue cokelat 152 buah. Berapa banyak seluruh kue yang dibuat Ibu?",
        choices: ["580 kue", "590 kue", "600 kue", "610 kue"],
        answer: 2,
        explanation: "156 + 143 + 149 + 152 = 600 kue."
      }
    ]
  },
  pengurangan: {
    title: "Pengurangan",
    questions: [
      {
        question: "Gudang sekolah memiliki 845 lembar kertas gambar. Sebanyak 278 lembar digunakan untuk lomba mewarnai dan 196 lembar lagi dipakai untuk tugas seni rupa. Berapa lembar kertas yang masih tersisa di gudang?",
        choices: ["361 lembar", "371 lembar", "381 lembar", "391 lembar"],
        answer: 1,
        explanation: "Jumlah yang digunakan adalah 278 + 196 = 474. Sisa kertas = 845 - 474 = 371 lembar."
      },
      {
        question: "Di sebuah peternakan ada 932 telur ayam yang dikumpulkan pagi ini. Sebanyak 248 telur dijual ke pasar dan 175 telur dikirim ke toko roti. Berapa telur yang masih tersimpan di peternakan?",
        choices: ["499 telur", "509 telur", "519 telur", "529 telur"],
        answer: 1,
        explanation: "Jumlah telur yang keluar adalah 248 + 175 = 423. Sisa telur = 932 - 423 = 509 telur."
      },
      {
        question: "Perpustakaan keliling membawa 760 buku. Di desa pertama dipinjam 185 buku, di desa kedua 146 buku, dan di desa ketiga 129 buku. Berapa buku yang belum dipinjam?",
        choices: ["290 buku", "300 buku", "310 buku", "320 buku"],
        answer: 1,
        explanation: "Total buku dipinjam 185 + 146 + 129 = 460. Sisa buku = 760 - 460 = 300 buku."
      },
      {
        question: "Sebuah toko memiliki stok 1.200 botol air mineral. Pada pagi hari terjual 356 botol, sore hari terjual 289 botol, dan malam hari terjual 174 botol. Berapa botol yang tersisa di toko?",
        choices: ["371 botol", "381 botol", "391 botol", "401 botol"],
        answer: 1,
        explanation: "Total terjual = 356 + 289 + 174 = 819. Sisa botol = 1.200 - 819 = 381 botol."
      },
      {
        question: "Bendahara kelas mencatat kas awal sebesar Rp950.000. Uang itu dipakai untuk membeli alat kebersihan Rp275.000, hadiah lomba Rp185.000, dan konsumsi rapat Rp146.000. Berapa sisa kas kelas sekarang?",
        choices: ["Rp334.000", "Rp344.000", "Rp354.000", "Rp364.000"],
        answer: 1,
        explanation: "Total pengeluaran = Rp275.000 + Rp185.000 + Rp146.000 = Rp606.000. Sisa kas = Rp950.000 - Rp606.000 = Rp344.000."
      },
      {
        question: "Kebun buah menghasilkan 985 jeruk. Sebanyak 267 jeruk dikirim ke pasar utama, 198 ke pasar desa, dan 144 dibagikan kepada warga. Berapa jeruk yang masih ada di kebun?",
        choices: ["366 jeruk", "376 jeruk", "386 jeruk", "396 jeruk"],
        answer: 1,
        explanation: "Total jeruk keluar = 267 + 198 + 144 = 609. Sisa jeruk = 985 - 609 = 376 jeruk."
      },
      {
        question: "Sebuah pabrik mainan memproduksi 1.450 balok susun. Sebanyak 425 balok dikemas pada hari pertama, 318 balok pada hari kedua, dan 276 balok pada hari ketiga. Berapa balok yang belum dikemas?",
        choices: ["421 balok", "431 balok", "441 balok", "451 balok"],
        answer: 1,
        explanation: "Jumlah yang sudah dikemas = 425 + 318 + 276 = 1.019. Sisa = 1.450 - 1.019 = 431 balok."
      },
      {
        question: "Panitia jalan santai menyiapkan 875 kupon doorprize. Saat pendaftaran pagi dibagikan 243 kupon, kemudian 198 kupon saat acara dimulai, dan 167 kupon sesudah istirahat. Berapa kupon yang belum dibagikan?",
        choices: ["257 kupon", "267 kupon", "277 kupon", "287 kupon"],
        answer: 1,
        explanation: "Total kupon dibagikan = 243 + 198 + 167 = 608. Sisa kupon = 875 - 608 = 267 kupon."
      },
      {
        question: "Di kolam budidaya terdapat 1.025 ikan nila. Sebanyak 286 ikan dipanen minggu pertama dan 319 ikan dipanen minggu kedua. Berapa jumlah ikan yang masih tersisa di kolam?",
        choices: ["410 ikan", "420 ikan", "430 ikan", "440 ikan"],
        answer: 1,
        explanation: "Total ikan dipanen = 286 + 319 = 605. Sisa ikan = 1.025 - 605 = 420 ikan."
      },
      {
        question: "Toko buah memiliki 890 apel impor. Pada hari Senin terjual 215 apel, Selasa 184 apel, dan Rabu 209 apel. Berapa apel yang masih ada di toko setelah tiga hari?",
        choices: ["272 apel", "282 apel", "292 apel", "302 apel"],
        answer: 1,
        explanation: "Jumlah apel terjual = 215 + 184 + 209 = 608. Sisa apel = 890 - 608 = 282 apel."
      }
    ]
  },
  perkalian: {
    title: "Perkalian",
    questions: [
      {
        question: "Sebuah koperasi sekolah menyiapkan 24 paket alat tulis. Setiap paket berisi 18 pensil. Berapa jumlah seluruh pensil dalam semua paket tersebut?",
        choices: ["412 pensil", "422 pensil", "432 pensil", "442 pensil"],
        answer: 2,
        explanation: "24 x 18 = 432, jadi jumlah seluruh pensil adalah 432."
      },
      {
        question: "Di aula sekolah terdapat 16 baris kursi. Setiap baris berisi 27 kursi. Berapa jumlah kursi seluruhnya di aula itu?",
        choices: ["422 kursi", "432 kursi", "442 kursi", "452 kursi"],
        answer: 1,
        explanation: "16 x 27 = 432 kursi."
      },
      {
        question: "Sebuah toko roti membuat 35 loyang brownies. Setiap loyang dipotong menjadi 12 bagian sama besar. Berapa potong brownies yang dihasilkan seluruhnya?",
        choices: ["400 potong", "410 potong", "420 potong", "430 potong"],
        answer: 2,
        explanation: "35 x 12 = 420 potong brownies."
      },
      {
        question: "Panitia pentas seni menyiapkan 28 meja. Pada setiap meja diletakkan 14 botol minuman untuk tamu. Berapa jumlah botol minuman yang harus disiapkan panitia?",
        choices: ["372 botol", "382 botol", "392 botol", "402 botol"],
        answer: 2,
        explanation: "28 x 14 = 392 botol."
      },
      {
        question: "Pabrik mainan memproduksi 19 kotak boneka. Setiap kotak berisi 26 boneka kecil. Berapa jumlah seluruh boneka kecil yang diproduksi?",
        choices: ["474 boneka", "484 boneka", "494 boneka", "504 boneka"],
        answer: 2,
        explanation: "19 x 26 = 494 boneka."
      },
      {
        question: "Pada kegiatan menanam pohon, ada 22 kelompok siswa. Masing-masing kelompok menanam 15 bibit pohon. Berapa banyak bibit pohon yang ditanam seluruh siswa?",
        choices: ["320 bibit", "330 bibit", "340 bibit", "350 bibit"],
        answer: 1,
        explanation: "22 x 15 = 330 bibit pohon."
      },
      {
        question: "Seorang pedagang memiliki 18 rak. Setiap rak dapat menampung 32 botol sirup. Jika semua rak terisi penuh, berapa jumlah botol sirup yang ada?",
        choices: ["556 botol", "566 botol", "576 botol", "586 botol"],
        answer: 2,
        explanation: "18 x 32 = 576 botol."
      },
      {
        question: "Dalam lomba membaca, setiap dari 14 kelas diwajibkan mengirim 23 buku untuk pojok baca. Berapa jumlah buku yang terkumpul jika semua kelas mengirim lengkap?",
        choices: ["302 buku", "312 buku", "322 buku", "332 buku"],
        answer: 2,
        explanation: "14 x 23 = 322 buku."
      },
      {
        question: "Sebuah percetakan menerima pesanan 17 bundel kalender. Setiap bundel berisi 28 kalender. Berapa kalender yang harus dicetak oleh percetakan itu?",
        choices: ["456 kalender", "466 kalender", "476 kalender", "486 kalender"],
        answer: 2,
        explanation: "17 x 28 = 476 kalender."
      },
      {
        question: "Untuk kegiatan pramuka, tersedia 26 regu. Setiap regu mendapatkan 13 tali temali. Berapa jumlah tali temali yang diperlukan seluruh regu?",
        choices: ["328 tali", "338 tali", "348 tali", "358 tali"],
        answer: 1,
        explanation: "26 x 13 = 338 tali temali."
      }
    ]
  }
};

const state = {
  materialKey: null,
  currentIndex: 0,
  score: 0,
  selectedAnswer: null,
  shuffledQuestions: []
};

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const materialName = document.getElementById("materialName");
const questionCounter = document.getElementById("questionCounter");
const scoreCounter = document.getElementById("scoreCounter");
const progressFill = document.getElementById("progressFill");
const questionText = document.getElementById("questionText");
const choicesContainer = document.getElementById("choicesContainer");
const feedbackBox = document.getElementById("feedbackBox");
const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");
const retryButton = document.getElementById("retryButton");
const changeMaterialButton = document.getElementById("changeMaterialButton");
const resultMaterial = document.getElementById("resultMaterial");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const materialButtons = document.querySelectorAll(".material-btn");

materialButtons.forEach((button) => {
  button.addEventListener("click", () => startGame(button.dataset.material));
});

nextButton.addEventListener("click", handleNextQuestion);
backButton.addEventListener("click", resetToStart);
retryButton.addEventListener("click", () => startGame(state.materialKey));
changeMaterialButton.addEventListener("click", resetToStart);

function startGame(materialKey) {
  const selectedMaterial = quizData[materialKey];

  if (!selectedMaterial) {
    return;
  }

  state.materialKey = materialKey;
  state.currentIndex = 0;
  state.score = 0;
  state.selectedAnswer = null;
  state.shuffledQuestions = selectedMaterial.questions.map((question) => shuffleChoices(question));

  showScreen("quiz");
  renderQuestion();
}

function shuffleChoices(question) {
  const choices = question.choices.map((choice, index) => ({
    text: choice,
    isCorrect: index === question.answer
  }));

  for (let i = choices.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [choices[i], choices[randomIndex]] = [choices[randomIndex], choices[i]];
  }

  return {
    question: question.question,
    explanation: question.explanation,
    choices
  };
}

function renderQuestion() {
  const currentMaterial = quizData[state.materialKey];
  const currentQuestion = state.shuffledQuestions[state.currentIndex];

  materialName.textContent = `Materi: ${currentMaterial.title}`;
  questionCounter.textContent = `Soal ${state.currentIndex + 1} dari ${state.shuffledQuestions.length}`;
  scoreCounter.textContent = `Skor: ${state.score}`;
  progressFill.style.width = `${(state.currentIndex / state.shuffledQuestions.length) * 100}%`;
  questionText.textContent = currentQuestion.question;
  choicesContainer.innerHTML = "";

  feedbackBox.className = "feedback";
  feedbackBox.textContent = "";
  nextButton.style.display = "none";
  state.selectedAnswer = null;

  currentQuestion.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-btn";
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + index)}. ${choice.text}`;
    button.addEventListener("click", () => selectAnswer(index));
    choicesContainer.appendChild(button);
  });
}

function selectAnswer(choiceIndex) {
  if (state.selectedAnswer !== null) {
    return;
  }

  state.selectedAnswer = choiceIndex;
  const currentQuestion = state.shuffledQuestions[state.currentIndex];
  const choiceButtons = Array.from(document.querySelectorAll(".choice-btn"));
  const isCorrect = currentQuestion.choices[choiceIndex].isCorrect;

  choiceButtons.forEach((button, index) => {
    button.disabled = true;

    if (currentQuestion.choices[index].isCorrect) {
      button.classList.add("correct");
    }

    if (index === choiceIndex && !isCorrect) {
      button.classList.add("wrong");
    }
  });

  if (isCorrect) {
    state.score += 10;
    scoreCounter.textContent = `Skor: ${state.score}`;
    feedbackBox.className = "feedback correct show";
    feedbackBox.textContent = `Jawaban benar. ${currentQuestion.explanation}`;
  } else {
    feedbackBox.className = "feedback wrong show";
    feedbackBox.textContent = `Jawaban belum tepat. ${currentQuestion.explanation}`;
  }

  nextButton.style.display = "inline-flex";
}

function handleNextQuestion() {
  if (state.currentIndex < state.shuffledQuestions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
    return;
  }

  showResult();
}

function showResult() {
  const totalQuestions = state.shuffledQuestions.length;
  const correctAnswers = state.score / 10;
  const currentMaterial = quizData[state.materialKey];
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  resultMaterial.textContent = `Materi yang diselesaikan: ${currentMaterial.title}`;
  finalScore.textContent = `${correctAnswers}/${totalQuestions}`;
  resultMessage.textContent = buildResultMessage(percentage, currentMaterial.title);
  progressFill.style.width = "100%";

  showScreen("result");
}

function buildResultMessage(percentage, title) {
  if (percentage === 100) {
    return `Hebat! Kamu menguasai materi ${title.toLowerCase()} dengan sangat baik.`;
  }

  if (percentage >= 80) {
    return `Bagus sekali. Pemahamanmu pada materi ${title.toLowerCase()} sudah kuat, tinggal sedikit lagi menuju sempurna.`;
  }

  if (percentage >= 60) {
    return `Hasilmu sudah cukup baik. Coba baca soal lebih teliti agar perhitungan pada materi ${title.toLowerCase()} makin akurat.`;
  }

  return `Tetap semangat. Materi ${title.toLowerCase()} ini masih perlu lebih banyak latihan, terutama saat menentukan informasi penting pada cerita soal.`;
}

function resetToStart() {
  state.materialKey = null;
  state.currentIndex = 0;
  state.score = 0;
  state.selectedAnswer = null;
  state.shuffledQuestions = [];
  showScreen("start");
}

function showScreen(screenName) {
  startScreen.classList.remove("active");
  quizScreen.classList.remove("active");
  resultScreen.classList.remove("active");

  if (screenName === "quiz") {
    quizScreen.classList.add("active");
  } else if (screenName === "result") {
    resultScreen.classList.add("active");
  } else {
    startScreen.classList.add("active");
  }
}
