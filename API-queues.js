
class MyPromise {
  constructor(executor) {
    this.state = "pending";
    this.value = undefined;
    this.callbacks = [];

    const resolve = (value) => {
      if (this.state !== "pending") return;
      this.state = "fulfilled";
      this.value = value;
      this.callbacks.forEach(cb => cb(value));
    };

    executor(resolve);
  }

  then(onFulfilled) {
    return new MyPromise(resolve => {
      if (this.state === "fulfilled") {
        resolve(onFulfilled(this.value));
      } else {
        this.callbacks.push(value => {
          resolve(onFulfilled(value));
        });
      }
    });
  }
}

// TEST
new MyPromise(res => {
  setTimeout(() => res("Task Completed"), 2000);
}).then(data => {
  console.log(data);
});

