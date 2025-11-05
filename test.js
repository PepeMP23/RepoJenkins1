const {suma} = require('./index');

const resultado = suma(2,3);

if(resultado === 5){
    console.log('PASS');
    process.exit(0);
} else {
    console.log('FAILED')
    process.exit(1);
}