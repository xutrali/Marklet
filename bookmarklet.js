
javascript:(() => {
  const id = "bookmarklet";
  const old = document.getElementById(id);
  if (old) {
    old.remove();
    return;
  }

  const app = document.createElement("div");
  app.id = id;

  const ui = app.attachShadow({ mode: "open" });

  ui.innerHTML = `
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      .toolkit {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 2147483647;
        width: 260px;
        padding: 24px;
        background: #fafaf8;
        border-radius: 18px;
        font-family: Arial, sans-serif;
        box-shadow: 0 8px 30px rgba(0,0,0,.15);
      }

      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 28px;
      }

      h1 {
        color: #0d0d0d;
        font-size: 23px;
        font-weight: 600;
      }

      h1 span {
        color: #ff4b1f;
      }

      button {
        cursor: pointer;
        border: none;
      }

      .close-button {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        color: #0d0d0d;
        font-size: 22px;
        background: #eee;
      }

      #copy-button {
        width: 100%;
        padding: 15px;
        border-radius: 10px;
        background: #ff4b1f;
        color: white;
        font-size: 14px;
        font-weight: 500;
        transition: background .2s;
      }

      #copy-button:hover {
        background: #e83d15;
      }
    </style>

    <main class="toolkit">
      <header>
        <h1>Xuntra<span>li</span></h1>
        <button class="close-button" id="close-button"
          aria-label="Close">&times;</button>
      </header>

      <button id="copy-button">Copy</button>
    </main>
  `;

  document.documentElement.appendChild(app);

  const copy = ui.getElementById("copy-button");
  const close = ui.getElementById("close-button");

  const wishes = [
    { message: "May your code compile on the 1st try! ", good: true },
    { message: "May your bugs be few and commits meaningful.", good: true },
    { message: "May AI always have the answer you need. -_-", good: true },
    { message: "May your coffee be strong and deployments successful. <3", good: true },
    { message: "May your Git merges be conflict-free.", good: true },
    { message: "May your side projects become successful products.", good: true },
    { message: "May your APIs respond faster than your expectations!", good: true },
    { message: "May production never know the meaning of downtime.", good: true },
    { message: "May your debugging sessions be short! ", good: true },
    { message: "May semicolons never betray you;", good: true },

    { message: "May your CSS work perfectly... until you refresh.", good: false },
    { message: "May your production bug reproduce only on Friday.", good: false },
    { message: "May your dependencies break five minutes after deployment.", good: false }
  ];

  function getRandomWish() {
    const isGoodLuck = Math.random() < 0.9;
    const pool = wishes.filter(wish => wish.good === isGoodLuck);

    return pool[Math.floor(Math.random() * pool.length)];
  }

  function showWish() {
    const wish = getRandomWish();

    console.log(
      `%c${wish.message}`,
      `color: ${wish.good ? "#22c55e" : "#ef4444"};
       font-size: 14px;
       font-weight: bold;`
    );

    alert(`Copied successfully!\n\n${wish.message}`);
  }

  copy.onclick = async () => {
    const date = new Date().toLocaleString("sv-SE");

    const data =
      `PageTitle: ${document.title}\n` +
      `PageURL: ${location.href}\n` +
      `TimeStamp: ${date}`;

    try {
      await navigator.clipboard.writeText(data);
      showWish();

    } catch (error) {
      const input = document.createElement("textarea");

      input.value = data;
      input.style.position = "fixed";
      input.style.opacity = "0";

      document.body.appendChild(input);
      input.select();

      const success = document.execCommand("copy");
      input.remove();

      if (success) {
        showWish();
      } else {
        alert("Error: Could not copy page details.");
      }
    }
  };

  close.onclick = () => app.remove();

})();
