  const timegraph = document.getElementById('timegraph');

let json = localStorage.getItem("sample");
let sample = JSON.parse(json);
console.log(sample);

async function getData(sampleId){
   let response = await fetch(`http://192.168.131.163:8080/data/sample/${sampleId}/fft`);
   let data = await response.json();
   
   console.log(data.frequency);
   console.log(data.spectrum);
  
   //let result = data.frequency.map((x, i) => ({x:x ,y:data.spectrum[i] }) );
   let result = [];
   for(let i=0 ; i<data.frequency.length; i++){
    console.log(i);
    let obj = {x:data.frequency[i],y:data.spectrum[i]}
    console.log(obj);
    result.push(obj);
   }

   console.log("gamma");
   console.log(result);

  /*
   const datapoints = data;

   let time = -50;
   let seriesax = datapoints.map( point => {
      time += 50;
      return ({x:time, y:point.ax});
   } );

   time = -50;
   let seriesay = datapoints.map( point => {
      time += 50;
      return ({x:time, y:point.ay});
   } );

   time = -50;
   let seriesaz = datapoints.map( point => {
      time += 50;
      return ({x:time, y:point.az});
   } );
   */



    new Chart(timegraph, {
      type: 'scatter',
      data: {
        datasets: [{
          label: 'Valores t vs y',
          data: result,
          showLine: true, 
        },
         {
          label: 'Valores t vs y',
          data: result,
          showLine: true, 
        }, 
      {
          label: 'Valores t vs y',
          data: result,
          showLine: true, 
        }]
      },
    });

}

getData(sample.id);

