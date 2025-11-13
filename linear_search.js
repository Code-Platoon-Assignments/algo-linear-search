function linearSearch(searchTerm, arr) {
    for(let i=0; i<arr.length; i++){
      console.log(i)
      if(searchTerm == arr[i]){
        return i;
      }
    }return undefined
    
  }
  
  function globalLinearSearch(searchTerm, arr) {
    return [];
  }

  console.log(linearSearch(3, [1,2,3]))