import { eq } from "drizzle-orm"; // Импорт оператора сравнения из ORM-библиотеки Drizzle.
import { db } from "../db";          // Подключение к базе данных (экспортировано в другом файле).
import { InsertProfile, profilesTable } from "../schema"; // Схема таблицы и интерфейс для вставки данных.

// 1. CRUD – Create: создание профиля пользователя.
export const createProfile = async (data: InsertProfile) => {
    try {
        // Выполняется запрос INSERT с возвратом созданной записи.
        // Метод returning() позволяет получить объект сразу после его добавления в БД.
        const [newProfile] = await db.insert(profilesTable).values(data).returning();
        return newProfile;
    } catch (error) {
        console.error("Error creating profile", error); // Логирование ошибки в консоль.
        throw new Error("Failed to create profile");   // Проброс пользовательского исключения.
    }
}

// 2. CRUD – Read: получение профиля по идентификатору пользователя.
export const getProfileByUserId = async (userId: string) => {
    try {
        // Используется метод findFirst(), так как предполагается наличие только одного профиля на userId.
        // where: eq(...) — это безопасный способ построения условия WHERE без SQL-инъекций.
        const profile = await db.query.profiles.findFirst({
            where: eq(profilesTable.userId, userId)
        });
        
        // Функция может вернуть null, если профиль не найден.
        return profile; 
    } catch (error) {
        console.error("Error getting profile by user id", error);
        throw new Error("Failed to get profile by user id");
    }
}
// 3. CRUD – Update
export const updateProfileByUserId = async (
  userId: string,
  data: Partial<InsertProfile>
) => {
  try {
    // Выполняется запрос на обновление профиля.
    // Метод .returning() возвращает обновлённые данные из БД (новый объект).
    const [updatedProfile] = await db.update(profilesTable)
      .set(data)
      .where(eq(profilesTable.userId, userId))
      .returning();
    
    return updatedProfile;
  } catch (error) {
    console.error("Error updating profile", error);
    throw new Error("Failed to update profile");
  }
}

export const updateProfileByStripeCustomerId = async (
  stripeCustomerId: string,
  data: Partial<InsertProfile>
) => {
  try {
    const [updatedProfile] = await db
      .update(profilesTable)
      .set(data)
      .where(eq(profilesTable.stripeCustomerId, stripeCustomerId))
      .returning();
    return updatedProfile;
  } catch (error) {
    console.error("Error updating profile by stripe customer id", error);
    throw new Error("Failed to update profile by stripe customer id");
  }
}

// 4. CRUD – Delete (Удаление)
export const deleteProfileByUserId = async (userId: string) => {
    try {
        // Выполняется запрос DELETE FROM profilesTable WHERE userId = <переданный параметр>
        await db.delete(profilesTable).where(eq(profilesTable.userId, userId));
        
        /* 
         * Метод .delete() не возвращает данные удалённой записи по умолчанию,
         * но он возвращает количество затронутых строк.
         *
         * Если вам нужно явно проверить, что запись была найдена и удалена,
         * можно использовать метод .returning(). В этом случае вместо await будет возвращён массив:
         *   const [deleted] = await ...
         */
    } catch (error) {
        console.error("Error deleting profile", error);
        throw new Error("Failed to delete profile");
    }
}
