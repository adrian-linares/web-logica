document.addEventListener('DOMContentLoaded', function() {

    // Lógica para Números Primos
    document.getElementById('ejecutarPrimo').addEventListener('click', function() {
        const desde = parseInt(document.getElementById('primoDesde').value);
        const hasta = parseInt(document.getElementById('primoHasta').value);
        const resultadoDiv = document.getElementById('resultadoPrimo');

        if (isNaN(desde) || isNaN(hasta) || desde > hasta) {
            resultadoDiv.innerHTML = '<div class="alert alert-danger">Por favor, ingresa un rango válido.</div>';
            return;
        }

        function esPrimo(num) {
            if (num <= 1) return false;
            for (let i = 2; i * i <= num; i++) {
                if (num % i === 0) return false;
            }
            return true;
        }

        let primos = [];
        for (let i = desde; i <= hasta; i++) {
            if (esPrimo(i)) {
                primos.push(i);
            }
        }
        resultadoDiv.innerHTML = `<div class="alert alert-success">Números primos encontrados: <strong>${primos.join(', ')}</strong></div>`;
    });

    // Lógica para Serie Fibonacci
    document.getElementById('ejecutarFibonacci').addEventListener('click', function() {
        const limite = parseInt(document.getElementById('fibonacciLimite').value);
        const resultadoDiv = document.getElementById('resultadoFibonacci');

        if (isNaN(limite) || limite < 0) {
            resultadoDiv.innerHTML = '<div class="alert alert-danger">Por favor, ingresa un número válido.</div>';
            return;
        }

        let a = 0, b = 1, resultado = [];
        if (limite >= 0) resultado.push(a);

        while (b <= limite) {
            resultado.push(b);
            let temp = a + b;
            a = b;
            b = temp;
        }
        resultadoDiv.innerHTML = `<div class="alert alert-success">Serie Fibonacci: <strong>${resultado.join(', ')}</strong></div>`;
    });

    // Lógica para Cálculo de IMC
    document.getElementById('ejecutarIMC').addEventListener('click', function() {
        const pesoLibras = parseFloat(document.getElementById('imcPeso').value);
        const alturaMetros = parseFloat(document.getElementById('imcAltura').value);
        const resultadoDiv = document.getElementById('resultadoIMC');

        if (isNaN(pesoLibras) || isNaN(alturaMetros) || pesoLibras <= 0 || alturaMetros <= 0) {
            resultadoDiv.innerHTML = '<div class="alert alert-danger">Por favor, ingresa valores válidos para peso y altura.</div>';
            return;
        }

        const pesoKg = pesoLibras * 0.453592;
        const imc = pesoKg / (alturaMetros * alturaMetros);
        let categoria = '';

        if (imc < 18.5) categoria = 'Bajo peso';
        else if (imc >= 18.5 && imc < 25) categoria = 'Normal';
        else if (imc >= 25 && imc < 30) categoria = 'Sobrepeso';
        else categoria = 'Obesidad';

        resultadoDiv.innerHTML = `<div class="alert alert-success">Tu IMC es <strong>${imc.toFixed(2)}</strong>. Clasificación: <strong>${categoria}</strong>.</div>`;
    });

    // Lógica para Palabra Palíndroma
    document.getElementById('ejecutarPalindromo').addEventListener('click', function() {
        const palabra = document.getElementById('palindromoPalabra').value;
        const resultadoDiv = document.getElementById('resultadoPalindromo');

        if (!palabra) {
            resultadoDiv.innerHTML = '<div class="alert alert-danger">Por favor, ingresa una palabra.</div>';
            return;
        }
        
        const textoNormalizado = palabra.toLowerCase().replace(/[\s,.]/g, '');
        const textoInvertido = textoNormalizado.split('').reverse().join('');
        
        if (textoNormalizado === textoInvertido) {
            resultadoDiv.innerHTML = `<div class="alert alert-success">La palabra "<strong>${palabra}</strong>" es un palíndromo.</div>`;
        } else {
            resultadoDiv.innerHTML = `<div class="alert alert-warning">La palabra "<strong>${palabra}</strong>" no es un palíndromo.</div>`;
        }
    });
});