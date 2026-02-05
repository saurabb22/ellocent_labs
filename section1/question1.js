/*
  count frequency 
  find maxfrequency
  count how many tasks have max frequency
  apply logic it here
*/



tasks = ["A", "A", "A", "B", "B", "B"]
n = 2

function fun(tasks, n){
  const f = {};
  for(let task of tasks) {
    f[task] = (f[task] || 0)+1;
  }
  const max = Math.max(...Object.values(f));
  
  let maxCount = 0;
  for(let key in f){
    if(f[key]=== max) {
      maxCount++;
    }
  }
  const partC = max-1;
  const partL = n - (maxCount-1);
  const emptySlots = partC * partL;
  const available = tasks.length - max*maxCount
  const idle = Math.max(0, emptySlots-available)
  
  return tasks.length + idle;
}

console.log(fun(tasks, n))

