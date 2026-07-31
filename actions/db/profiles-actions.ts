"use server"

import { createProfile, getProfileByUserId } from "@/db/queries/profiles-queries" // Импорт функции для работы с БД.
import { InsertProfile, SelectProfile } from "@/db/schema" // Импорты типов данных из схемы базы.
import { ActionState } from "@/types" // Стандартный тип ответа на действия (успех или ошибка).
import { revalidatePath } from "next/cache" // Функция Next.js для обновления кэша страницы.

export async function createProfileAction(
  data: InsertProfile // Данные профиля, которые пришли от пользователя.
): Promise<ActionState<SelectProfile>> {
  try {
    const newProfile = await createProfile(data) // Вызов CRUD-метода создания профиля.
    
    // Обновляем кэш главной страницы (`/`), чтобы изменения сразу стали видны пользователю без перезагрузки.
    revalidatePath("/")

    return {
      isSuccess: true,
      message: "Profile created successfully", // Сообщение об успехе.
      data: newProfile // Вернётся созданный профиль (или null, если он не нужен во фронтенде).
    }
  } catch (error) {
    console.error("Error creating profile", error)
    return {
      isSuccess: false,
      message: "Error creating the profile" // Общая фраза ошибки.
      /* 
       * В реальном приложении здесь можно возвращать более конкретные сообщения:
       * - Email already in use
       * - Invalid name format
       */
    }
  }
}
export async function getProfileByUserIdAction(
  userId: string
): Promise<ActionState<SelectProfile>> {
  try {
    const profile = await getProfileByUserId(userId)
    
    return {
      isSuccess: true,
      message: "Profile fetched successfully",
      data: profile // Может быть null или undefined, если профиль не найден.
    }
  } catch (error) {
    console.error("Error fetching profile", error)
    return {
      isSuccess: false,
      message: "Failed to fetch the profile"
    }
  }
}
