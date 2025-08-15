// animations.js

function aplicarEstiloPorEmocion(emocion) {
    const body = document.body;
    switch (emocion) {
      case "feliz":
        body.style.background = "linear-gradient(135deg, #fff9c4, #ffe082)";
        break;
      case "triste":
        body.style.background = "linear-gradient(135deg, #b3e5fc, #81d4fa)";
        break;
      case "enojado":
        body.style.background = "linear-gradient(135deg, #ffcdd2, #ef9a9a)";
        break;
      case "ansioso":
        body.style.background = "linear-gradient(135deg, #d1c4e9, #b39ddb)";
        break;
      default:
        body.style.background = "linear-gradient(135deg, #f9faff, #e0f2ff)";
    }
  }
  