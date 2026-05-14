import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './SolverPage.css';

// Algorithm implementations
const algorithms = {
  northWest: (supply, demand, costs) => {
    const m = supply.length, n = demand.length;
    const s = [...supply], d = [...demand];
    const alloc = Array.from({ length: m }, () => Array(n).fill(0));
    const steps = [];
    let i = 0, j = 0;

    while (i < m && j < n) {
      const qty = Math.min(s[i], d[j]);
      alloc[i][j] = qty;
      steps.push({
        row: i,
        col: j,
        qty,
        note: `Yuboruvchi ${i + 1}dan Qabuldovsiga ${j + 1}ga ${qty} birlik`
      });
      s[i] -= qty;
      d[j] -= qty;
      if (s[i] === 0 && d[j] === 0) {
        i++;
        j++;
      } else if (s[i] === 0) {
        i++;
      } else {
        j++;
      }
    }

    const totalCost = alloc.reduce((sum, row, r) =>
      sum + row.reduce((s2, v, c) => s2 + v * costs[r][c], 0), 0);

    return { alloc, steps, totalCost };
  },

  leastCost: (supply, demand, costs) => {
    const m = supply.length, n = demand.length;
    const s = [...supply], d = [...demand];
    const alloc = Array.from({ length: m }, () => Array(n).fill(0));
    const rowDone = Array(m).fill(false);
    const colDone = Array(n).fill(false);
    const steps = [];

    while (s.some(v => v > 0) && d.some(v => v > 0)) {
      let bestR = -1, bestC = -1, bestCost = Infinity, bestQty = -1;

      for (let r = 0; r < m; r++) {
        if (rowDone[r]) continue;

        for (let c = 0; c < n; c++) {
          if (colDone[c]) continue;

          const qty = Math.min(s[r], d[c]);
          if (
            costs[r][c] < bestCost ||
            (costs[r][c] === bestCost && qty > bestQty)
          ) {
            bestR = r;
            bestC = c;
            bestCost = costs[r][c];
            bestQty = qty;
          }
        }
      }

      if (bestR === -1 || bestC === -1) break;

      const qty = Math.min(s[bestR], d[bestC]);
      alloc[bestR][bestC] += qty;
      steps.push({
        row: bestR,
        col: bestC,
        qty,
        note: `Minimal xarajat usuliga ko'ra: ${bestCost} xarajatli hujayraga ${qty} birlik taqsimlash`
      });

      s[bestR] -= qty;
      d[bestC] -= qty;

      if (s[bestR] === 0) rowDone[bestR] = true;
      if (d[bestC] === 0) colDone[bestC] = true;
    }

    const totalCost = alloc.reduce((sum, row, r) =>
      sum + row.reduce((s2, v, c) => s2 + v * costs[r][c], 0), 0);

    return { alloc, steps, totalCost };
  },

  vogel: (supply, demand, costs) => {
    const m = supply.length, n = demand.length;
    const s = [...supply], d = [...demand];
    const alloc = Array.from({ length: m }, () => Array(n).fill(0));
    const rowDone = Array(m).fill(false);
    const colDone = Array(n).fill(false);
    const steps = [];

    const getRowPenalty = (r) => {
      const vals = costs[r]
        .map((c, idx) => (!colDone[idx] ? c : Infinity))
        .filter(v => v !== Infinity)
        .sort((a, b) => a - b);
      return vals.length >= 2 ? vals[1] - vals[0] : Infinity;
    };

    const getColPenalty = (c) => {
      const vals = costs
        .map((r, ridx) => (!rowDone[ridx] ? r[c] : Infinity))
        .filter(v => v !== Infinity)
        .sort((a, b) => a - b);
      return vals.length >= 2 ? vals[1] - vals[0] : Infinity;
    };

    let iter = 0;
    while (iter < m + n - 1 && (s.some(v => v > 0) || d.some(v => v > 0))) {
      iter++;

      const rowPenalties = Array.from({ length: m }, (_, r) =>
        rowDone[r] ? -1 : getRowPenalty(r)
      );
      const colPenalties = Array.from({ length: n }, (_, c) =>
        colDone[c] ? -1 : getColPenalty(c)
      );

      let maxPen = -1, isRow = true, idx = -1;
      rowPenalties.forEach((p, r) => {
        if (p > maxPen) {
          maxPen = p;
          isRow = true;
          idx = r;
        }
      });
      colPenalties.forEach((p, c) => {
        if (p > maxPen) {
          maxPen = p;
          isRow = false;
          idx = c;
        }
      });

      if (idx === -1) break;

      let bestR = -1, bestC = -1, bestCost = Infinity;
      if (isRow) {
        costs[idx].forEach((cost, c) => {
          if (!colDone[c] && cost < bestCost) {
            bestCost = cost;
            bestR = idx;
            bestC = c;
          }
        });
      } else {
        costs.forEach((row, r) => {
          if (!rowDone[r] && row[idx] < bestCost) {
            bestCost = row[idx];
            bestR = r;
            bestC = idx;
          }
        });
      }

      const qty = Math.min(s[bestR], d[bestC]);
      alloc[bestR][bestC] += qty;

      steps.push({
        row: bestR,
        col: bestC,
        qty,
        note: `Vogel usuliga ko'ra: ${qty} birlik taqsimlash`
      });

      s[bestR] -= qty;
      d[bestC] -= qty;

      if (s[bestR] === 0) rowDone[bestR] = true;
      if (d[bestC] === 0) colDone[bestC] = true;
    }

    const totalCost = alloc.reduce((sum, row, r) =>
      sum + row.reduce((s2, v, c) => s2 + v * costs[r][c], 0), 0);

    return { alloc, steps, totalCost };
  }
};

