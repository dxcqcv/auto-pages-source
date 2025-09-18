export default function getDestination(pos,perPercent) {
  // let destination = parseInt(pos / perPercent)           
  let destination = parseFloat(pos / perPercent)           
  if(destination > 100) destination = 100
  if(destination < 0) destination = 0
  return destination 
}
