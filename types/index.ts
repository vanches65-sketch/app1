export type ActionState<T> = {
  isSuccess: boolean;
  message: string;
  data?: T; // Обратите внимание на знак вопроса, указывающий опциональность.
};
