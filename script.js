function calcularCusto() {
      let custoFabrica = parseFloat(document.getElementById("custoFabrica").value) || 0;

      let distribuidor = custoFabrica * 0.32; // 32%
      let impostos = custoFabrica * 0.41;     // 41%

      let custoFinal = custoFabrica + distribuidor + impostos;

      document.getElementById("resultado").innerText = 
        "O custo ao consumidor é: R$ " + custoFinal.toFixed(2);
    }