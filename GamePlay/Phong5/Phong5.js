// Di chuyển hiệu ứng đèn pin
const overlay = document.getElementById("overlay");

document.addEventListener("mousemove", (e) => {
  overlay.style.setProperty("--x", `${e.clientX}px`);
  overlay.style.setProperty("--y", `${e.clientY}px`);
});

// Mở popup theo id
function openPopup(id) {
  document.getElementById(id).style.display = "block";
}

// Đóng popup theo id
function closePopup(id) {
  document.getElementById(id).style.display = "none";
}

document.addEventListener("mousemove", function(e) {
  console.log("Vị trí chuột: X =", e.clientX, "Y =", e.clientY);
});
function openInputBox() {
  document.getElementById("input-popup").style.display = "block";
  document.getElementById("user-input").value = "";
  document.getElementById("result-msg").innerText = "";
  document.getElementById("popup-content").innerHTML = `
    <span class="close-btn" onclick="closeInputBox()">&times;</span>
    <input type="text" id="user-input" placeholder="Bạch văn" />
    <button id="submit-btn" onclick="checkAnswer()">Nhập</button>
    <p id="result-msg"></p>
  `;
}

function closeInputBox() {
  document.getElementById("input-popup").style.display = "none";
}

function checkAnswer() {
  const input = document.getElementById("user-input").value.trim();
  const resultMsg = document.getElementById("result-msg");
  const submitBtn = document.getElementById("submit-btn");

  if (input.toLowerCase() === "Mặc dù em không biết sinh nhật Hai ngày nào".toLowerCase()) {
    // Đúng rồi, thay nội dung popup
    document.getElementById("popup-content").innerHTML = `
      <span class="close-btn" onclick="closeInputBox()">&times;</span>
      <p style="color: #0f0;">Code 5: 491 - Một số đúng nhưng đặt sai vị trí</p>
      <button onclick="goToNextRoom()">Next Room</button>
    `;
  } else {
    resultMsg.innerText = "Wrong!";
    resultMsg.style.color = "#f55";
  }
  
}


function goToNextRoom() {
  const blackScreen = document.getElementById("black-screen");

  // Hiện lại màn hình đen và đặt opacity ban đầu là 0
  blackScreen.style.display = "flex";
  blackScreen.style.opacity = 0;

  // Bắt buộc phải chờ 1 chút để trình duyệt render lại display, sau đó mới tăng opacity
  setTimeout(() => {
    blackScreen.style.opacity = 1;
  }, 50); // Delay nhỏ để trình duyệt nhận diện sự thay đổi

  // Sau khi màn hình đã đen hoàn toàn, chuyển phòng
  setTimeout(() => {
    window.location.href = "../PhongCuoi/PhongCuoi.html";
  }, 1000); // 1 giây, khớp với hiệu ứng mờ dần
}

var music = document.getElementById("backgroundMusic");

        // Chạy lại nhạc khi kết thúc (phòng trường hợp trình duyệt không hỗ trợ loop)
        music.addEventListener('ended', function () {
            this.currentTime = 0; // Quay về đầu bài hát
            this.play();
        }, false);

        // Tự động chạy nhạc (một số trình duyệt cần click đầu tiên để phát)
        window.addEventListener('load', function () {
            music.play().catch(function(error) {
                console.log('Trình duyệt chặn phát nhạc tự động. Hãy yêu cầu người chơi nhấn vào màn hình.');
            });
        });
        const blackScreen = document.getElementById("black-screen");
const flyText = document.getElementById("fly-text");

window.onload = function () {
  setTimeout(() => {
    blackScreen.style.opacity = 0;

    setTimeout(() => {
      blackScreen.style.display = "none";

      // Hiện dòng chữ bay xuống
      flyText.style.animation = "slideDownFade 3s forwards";

      // Khi animation kết thúc, ẩn luôn flyText và tắt vùng nhấn
      flyText.addEventListener('animationend', function () {
        flyText.style.display = 'none'; // Ẩn luôn
        flyText.style.pointerEvents = 'none'; // Không nhấn được nữa
      });

    }, 1000);

    // Chạy nhạc (phòng trường hợp bị chặn)
    music.play().catch(function (error) {
      console.log('Trình duyệt chặn phát nhạc tự động.');
    });
  }, 1000);
}
