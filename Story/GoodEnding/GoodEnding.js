const characters = {
  "Người kể chuyện": document.getElementById("character1"),
  "Công chúa": document.getElementById("character2"),
  "Ma Vương": document.getElementById("character3"),
  "Mạo hiểm giả": document.getElementById("character4"),
  "Dơi đá": document.getElementById("character5"),
  Vua: document.getElementById("character6"),
};

const sentences = [
    {
      speakers: ["Người kể chuyện"],
      mainSpeaker: "Người kể chuyện",
      background: "url(../../Image/Story/5AnhHungCuaCongChua.jpg)",
    },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Cuối cùng, sau bao thử thách gian nan và những câu đố hóc búa, mạo hiểm giả đã thành công giải cứu công chúa Tina khỏi hầm ngục tối tăm của Ma Vương Kai. Trên đường trở về, ánh nắng chiếu rọi qua từng tán lá, gió nhẹ thổi qua mái tóc, công chúa nhìn anh với đôi mắt biết ơn.",
    background: null,
    voice: '../../Voice/NguoiKeChuyen/Good/VoiNKCG1.mp3',
  },
  {
    speakers: ["Công chúa"],
    mainSpeaker: "Công chúa",
    text: "Cảm ơn ngài… nếu không có ngài, chắc tôi đã không thể quay về được nữa…",
    background: null,
    voice: '../../Voice/CongChua/VoiCC1.mp3',
  },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Mạo hiểm giả chỉ mỉm cười, rồi nắm tay nhau trở về vương quốc Lambo.",
    background: null,
    voice: '../../Voice/NguoiKeChuyen/Good/VoiNKCG2.mp3',
  },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Khi hai người trở về vương quốc Lambo, nhà vua vô cùng vui mừng và giữ đúng lời hứa, trao cho anh phần thưởng một triệu viên Tifali – số tiền đủ để anh tiếp tục hành trình phiêu lưu khắp mọi vùng đất.",
    background: "url(../../Image/Story/6VuongQuocLamBo.jpg)",
    voice: '../../Voice/NguoiKeChuyen/Good/VoiNKCG3.mp3',
  },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Mạo hiểm giả không ở lại lâu. Sau khi nhận phần thưởng, anh từ chối những bữa tiệc linh đình và những lời ca ngợi. Trái tim anh vẫn thuộc về những chuyến đi, những vùng đất chưa ai đặt chân tới.",
    background: null,
    voice: '../../Voice/NguoiKeChuyen/Good/VoiNKCG4.mp3',
  },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Trước khi rời đi, anh quay đầu lại, nhìn về phía hoàng cung một lần nữa, rồi lặng lẽ bước đi, để lại sau lưng những lời gọi với theo.",
    background: "url(../../Image/Story/7TiepTucPhieuLuu.jpg)",
    voice: '../../Voice/NguoiKeChuyen/Good/VoiNKCG5.mp3',
  },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Hành trình cứu công chúa đã kết thúc…",
    background: null,
    voice: '../../Voice/NguoiKeChuyen/Good/VoiNKCG6.mp3',
  },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Nhưng chuyến phiêu lưu của anh thì vẫn còn.",
    background: null,
    voice: '../../Voice/NguoiKeChuyen/Good/VoiNKCG7.mp3',
  },
  // { speakers: ['a'], mainSpeaker: 'a', text: "", background: null },
];

let currentSentence = 0;
let currentCharIndex = 0;
let isTyping = false;

const textBox = document.getElementById("textBox");
const nameBox = document.getElementById("nameBox");
const contentBox = document.getElementById("contentBox");
const background = document.getElementById("background");
const fadeScreen = document.getElementById("fadeScreen");
const voicePlayer = document.getElementById("voicePlayer");

const character1 = document.getElementById("character1");
const character2 = document.getElementById("character2");
const character3 = document.getElementById("character3");
const character4 = document.getElementById("character4");
const character5 = document.getElementById("character5");
const character6 = document.getElementById("character6");

let typingInterval;

function playVoice(voiceFile) {
  if (voiceFile) {
    voicePlayer.src = voiceFile;
    voicePlayer.play();
  }
}

let isTransitioning = false; // ✅ Thêm biến kiểm soát