function SolverPage() {
  const { isDark, colors } = useTheme();
  const [supply, setSupply] = useState([50, 40, 35]);
  const [demand, setDemand] = useState([45, 20, 30, 30]);
  const [costs, setCosts] = useState([
    [8, 6, 10, 9],
    [9, 12, 13, 7],
    [14, 9, 16, 5]
  ]);
  const [algorithm, setAlgorithm] = useState('northWest');
  const [result, setResult] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);

  const handleSupplyChange = (index, value) => {
    const newSupply = [...supply];
    newSupply[index] = parseInt(value) || 0;
    setSupply(newSupply);
  };

  const handleDemandChange = (index, value) => {
    const newDemand = [...demand];
    newDemand[index] = parseInt(value) || 0;
    setDemand(newDemand);
  };

  const handleCostChange = (i, j, value) => {
    const newCosts = costs.map(row => [...row]);
    newCosts[i][j] = parseInt(value) || 0;
    setCosts(newCosts);
  };

  const handleSolve = () => {
    if (supply.length === 0 || demand.length === 0) {
      alert('Iltimos, hammasini to\'ldiring!');
      return;
    }

    const totalSupply = supply.reduce((a, b) => a + b, 0);
    const totalDemand = demand.reduce((a, b) => a + b, 0);

    if (totalSupply !== totalDemand) {
      alert(
        `Manba va talab teng emas!\nManba: ${totalSupply}, Talab: ${totalDemand}`
      );
      return;
    }

    const solver = algorithms[algorithm];
    const solution = solver(supply, demand, costs);
    setResult(solution);
    setCurrentStep(0);
  };

  return (
    <main className="solver" style={{
      background: isDark 
        ? 'linear-gradient(135deg, #0a0a1f 0%, #1a1a2e 100%)' 
        : 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
      color: colors.text
    }}>
      <div className="solver-header">
        <h1 style={{ color: colors.text }}>Transport masalasini yechish</h1>
        <p style={{ color: colors.textSecondary }}>Manba va talab miqdorlarini kiriting, algoritm tanlang va yeching</p>
      </div>

      <div className="solver-container">
        <div className="input-section" style={{
          background: isDark 
            ? 'rgba(30, 41, 59, 0.4)' 
            : 'rgba(248, 249, 250, 0.8)',
          border: `1px solid ${colors.border}`
        }}>
          <h2 style={{ color: colors.primary }}>1. Ma'lumotlarni kiritish</h2>

          {/* Supply Input */}
          <div className="input-group">
            <label style={{ color: colors.textSecondary }}>Manbalar yetkazib berish imkoniyati (Supply)</label>
            <div className="input-row">
              {supply.map((s, i) => (
                <input
                  key={i}
                  type="number"
                  value={s}
                  onChange={(e) => handleSupplyChange(i, e.target.value)}
                  placeholder={`S${i + 1}`}
                  min="0"
                />
              ))}
              <button className="btn-small" onClick={() => setSupply([...supply, 0])}>
                +
              </button>
            </div>
          </div>

          {/* Demand Input */}
          <div className="input-group">
            <label style={{ color: colors.textSecondary }}>Qabul qiluvchilar talabi (Demand)</label>
            <div className="input-row">
              {demand.map((d, i) => (
                <input
                  key={i}
                  type="number"
                  value={d}
                  onChange={(e) => handleDemandChange(i, e.target.value)}
                  placeholder={`D${i + 1}`}
                  min="0"
                />
              ))}
              <button className="btn-small" onClick={() => setDemand([...demand, 0])}>
                +
              </button>
            </div>
          </div>

          {/* Cost Matrix */}
          <div className="input-group">
            <label style={{ color: colors.textSecondary }}>Xarajat matritsasi</label>
            <div className="cost-matrix">
              {costs.map((row, i) => (
                <div key={i} className="matrix-row">
                  {row.map((cost, j) => (
                    <input
                      key={`${i}-${j}`}
                      type="number"
                      value={cost}
                      onChange={(e) => handleCostChange(i, j, e.target.value)}
                      placeholder="0"
                      min="0"
                      className="cost-input"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Algorithm Selection */}
          <div className="input-group">
            <label style={{ color: colors.textSecondary }}>Algoritm tanlang</label>
            <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)}>
              <option value="northWest">North-West Corner method</option>
              <option value="leastCost">Minimal xarajat usuli</option>
              <option value="vogel">Vogel's Approximation method</option>
            </select>
          </div>

          <button className="solve-btn" onClick={handleSolve}>
            <Zap size={20} /> Masalani yeching
          </button>
        </div>

        {/* Results Section */}
        {result && (
          <div className="result-section" style={{
            background: isDark 
              ? 'rgba(30, 41, 59, 0.4)' 
              : 'rgba(248, 249, 250, 0.8)',
            border: `1px solid ${colors.border}`
          }}>
            <h2 style={{ color: colors.primary }}>2. Natija</h2>

            {/* Allocation Table */}
            <div className="result-table">
              <h3 style={{ color: colors.primary }}>Taqsimlash jadvali</h3>
              <table>
                <tbody>
                  {result.alloc.map((row, i) => (
                    <tr key={i}>
                      <td className="label">Yuboruvchi {i + 1}</td>
                      {row.map((val, j) => (
                        <td key={`${i}-${j}`} className={val > 0 ? 'active' : ''}>
                          {val > 0 ? val : '-'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total Cost */}
            <div className="total-cost">
              <div className="cost-display">
                <span className="cost-label">Jami xarajat:</span>
                <span className="cost-value">{result.totalCost}</span>
              </div>
            </div>

            {/* Steps */}
            <div className="steps-section">
              <h3 style={{ color: colors.primary }}>Tafsilotni ko'rish ({currentStep + 1}/{result.steps.length})</h3>
              {result.steps[currentStep] && (
                <div className="step-display">
                  <p className="step-note">{result.steps[currentStep].note}</p>
                  <div className="step-controls">
                    <button
                      onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                      disabled={currentStep === 0}
                    >
                      Oldingi
                    </button>
                    <button
                      onClick={() =>
                        setCurrentStep(Math.min(result.steps.length - 1, currentStep + 1))
                      }
                      disabled={currentStep === result.steps.length - 1}
                    >
                      Keyingi
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default SolverPage;
