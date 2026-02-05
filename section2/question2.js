function rateLimit(fn, delay) {
  let isAllowed = true;

  return function (...args) {
    if (!isAllowed) return;

    isAllowed = false;
    fn.apply(this, args);

    setTimeout(() => {
      isAllowed = true;
    }, delay);
  };
}


const logMessage = () => console.log("Executed");

const limitedFn = rateLimit(logMessage, 2000);

limitedFn();
limitedFn();
limitedFn();
setTimeout(limitedFn, 5000); 