function fadeToScene(newBackground, callback) {
  isTransitioning = true; // ✅ Bắt đầu chuyển cảnh -> khoá nhấn

  fadeScreen.classList.add("fade-in");

  setTimeout(() => {
    if (newBackground) {
      background.style.backgroundImage = newBackground;
    }

    fadeScreen.classList.remove("fade-in");
    fadeScreen.classList.add("fade-out");

    setTimeout(() => {
      fadeScreen.classList.remove("fade-out");

      isTransitioning = false; // ✅ Kết thúc chuyển cảnh -> mở khoá nhấn
      if (callback) callback();
    }, 500);
  }, 500);
}

function typeSentence() {
  isTyping = true;
  const sentence = sentences[currentSentence];
  nameBox.textContent = sentence.mainSpeaker; // Hiển thị tên các nhân vật
  contentBox.textContent = "";
  currentCharIndex = 0;

  // Phát giọng nói
  playVoice(sentence.voice);
  // Ẩn tất cả nhân vật
  for (let name in characters) {
    const char = characters[name];
    char.style.display = "none";
    char.classList.remove("bounce-up", "dimmed");
  }

  // Hiện các nhân vật trong câu
  sentence.speakers.forEach((speaker) => {
    const char = characters[speaker];
    char.style.display = "block";

    if (speaker === sentence.mainSpeaker) {
      // Reset và thêm lại animation mỗi lần
      char.classList.remove("bounce-up");
      void char.offsetWidth; // Reflow để đảm bảo animation chạy lại
      char.classList.add("bounce-up");
    } else {
      char.classList.add("dimmed");
    }
  });

  // Gõ từng chữ
  typingInterval = setInterval(() => {
    if (currentCharIndex < sentence.text.length) {
      contentBox.textContent += sentence.text[currentCharIndex];
      currentCharIndex++;
    } else {
      clearInterval(typingInterval);
      isTyping = false;
    }
  }, 20);
}

textBox.addEventListener("click", () => {
  // ✅ Nếu đang chuyển cảnh thì bỏ qua nhấn
  if (isTransitioning) return;

  if (isTyping) {
    clearInterval(typingInterval);
    contentBox.textContent = sentences[currentSentence].text;
    isTyping = false;
  } else {
    currentSentence++;
    if (currentSentence < sentences.length) {
      const sentence = sentences[currentSentence];

      if (sentence.background) {
        fadeToScene(sentence.background, typeSentence);
      } else {
        typeSentence();
      }
    } else {
      nameBox.textContent = "";
      // contentBox.textContent = 'Kết thúc!';
      textBox.style.cursor = "default";
      textBox.style.transition = "opacity 0.5s ease";
      textBox.style.opacity = "0";

      character1.style.cursor = "default";
      character1.style.transition = "opacity 0.5s ease";
      character1.style.opacity = "0";

      character5.style.cursor = "default";
      character5.style.transition = "opacity 0.5s ease";
      character5.style.opacity = "0";

      // Sau khi mờ xong thì ẩn hẳn
      setTimeout(() => {
        textBox.style.display = "none";
      }, 500);
      
  const blackScreen = document.getElementById("black-screen");
  blackScreen.style.display = "flex";
  blackScreen.style.opacity = 0;

  // Bắt buộc phải chờ 1 chút để trình duyệt render lại display, sau đó mới tăng opacity
  setTimeout(() => {
    blackScreen.style.opacity = 1;
  }, 50); // Delay nhỏ để trình duyệt nhận diện sự thay đổi

  // Sau khi màn hình đã đen hoàn toàn, chuyển phòng
  setTimeout(() => {
    window.location.href = "../../CreditsGame/credits.html";
  }, 1000); // 1 giây, khớp với hiệu ứng mờ dần
    }
  }
});

const blackScreen = document.getElementById("black-screen");

window.onload = function () {
  setTimeout(() => {
    blackScreen.style.opacity = 0;

    // Sau khi hoàn thành hiệu ứng, ẩn lớp phủ
    setTimeout(() => {
      blackScreen.style.display = "none";

    }, 1000);

  }, 1000); // Delay bao lâu trước khi mờ (ở đây là 1 giây)
}
// Bắt đầu câu đầu tiên
fadeToScene(sentences[0].background, typeSentence);
document.getElementById("backgroundMusic").volume = 0;
function skipScene() {
  // Hiện hộp thoại xác nhận
  document.getElementById('confirmBox').style.display = 'block';
}

function confirmSkip() {
  // Chuyển cảnh khi nhấn Có
    window.location.href = "../../CreditsGame/credits.html";
}

function cancelSkip() {
  // Ẩn hộp thoại khi nhấn Không
  document.getElementById('confirmBox').style.display = 'none';
}
