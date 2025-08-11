const characters = {
  "Người kể chuyện": document.getElementById("character1"),
  "Công chúa": document.getElementById("character2"),
  "Ma Vương": document.getElementById("character3"),
  "Mạo hiểm giả": document.getElementById("character4"),
  "Dơi đá": document.getElementById("character5"),
  "Vua": document.getElementById("character6"),

  // 'Đêm': document.getElementById('character2')
};

// const sentences = [
//     { speaker: 'Người kể chuyện', text: "Một ngày nọ, tin dữ lan khắp vương quốc Lambo: Công chúa Tina, viên ngọc quý của nhà vua, đã bị Ma Vương Kai bắt đi. Hắn để lại một bức thư ngạo nghễ:", background: 'url(../Image/Story/1TamThipMoiTrenBan.jpg)'},
//     { speaker: 'Ma Vương', text: "'Nếu muốn cứu công chúa bé nhỏ của các ngươi, hãy cử người thông minh nhất đến. Chỉ kẻ đó mới có cơ hội đưa nàng trở về.'", background: null},
// { speaker: 'Đêm', text: "Tôi là Đêm, còn bạn là ai?", background: null, voice: 'voice2.mp3' },
// { speaker: 'Ngày', text: "Tôi là Ngày, rất vui được gặp bạn.", background: 'url(../Image/Phong1PhongMongAo.jpg)', voice: 'voice3.mp3' },
// { speaker: 'Đêm', text: "Chúc bạn một hành trình may mắn!", background: 'url(../Image/Phong2PhongBanGia.jpg)', voice: 'voice4.mp3' }
// ];
const sentences = [
    {
      speakers: ["Người kể chuyện"],
      mainSpeaker: "Người kể chuyện",
      background: "url(../../Image/Story/1TamThipMoiTrenBan.jpg)",
    },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Công chúa Tina bị Ma Vương Kai bắt cóc. Hắn để lại lời nhắn thách thức: 'Muốn cứu công chúa? Hãy cử kẻ thông minh nhất đến đây.'",
    background: null,
    voice: "../../Voice/NguoiKeChuyen/Start/VoiNKCS1.mp3",
  },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Nhà vua, trong cơn tuyệt vọng, ban lệnh: 'Ai cứu được công chúa sẽ nhận một triệu viên Tifali.' Tin tức nhanh chóng lan khắp thành phố.",
    background: "url(../../Image/Story/2NhaVuaRaLenh.jpg)",
    voice: "../../Voice/NguoiKeChuyen/Start/VoiNKCS2.mp3",
  },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Không ai dám nhận. Nhưng bạn, một mạo hiểm giả vô danh, vừa đến Lambo. Ví tiền cạn sạch, phần thưởng đó chính là cơ hội đổi đời. Hành trình của bạn bắt đầu.",
    background: "url(../../Image/Story/3BangthongBao.jpg)",
    voice: "../../Voice/NguoiKeChuyen/Start/VoiNKCS3.mp3",
  },
  {
    speakers: ["Người kể chuyện"],
    mainSpeaker: "Người kể chuyện",
    text: "Trước cổng lâu đài, bạn gặp hai dơi đá canh gác.",
    background: "url(../../Image/Story/4LauDaiMaVuong.jpg)",
    voice: "../../Voice/NguoiKeChuyen/Start/VoiNKCS4.mp3",
  },

  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Mạo hiểm giả",
    text: "Xin chào, cho tôi hỏi công chúa ở đâu?",
    voice:"../../Voice/MaoHiemGia/VoiMHG1.mp3",
  },
  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Dơi đá",
    text: "Ồ, lâu rồi mới thấy một nhân loại thân thiện như này.",
    background: null,
    voice:"../../Voice/DoiDa/VoiDDR1.mp3",
  },
  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Mạo hiểm giả",
    text: "Ý ngươi là sao?",
    background: null,
    voice:"../../Voice/MaoHiemGia/VoiMHG2.mp3",    
  },
  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Dơi đá",
    text: "Không có gì. Để ta hướng dẫn cho ngươi.",
    background: null,
    voice:"../../Voice/DoiDa/VoiDDR2.mp3",
  },

  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Dơi đá",
    text: "Cầm lấy cái đèn này đi. Càng vào sâu nó sẽ càng mờ.",
    background: null,
    voice:"../../Voice/DoiDa/VoiDDR3.mp3",
  },
  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Dơi đá",
    text: "Mỗi phòng có hai thứ: OTT (gợi ý) và NW (mật thư). Giải NW bằng OTT, nhập đáp án vào cửa để đi tiếp.",
    background: null,
    voice:"../../Voice/DoiDa/VoiDDR4.mp3",
  },
  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Dơi đá",
    text: "Giải đúng sẽ nhận được code. Thu thập đủ 5 code để ghép thành mật khẩu cứu công chúa.",
    background: null,
    voice:"../../Voice/DoiDa/VoiDDR5.mp3",
  },
  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Dơi đá",
    text: "Nếu không muốn chơi nữa, hãy hô 'Bỏ cuộc!' để được dịch chuyển ra ngoài an toàn.",
    background: null,
    voice:"../../Voice/DoiDa/VoiDDR6.mp3",
  },
  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Dơi đá",
    text: "Ngươi hiểu chứ?",
    background: null,
    voice:"../../Voice/DoiDa/VoiDDR7.mp3",
  },

  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Mạo hiểm giả",
    text: "Ok! Đã hiểu. Vậy tôi đi nha! À mà ngươi nói 'nhân loại thân thiện' là có ý gì?",
    background: null,
    voice:"../../Voice/MaoHiemGia/VoiMHG3.mp3",
  },
  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Dơi đá",
    text: "Vì kịch bản dài quá, đạo diễn cắt bớt rồi. Ngươi đi lẹ đi, phiền quá!",
    background: null,
    voice:"../../Voice/DoiDa/VoiDDR8.mp3",
  },
  {
    speakers: ["Mạo hiểm giả", "Dơi đá"],
    mainSpeaker: "Mạo hiểm giả",
    text: "Ồ, vậy tôi đi nha! Cảm ơn ngươi nhiều!",
    background: null,
    voice:"../../Voice/MaoHiemGia/VoiMHG4.mp3",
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
    contentBox.textContent = '';
    currentCharIndex = 0;

    // Phát giọng nói
    playVoice(sentence.voice);

    // Ẩn tất cả nhân vật
    for (let name in characters) {
        const char = characters[name];
        char.style.display = 'none';
        char.classList.remove('bounce-up', 'dimmed');
    }

    // Hiện các nhân vật trong câu
    sentence.speakers.forEach(speaker => {
        const char = characters[speaker];
        char.style.display = 'block';

        if (speaker === sentence.mainSpeaker) {
            char.classList.remove('bounce-up');
            void char.offsetWidth;
            char.classList.add('bounce-up');
        } else {
            char.classList.add('dimmed');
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
      textBox.style.cursor = "default";
      textBox.style.transition = "opacity 0.5s ease";
      textBox.style.opacity = "0";

      character4.style.cursor = "default";
      character4.style.transition = "opacity 0.5s ease";
      character4.style.opacity = "0";

      character5.style.cursor = "default";
      character5.style.transition = "opacity 0.5s ease";
      character5.style.opacity = "0";

      // Sau khi mờ xong thì ẩn hẳn
      setTimeout(() => {
        textBox.style.display = "none";

        // ✅ Cho phép nhấn square
        const square = document.querySelector(".square");
        square.style.pointerEvents = "auto"; // Cho phép nhấn

        // ✅ Hiện dòng chữ bay xuống sau khi kết thúc hội thoại
        const flyText = document.getElementById("fly-text");
        setTimeout(() => {
          flyText.style.animation = "slideDownFade 3s forwards";
        }, 1000);

      }, 500);
    }
  }
});


// Bắt đầu câu đầu tiên
fadeToScene(sentences[0].background, typeSentence);

function openInputBox() {
  // Làm màn hình tối lại
  fadeScreen.classList.add("fade-out-screen");

  // Chờ màn tối rồi mới chuyển trang
  setTimeout(() => {
    window.location.href = "../../GamePlay/Phong1/Phong1.html";
  }, 800); // Thời gian khớp với transition
}

const flyText = document.getElementById("fly-text");

function skipScene() {
  // Hiện hộp thoại xác nhận
  document.getElementById('confirmBox').style.display = 'block';
}

function confirmSkip() {
  // Chuyển cảnh khi nhấn Có
  window.location.href = "../../GamePlay/Phong1/Phong1.html";
}

function cancelSkip() {
  // Ẩn hộp thoại khi nhấn Không
  document.getElementById('confirmBox').style.display = 'none';
}
