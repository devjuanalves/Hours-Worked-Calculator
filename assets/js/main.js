function criaCalculadora() {
  return {
    display: document.querySelector(".display"),
    btnClear: document.querySelector(".btn-clear"),

    inicia() {
      this.cliqueBotoes();
      this.precionaEnter();
    },

    precionaEnter() {
      this.display.addEventListener("keyup", (e) => {
        if (e.keyCode === 13) {
          this.realizaConta();
        }
      });
    },

    realizaConta() {
      let conta = this.display.value;

      try {
        conta = eval(conta);

        if (!conta && conta !== 0) {
          alert("Conta Inválida");
          return;
        }

        this.display.value = String(conta);
      } catch (e) {
        alert("Conta Inválida");
        return;
      }
    },

    clearDisplay() {
      this.display.value = "";
    },

    apagaUm() {
      this.display.value = this.display.value.slice(0, -1);
    },

    cliqueBotoes() {
      document.addEventListener("click", (e) => {
        const el = e.target;

        if (el.classList.contains("btn-num")) {
          this.btnParaDisplay(el.innerText);
        }

        if (el.classList.contains("btn-clear")) {
          this.clearDisplay();
        }

        if (el.classList.contains("btn-del")) {
          this.apagaUm();
        }

        if (el.classList.contains("btn-eq")) {
          this.realizaConta();
        }
      });
    },

    btnParaDisplay(valor) {
      this.display.value += valor;
    },
  };
}

const calculadora = criaCalculadora();
calculadora.inicia();

const entrada = document.getElementById("horaEntrada");
const saida = document.getElementById("horaSaida");
const btnCalcular = document.getElementById("btnCalcularHoras");
const resultado = document.getElementById("resultadoHoras");

btnCalcular.addEventListener("click", () => {
  const horaEntrada = entrada.value;
  const horaSaida = saida.value;

  if (!horaEntrada || !horaSaida) {
    resultado.textContent = "Por favor, preencha ambos os campos.";
    return;
  }

  const [hEntrada, mEntrada] = horaEntrada.split(":").map(Number);
  const [hSaida, mSaida] = horaSaida.split(":").map(Number);

  const entradaMin = hEntrada * 60 + mEntrada;
  const saidaMin = hSaida * 60 + mSaida;

  let diff = saidaMin - entradaMin;

  if (diff < 0) {
    resultado.textContent = "Departure time cannot be before entry time.";
    return;
  }

  const horas = Math.floor(diff / 60);
  const minutos = diff % 60;

  resultado.textContent = `Total worked: ${horas}h ${minutos}min`;
});
