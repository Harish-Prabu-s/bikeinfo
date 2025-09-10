function addToCompare(bike){
  let list = JSON.parse(localStorage.getItem('compareList')||'[]');
  if(!list.some(b=>b.id===bike.id)){
    list.push(bike);
    localStorage.setItem('compareList', JSON.stringify(list));
    alert(bike.name + ' added to compare');
  } else {
    alert(bike.name + ' is already in compare');
  }
}