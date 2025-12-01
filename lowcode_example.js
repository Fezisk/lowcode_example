/**
 * Пример скриптов бизнес‑логики для low‑code‑платформы.
 * 1. Расчёт срока исполнения заявки по приоритету.
 * 2. Отправка уведомления на согласование и логирование действия.
 */

/**
 * Добавляет к дате указанное количество часов.
 * Не мутирует исходный объект Date.
 */
function addHours(date, hours) {
  const result = new Date(date);
  result.setHours(result.getHours() + hours);
  return result;
}

/**
 * Добавляет к дате указанное количество дней.
 * Реализовано через добавление часов.
 */
function addDays(date, days) {
  return addHours(date, days * 24);
}

/**
 * Основная функция расчёта срока исполнения заявки.
 * Поле request.priority может принимать значения:
 * "Срочный" | "Средний" | "Низкий" | "Обычный" (по умолчанию).
 */
function setDueDate(request) {
  // На всякий случай проверяем, что объект заявки передан
  if (!request) {
    console.log("setDueDate: объект заявки не передан");
    return;
  }

  const now = new Date();
  const priority = request.priority || "Обычный";
  let dueDate;

  switch (priority) {
    // Срочная загрузка — в течение 4 часов
    case "Срочный":
      dueDate = addHours(now, 4);
      break;

    // Средний приоритет — сутки
    case "Средний":
      dueDate = addHours(now, 24);
      break;

    // Низкий приоритет — три дня
    case "Низкий":
      dueDate = addDays(now, 3);
      break;

    // Если приоритет не указан или нестандартный — пять дней
    default:
      dueDate = addDays(now, 5);
  }

  request.dueDate = dueDate;
}

/**
 * Заглушка для функции отправки уведомлений.
 * В реальной low‑code‑системе вместо console.log
 * будет использоваться встроенный механизм уведомлений.
 */
function sendNotification(userId, payload) {
  console.log("sendNotification →", userId, payload);
}

/**
 * Заглушка для функции логирования действий.
 */
function logAction(actionType, payload) {
  console.log("logAction →", actionType, payload);
}

/**
 * Скрипт, который вызывается при переходе задания
 * в статус «На согласование».
 */
function onNeedApproval(task) {
  if (!task) {
    console.log("onNeedApproval: объект task не передан");
    return;
  }

  // Формируем текст уведомления
  const message =
    "Необходимо согласовать заявку №" + task.id +
    " от " + task.authorName + ". " +
    "Категория: " + task.category + ".";

  // Отправляем текст уведомления согласующему
  sendNotification(task.approver, {
    taskId: task.id,
    approver: task.approver,
    date: new Date(),
    message,
  });

  // Фиксируем действие в журнале
  logAction("SEND_APPROVAL_REQUEST", {
    taskId: task.id,
    approver: task.approver,
    date: new Date(),
  });
}

// Ниже простой пример использования (можно не включать в курсовую).
/*
const request = { id: 1, priority: "Срочный" };
setDueDate(request);
console.log("Срок исполнения заявки:", request.dueDate);

const task = {
  id: 1,
  authorName: "Иванов И.И.",
  category: "Закупка оборудования",
  approver: "user_123",
};
onNeedApproval(task);
*/
