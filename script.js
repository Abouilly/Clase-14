let monto = Number(prompt("indique monto"));
if (isNaN(monto) || (monto <= 0))
    {
    alert("monto no válido");} /*si no es un N° o no es mayor = 0 alerta monto no válido*/
else {
    let iva = monto * 0.21;  /*entonces iva = monto *21%*/
    alert(" El iva es:" + iva + " y el total es:"+(monto + iva));
}