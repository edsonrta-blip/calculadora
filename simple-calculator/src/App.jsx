import React, { useState } from 'react';
import './App.css'; // Usaremos este arquivo para o CSS

function App() {
  // O estado 'display' guarda a string que aparece na tela da calculadora
  const [display, setDisplay] = useState('0');

  // Função para lidar com o clique em números e operadores
  function handleButtonClick(value) {
    if (value === 'AC') {
      // Limpa tudo (All Clear)
      setDisplay('0');
      return;
    }

    if (value === '=') {
      // Tenta avaliar a expressão no display
      try {
        // Usa a função 'eval' para calcular a expressão (use com cautela em apps reais!)
        // 'eval' é simples para este exemplo.
        const result = eval(display.replace('x', '*'));
        setDisplay(String(result));
      } catch {
        setDisplay('Error');
      }
      return;
    }

    // Se o display for '0' ou 'Error', substitui pelo novo valor
    if (display === '0' || display === 'Error') {
      // Permite que o primeiro clique seja um ponto ou número
      setDisplay(value === '.' ? '0.' : value);
      return;
    }
    
    // Adiciona o novo valor ao display
    setDisplay((prev) => prev + value);
  }

  // Definição dos botões da calculadora
  const buttons = [
    'AC', '(', ')', '/',
    '7', '8', '9', 'x',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '=',
  ];

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="buttons">
        {/* Mapeia o array de botões para renderizar cada um */}
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => handleButtonClick(btn)}
            className={`
              button
              ${btn === '=' ? 'equals' : ''}
              ${['AC', '/', 'x', '-', '+', '(', ')'].includes(btn) ? 'operator' : ''}
            `}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;