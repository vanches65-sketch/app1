import Stripe from "stripe";
// Импортируем класс Stripe из пакета "stripe"

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  // Создаём экземпляр клиента Stripe, используя секретный ключ из переменных окружения
  appInfo: {
    name: "Todo App",
    // Указываем имя приложения, которое использует Stripe
    version: "0.1.0"
    // Указываем текущую версию приложения
  }
});
