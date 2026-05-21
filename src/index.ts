//@ts-ignore
import "./main.css";
import IMask from "imask";

const form: HTMLFormElement = document.querySelector("form")!;
const input: HTMLInputElement = document.querySelector("#UZS")!;

const usd: HTMLHeadingElement = document.querySelector("#USD")!;
const eur: HTMLHeadingElement = document.querySelector("#EUR")!;
const gpb: HTMLHeadingElement = document.querySelector("#GBP")!;
const jpy: HTMLHeadingElement = document.querySelector("#JYP")!;
const rub: HTMLHeadingElement = document.querySelector("#RUB")!;
const cny: HTMLHeadingElement = document.querySelector("#CNY")!;

const usdRate = 12800;
const eurRate = 14000;
const gbpRate = 16500;
const jpyRate = 85;
const rubRate = 160;
const cnyRate = 1800;

const uz = " so'm";

const formatUZS = (value: string) => {
  const cleaned = value.replace(/\D/g, "");
  if (!cleaned) return "";
  return `${cleaned.replace(/\B(?=(\d{3})+(?!\d))/g, " ")}${uz}`;
};

const inputValue = () => {
  const formatted = formatUZS(input.value);
  input.value = formatted;
  if (formatted) {
    const pos = formatted.length - uz.length;
    input.setSelectionRange(pos, pos);
  }
};

input.addEventListener("input", inputValue);

form.addEventListener("submit", (e: Event) => {
  e.preventDefault();
  inputValue();

  const rubValue = Number(input.value.replace(/\D/g, "")) / rubRate;
  const cnyValue = Number(input.value.replace(/\D/g, "")) / cnyRate;
  const jpyValue = Number(input.value.replace(/\D/g, "")) / jpyRate;
  const gbpValue = Number(input.value.replace(/\D/g, "")) / gbpRate;
  const eurValue = Number(input.value.replace(/\D/g, "")) / eurRate;
  const usdValue = Number(input.value.replace(/\D/g, "")) / usdRate;

  rub.textContent = `${rubValue.toFixed(2)}`;
  cny.textContent = `${cnyValue.toFixed(2)}`;
  jpy.textContent = `${jpyValue.toFixed(2)}`;
  gpb.textContent = `${gbpValue.toFixed(2)}`;
  eur.textContent = `${eurValue.toFixed(2)}`;
  usd.textContent = `${usdValue.toFixed(2)}`;
});
