function linearSearch(searchTerm, arr) {
  
  for(let i=0; i<arr.length; i++){
    if(searchTerm == arr[i]){
      return i;
    }
  } return undefined
  
}

function globalLinearSearch(searchTerm, arr) {
   global_results = []

   for(let i = 0; i < arr.length; i++){
    if(searchTerm == arr[i]){
      global_results.push(i)
    }
   } return global_results
}

module.exports = { linearSearch, globalLinearSearch };
