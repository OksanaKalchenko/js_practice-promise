// ------------------ Задача №1 Сумма с задержкой (колбэк)

// function delayedAdd(a, b, delay, callback) {
//   if (
//     typeof a !== "number" ||
//     typeof b !== "number" ||
//     typeof delay !== "number"
//   ) {
//     return callback(new Error("Ошибка!"));
//   }

//   setTimeout(() => {
//     const sum = a + b;
//     callback(null, sum);
//   }, delay);
// }

// delayedAdd(2, 3, 50, (err, sum) => {
//   if (err) return console.error(err);
//   console.log("sum =", sum); // 5
// });

// ------------------ Задача №2 Обработка ошибок в колбэках

// function readConfig(path, callback) {
//   if (typeof path !== "string") {
//     return callback(new Error("Error"));
//   }

//   setTimeout(() => {
//     const obj = {};

//     obj.path = path;

//     callback(null, obj);
//   }, 1000);
// }

// readConfig("/etc/app.json", (err, cfg) => console.log(err ? err.message : cfg)); // {path: '/etc/app.json }
// readConfig(42, (err) => console.log(err)); // Error

// ------------------ Задача №3 Промисифицированная сумма

// function addAsync(a, b, delay = 50) {
//   return new Promise((resolve, reject) => {
//     if (
//       typeof a !== "number" ||
//       typeof b !== "number" ||
//       typeof delay !== "number"
//     ) {
//       return reject(new Error("Ошибка!"));
//     }

//     setTimeout(() => {
//       resolve(a + b);
//     }, delay);
//   });
// }

// addAsync(2, 3)
//   .then((x) => console.log(x))
//   .catch((err) => console.log(err.message)); // 5

// ------------------ Задача №4 Функция wait

// function wait(ms) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve();
//     }, ms);
//   });
// }

// async function code() {
//   await wait(1000);
//   console.log("success"); // Выведется через 1000 мс
// }

// code();

// ------------------ Задача №5 Получить комментарий первого поста

// const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// const getUser = (id) => delay(20).then(() => ({ id, name: "Alice" }));
// const getPosts = (uid) =>
//   delay(20).then(() => [
//     { id: 1, userId: uid },
//     { id: 2, userId: uid },
//   ]);
// const getFirstPostComments = (pid) =>
//   delay(20).then(() => [{ id: 11, postId: pid }]);

// getUser(1)
// .then(user => {
//   console.log(getPosts(user.id))
//   return getPosts(user.id)
// })
// .then(posts => {
//   console.log(getFirstPostComments(posts[0].id))
//   return getFirstPostComments(posts[0].id)
// })
// .then(comments => console.log('Комментарий первого поста:', comments))

// ------------------ Задача №6

function allSettled(promises) {
  return Promise.all(
    promises.map((p) =>
      Promise.resolve(p).then(
        (value) => ({
          status: "fulfilled",
          value: value,
        }),
        (error) => ({
          status: "rejected",
          reason: error,
        }),
      ),
    ),
  );
}
