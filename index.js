function myCharacter(answersArray = []) {
  let total = 0;
  switch (answersArray[0]) {
    case 'a':
      total = total + 20;
      break;
    case 'b':
      total = total + 10;
      break;
    case 'c':
      total = total + 20;
      break;
  }
  switch (answersArray[1]) {
    case 'a':
      total = total + 10;
      break;
    case 'b':
      total = total + 5;
      break;
    case 'c':
      total = total + 20;
      break;
  }
  switch (answersArray[2]) {
    case 'a':
      total = total + 5;
      break;
    case 'b':
      total = total + 20;
      break;
    case 'c':
      total = total + 10;
      break;
  }
  switch (answersArray[3]) {
    case 'a':
      total = total + 5;
      break;
    case 'b':
      total = total + 10;
      break;
    case 'c':
      total = total + 20;
      break;
  }
  switch (answersArray[4]) {
    case 'a':
      total = total + 10;
      break;
    case 'b':
      total = total + 20;
      break;
    case 'c':
      total = total + 5;
      break;
  }
  if (total > 0 && total <= 49) {
    return 'Sevimli';
  } else if (total > 49 && total <= 79) {
    return 'Düşünceli';
  } else if (total > 79 && total <= 100) {
    return 'Cesur';
  }
}

myCharacter();

/* Bu satırdan sonraki satırları silmeyin! */
module.exports = myCharacter;
