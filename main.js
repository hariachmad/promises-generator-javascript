const fetchData1 = (ms)=>{
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve(`fetchdata1 selesai setelah ${ms} detik`)
    },ms)
  })
}

const fetchData2 = (ms)=>{
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve(`fetchdata2 selesai setelah ${ms} detik`)
    },ms)
  })
}

const fetchData3 = (ms)=>{
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve(`fetchdata2 selesai setelah ${ms} detik`)
    },ms)
  })
}

const resultFetch = new Map();

function* asyncGenerator(){
  const result1 = yield fetchData1(5000);
  const result2 = yield fetchData2(3000);
  const result3 = yield fetchData3(4000);
  return "semua selesai";
}

function runGenerator(gen){
  const iterator = gen();

  function handle(iteration){
    if (iteration.done) {
      return Promise.resolve(iteration.value);
    }
    
    return Promise.resolve(iteration.value)
      .then(result => {
        console.log(result);
        return handle(iterator.next());
      })
      .catch(err => iterator.throw(err));
  }

  return handle(iterator.next());
}

runGenerator(asyncGenerator)
  .then(finalResult => console.log(finalResult))
  .catch(err => console.error('Error:', err))


